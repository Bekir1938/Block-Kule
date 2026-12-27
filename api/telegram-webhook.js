export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).json({ ok: true });
  }

  const token = process.env.BOT_TOKEN;
  if (!token) {
    return res.status(500).json({ error: "BOT_TOKEN missing" });
  }

  const update = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  const apiBase = `https://api.telegram.org/bot${token}`;

  try {
    if (update.pre_checkout_query) {
      await fetch(`${apiBase}/answerPreCheckoutQuery`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pre_checkout_query_id: update.pre_checkout_query.id,
          ok: true
        })
      });
    }

    if (update.message && update.message.successful_payment) {
      console.log("Stars payment success:", update.message.successful_payment);
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Webhook error:", err);
    return res.status(200).json({ ok: true });
  }
}
