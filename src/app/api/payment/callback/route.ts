import { NextResponse } from "next/server";

const YEKPAY_VERIFY = "https://api.ypsapi.com/api/sandbox/verify";

async function handleCallback(request: Request) {
  const merchantId = process.env.YEKPAY_MERCHANT_ID;
  const appUrl = process.env.APP_URL;
  if (!merchantId || !appUrl) return NextResponse.json({ error: "Payment verification is not configured." }, { status: 503 });

  let values: URLSearchParams;
  if (request.method === "POST") values = new URLSearchParams(await request.text());
  else values = new URL(request.url).searchParams;

  const authority = values.get("Authority") || values.get("authority") || "";
  const providerStatus = values.get("success") || values.get("Status") || values.get("status") || "";
  const resultUrl = new URL("/payment/result", appUrl);
  if (!authority) {
    resultUrl.searchParams.set("status", "error");
    resultUrl.searchParams.set("message", "The payment provider did not return a transaction reference.");
    return NextResponse.redirect(resultUrl);
  }
  if (!/^[a-zA-Z0-9_-]{4,160}$/.test(authority)) {
    resultUrl.searchParams.set("status", "error");
    resultUrl.searchParams.set("message", "The payment reference was invalid.");
    return NextResponse.redirect(resultUrl);
  }

  // Yekpay may return success=0 and an error description for a failed attempt.
  // Do not call verify or render a success state for that callback.
  if (providerStatus && !["1", "100", "success", "Success"].includes(providerStatus)) {
    resultUrl.searchParams.set("status", "failed");
    resultUrl.searchParams.set("message", values.get("description") || "Yekpay reported that the payment was not completed.");
    return NextResponse.redirect(resultUrl);
  }

  try {
    const response = await fetch(YEKPAY_VERIFY, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ merchantId, authority }),
      cache: "no-store",
    });
    const verified = await response.json() as { Code?: string | number; Description?: string; Reference?: string; OrderNo?: string };
    if (response.ok && Number(verified.Code) === 100) {
      resultUrl.searchParams.set("status", "success");
      if (verified.Reference) resultUrl.searchParams.set("reference", verified.Reference);
      if (verified.OrderNo) resultUrl.searchParams.set("order", verified.OrderNo);
    } else {
      resultUrl.searchParams.set("status", "failed");
      resultUrl.searchParams.set("message", verified.Description || "Yekpay could not verify this payment.");
    }
  } catch {
    resultUrl.searchParams.set("status", "error");
    resultUrl.searchParams.set("message", "We couldn’t reach Yekpay to verify this payment.");
  }
  return NextResponse.redirect(resultUrl);
}

export const GET = handleCallback;
export const POST = handleCallback;
