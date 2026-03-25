import { useEffect, useState } from 'react';
import api from '../api/client';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Admin() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/stats').then(({ data }) => setStats(data));
  }, []);

  if (!stats) return <div className="container">Loading analytics...</div>;

  const chartData = Object.entries(stats.salesByDay).map(([date, total]) => ({ date, total }));

  return (
    <section className="container">
      <h2>Admin Analytics</h2>
      <p>Users: {stats.users} | Products: {stats.products} | Orders: {stats.orders} | Revenue: ${stats.revenue.toFixed(2)}</p>
      <div style={{ width: '100%', height: 260 }} className="glass">
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <XAxis dataKey="date" hide />
            <YAxis />
            <Tooltip />
            <Line dataKey="total" stroke="#7c5cff" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/admin/export/orders.csv`} target="_blank">Export orders CSV</a>
    </section>
  );
}
