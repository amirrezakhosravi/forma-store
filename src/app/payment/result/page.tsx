import Link from "next/link";

type Props = { searchParams: Promise<{ status?: string; reference?: string; order?: string; message?: string }> };
export default async function PaymentResult({ searchParams }: Props) {
  const params = await searchParams;
  const success = params.status === "success";
  const cancelled = params.status === "cancelled";
  return <main className="result-page"><Link className="wordmark" href="/">forma<span>®</span></Link><section className={`result-card ${success ? "result-success" : ""}`}><div className="result-icon">{success ? "✓" : cancelled ? "↶" : "!"}</div><p className="eyebrow">{success ? "PAYMENT CONFIRMED" : cancelled ? "PAYMENT NOT COMPLETED" : "PAYMENT UPDATE"}</p><h1>{success ? "Thank you. It’s yours." : cancelled ? "No payment was taken." : "We couldn’t confirm that payment."}</h1><p>{success ? "Your order has been verified by Yekpay Sandbox. We’ve saved the payment reference below." : params.message || (cancelled ? "You can return to your bag and try again whenever you’re ready." : "Please contact us if the payment was deducted from your account.")}</p>{(params.reference || params.order) && <div className="result-reference">{params.order && <span>Order <b>{params.order}</b></span>}{params.reference && <span>Reference <b>{params.reference}</b></span>}</div>}<Link className="dark-button" href="/">Return to Forma <span>↗</span></Link></section><footer>Forma Studio · Sandbox transaction only</footer></main>;
}
