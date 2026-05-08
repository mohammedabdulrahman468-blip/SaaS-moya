'use client';
import { useState } from 'react';

export default function PayPage() {
  const [loading, setLoading] = useState(false);

  const pay = async () => {
    setLoading(true);

    const res = await fetch('/api/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: 300, // 3 USD = 300 cents
        currency: 'USD',
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.url) {
      window.location.href = data.url;
    } else {
      alert('خطأ في الدفع');
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>💳 الدفع عبر Moyasar</h2>
      <button onClick={pay} disabled={loading}>
        {loading ? 'جاري التحويل...' : 'ادفع الآن 3$'}
      </button>
    </div>
  );
}