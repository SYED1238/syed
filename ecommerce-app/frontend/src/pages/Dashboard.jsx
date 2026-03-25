import { useEffect, useState } from 'react';
import api from '../api/client';

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/users/me').then(({ data }) => setProfile(data));
    api.get('/orders/mine').then(({ data }) => setOrders(data));
  }, []);

  if (!profile) return <div className="container">Loading dashboard...</div>;

  return (
    <section className="container">
      <h2>{profile.name}'s Dashboard</h2>
      <p>Email: {profile.email}</p>
      <h3>Addresses</h3>
      {profile.addresses?.map((a, idx) => <p key={idx}>{a.label}: {a.line1}, {a.city}</p>)}
      <h3>Order History</h3>
      {orders.map((o) => <div key={o._id} className="glass">#{o._id.slice(-6)} - ${o.total.toFixed(2)} - {o.status}</div>)}
    </section>
  );
}
