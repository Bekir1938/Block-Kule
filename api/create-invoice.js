export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.BOT_TOKEN;
  if (!token) {
    return res.status(500).json({ error: "BOT_TOKEN missing" });
  }

  const packs = {
    unlimited: { title: "Sınırsız (24 Saat)", description: "BLOK KULE v2 24 saat sınırsız can", lives: 999, stars: 100 },
    pack5: { title: "+5 Can", description: "BLOK KULE v2 can paketi", lives: 5, stars: 20 },
    pack15: { title: "+15 Can", description: "BLOK KULE v2 can paketi", lives: 15, stars: 50 },
  };

  const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  const pack = packs[body.packId];
  if (!pack) {
    return res.status(400).json({ error: "Invalid packId" });
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/createInvoiceLink`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: pack.title,
      description: pack.description,
      payload: JSON.stringify({ packId: body.packId, lives: pack.lives }),
      currency: "XTR",
      prices: [{ label: pack.title, amount: pack.stars }],
    }),
  });

  const data = await response.json();
  if (!data.ok) {
    return res.status(500).json({ error: data.description || "Invoice failed" });
  }

  return res.status(200).json({ invoiceLink: data.result });
}
