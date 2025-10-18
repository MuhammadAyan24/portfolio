"use client";
import { useState } from 'react';
import { login, register } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (isRegister) {
        await register(name, email, password);
      } else {
        await login(email, password);
      }
      router.replace('/dashboard');
    } catch (e: any) {
      setError(e.message || 'Failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">{isRegister ? 'Register' : 'Login'}</h1>
      <p className="text-sm text-gray-600 mb-4">Apna account banayein ya login karein. Asaan sa process.</p>
      <form onSubmit={onSubmit} className="space-y-3">
        {isRegister && (
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button
          disabled={loading}
          className="w-full px-4 py-2 rounded bg-black text-white disabled:opacity-60"
        >{loading ? 'Please wait...' : (isRegister ? 'Create Account' : 'Login')}</button>
      </form>
      <button
        className="mt-3 text-sm underline"
        onClick={() => setIsRegister(v => !v)}
      >{isRegister ? 'Already have an account? Login' : 'New here? Register'}</button>
    </main>
  );
}
