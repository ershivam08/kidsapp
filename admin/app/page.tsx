'use client';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, setToken } from '../lib/api';

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'setup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [setupToken, setSetupToken] = useState('');
  const [error, setError] = useState('');
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setError('');
    try {
      const r = await api<{ token: string }>(mode === 'login' ? '/api/auth/login' : '/api/auth/setup', { method: 'POST', body: mode === 'login' ? { email, password } : { email, password, setupToken } });
      setToken(r.token); router.push('/dashboard');
    } catch (err) { setError((err as Error).message); }
  };
  return (
    <form className="card" onSubmit={submit} style={{ maxWidth: 420, margin: '60px auto' }}>
      <h1>Little Genius Kids Admin</h1>
      <p>{mode === 'login' ? 'Sign in to manage learning content.' : 'Create the first admin. Needs the SETUP_TOKEN from the backend .env file.'}</p>
      <div className="row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
        <label>Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></label>
        <label>Password (10+ characters)<input type="password" required minLength={10} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
        {mode === 'setup' && <label>Setup token<input type="password" required value={setupToken} onChange={(e) => setSetupToken(e.target.value)} /></label>}
        {error && <div className="err" role="alert">{error}</div>}
        <button type="submit">{mode === 'login' ? 'Sign in' : 'Create admin'}</button>
        <button type="button" className="alt" onClick={() => { setMode(mode === 'login' ? 'setup' : 'login'); setError(''); }}>{mode === 'login' ? 'First time? Create the first admin' : 'Back to sign in'}</button>
      </div>
    </form>
  );
}
