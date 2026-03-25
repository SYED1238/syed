import { useState } from 'react';
import api from '../api/client';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const url = isLogin ? '/auth/login' : '/auth/register';
    const { data } = await api.post(url, form);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    toast.success('Authenticated successfully');
    navigate('/');
  };

  const forgot = async () => {
    await api.post('/auth/forgot-password', { email: form.email });
    toast('Reset email flow triggered (mock).');
  };

  return (
    <form className="auth glass" onSubmit={submit}>
      <h2>{isLogin ? 'Login' : 'Register'}</h2>
      {!isLogin && <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} required />}
      <input placeholder="Email" type="email" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      <button type="submit">Continue</button>
      <button type="button" onClick={() => setIsLogin(!isLogin)}>Switch to {isLogin ? 'Register' : 'Login'}</button>
      <button type="button" onClick={forgot}>Forgot password</button>
    </form>
  );
}
