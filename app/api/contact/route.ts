import { NextRequest, NextResponse } from "next/server";

const MAX_MESSAGE_LENGTH = 3000;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_REQUEST_BYTES = 12 * 1024;
const ALLOWED_INTERESTS = new Set(["Personal finance", "Small business", "Partnership", "Other"]);

type TurnstileResult = { success?: boolean; hostname?: string; action?: string; "error-codes"?: string[] };

function json(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

function expectedHost(): string | null {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return null;
  try {
    const url = new URL(configured);
    if (url.protocol !== "https:") return null;
    return url.hostname.toLowerCase();
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  // Enforce the same owner-controlled launch switch on the server as in the UI.
  if (process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED !== "true") {
    return json("The contact form is not enabled yet.", 503);
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT?.trim();
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
  const host = expectedHost();
  if (!host) return json("The production website URL is not configured correctly.", 503);

  if (!endpoint || !/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint)) {
    return json("The contact service is not configured yet.", 503);
  }
  if (!turnstileSecret) return json("Spam protection is not configured yet.", 503);

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().startsWith("multipart/form-data;")) {
    return json("Invalid form submission format.", 415);
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (!Number.isFinite(contentLength) || contentLength < 0 || contentLength > MAX_REQUEST_BYTES) {
      return json("The submitted form is too large.", 413);
    }
  }

  // Enforce the limit while reading too; Content-Length is not guaranteed on every host.
  let formData: FormData;
  try {
    const reader = request.body?.getReader();
    if (!reader) return json("Invalid form submission.", 400);
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_REQUEST_BYTES) {
        await reader.cancel();
        return json("The submitted form is too large.", 413);
      }
      chunks.push(value);
    }
    const body = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }
    formData = await new Response(body, { headers: { "content-type": contentType } }).formData();
  } catch {
    return json("Invalid form submission.", 400);
  }

  // Silently accept honeypot submissions without forwarding them.
  if (String(formData.get("_gotcha") ?? "").trim()) {
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const interest = String(formData.get("interest") ?? "Other");
  const consent = formData.get("consent");
  const token = String(formData.get("cf-turnstile-response") ?? "");

  if (!name || name.length > MAX_NAME_LENGTH || /[\u0000-\u001f]/.test(name)) return json("Enter a valid name.", 400);
  if (!email || email.length > MAX_EMAIL_LENGTH || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json("Enter a valid email address.", 400);
  if (!message || message.length > MAX_MESSAGE_LENGTH) return json("Enter a message under 3,000 characters.", 400);
  if (!ALLOWED_INTERESTS.has(interest)) return json("Choose a valid area of interest.", 400);
  if (consent !== "yes") return json("Please provide contact consent.", 400);
  if (!token || token.length > 2048) return json("Complete the spam-protection check and try again.", 400);

  const verification = new FormData();
  verification.set("secret", turnstileSecret);
  verification.set("response", token);

  try {
    const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", body: verification, cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!verifyResponse.ok) return json("Spam-protection verification is temporarily unavailable.", 502);
    const verificationResult = (await verifyResponse.json()) as TurnstileResult;
    if (!verificationResult.success) return json("Spam-protection check failed. Please try again.", 400);

    if (verificationResult.hostname?.toLowerCase() !== host) {
      return json("Spam-protection verification did not match this website.", 400);
    }
    if (verificationResult.action !== "contact") {
      return json("Spam-protection verification did not match this form.", 400);
    }

    const forwarded = new FormData();
    forwarded.set("name", name);
    forwarded.set("email", email);
    forwarded.set("interest", interest);
    forwarded.set("message", message);
    forwarded.set("consent", "yes");
    const delivery = await fetch(endpoint, {
      method: "POST", headers: { Accept: "application/json" }, body: forwarded,
      cache: "no-store", signal: AbortSignal.timeout(10000),
    });
    if (!delivery.ok) return json("The request could not be delivered. Please try again later.", 502);
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return json("The contact service is temporarily unavailable. Please try again later.", 502);
  }
}
