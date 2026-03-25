import { useMemo, useState } from 'react';
import { useStore } from '../store/useStore';
import api from '../api/client';
import toast from 'react-hot-toast';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');

function CheckoutForm({ total, cart, couponCode }) {
  const stripe = useStripe();
  const elements = useElements();

  const pay = async () => {
    if (!stripe || !elements) return;

    const { error } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required'
    });

    if (error) return toast.error(error.message || 'Payment failed');

    const payload = {
      couponCode,
      shippingOption: 'standard',
      shippingAddress: { line1: '123 Demo St', city: 'San Francisco', country: 'US' },
      items: cart.map((c) => ({ product: c._id, quantity: c.quantity }))
    };
    await api.post('/orders', payload);
    toast.success('Order placed! Confirmation email sent (mock).');
  };

  return <button onClick={pay}>Pay ${total.toFixed(2)}</button>;
}

export default function Checkout() {
  const { cart } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.quantity, 0), [cart]);
  const discount = couponCode === 'SAVE10' ? subtotal * 0.1 : 0;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + tax + 6;

  const setupIntent = async () => {
    const amount = Math.round(total * 100);
    const { data } = await api.post('/payments/create-intent', { amount, metadata: { source: 'checkout' } });
    setClientSecret(data.clientSecret);
  };

  return (
    <section className="container glass">
      <h2>Checkout</h2>
      <label>Coupon</label>
      <input value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="SAVE10" />
      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      <p>Tax: ${tax.toFixed(2)}</p>
      <p>Total: ${total.toFixed(2)}</p>
      {!clientSecret && <button onClick={setupIntent}>Initialize Stripe Payment</button>}
      {clientSecret && (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <PaymentElement />
          <CheckoutForm total={total} cart={cart} couponCode={couponCode} />
        </Elements>
      )}
    </section>
  );
}
