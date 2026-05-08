export async function POST(req) {
  try {
    const body = await req.json();

    const response = await fetch('https://api.moyasar.com/v1/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + Buffer.from(process.env.MOYASAR_SECRET_KEY + ':').toString('base64')
      },
      body: JSON.stringify({
        amount: body.amount,
        currency: body.currency,
        description: 'AI SaaS Subscription',
        callback_url: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
      })
    });

    const data = await response.json();

    return Response.json({
      url: data.source?.transaction_url || null,
      raw: data
    });

  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}