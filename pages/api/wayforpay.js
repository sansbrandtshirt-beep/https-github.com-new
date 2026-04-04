export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).end();
  }

  const data = req.body;

  if (data.transactionStatus !== "Approved") {
    return res.status(200).json({ skipped: true });
  }

  const amount = Number(data.amount);
  const orderId = String(data.orderReference);

  await fetch("https://www.google-analytics.com/mp/collect?measurement_id=G-J7PHBPYKQ2&api_secret=IxKuWsBmQ6qIXf5A89gDIg", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      client_id: orderId,
      events: [
        {
          name: "purchase",
          params: {
            value: amount,
            currency: "UAH",
            transaction_id: orderId
          }
        }
      ]
    })
  });

  return res.status(200).json({ ok: true });
}
