'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');

  return (
    <main className="container" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <section className="panel" style={{ width: 'min(460px, 100%)' }}>
        <span className="eyebrow">Admin</span>
        <h1>Sign in</h1>
        <p>Replace this with Supabase auth for production.</p>
        <form className="admin-form" onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); if (fd.get('email') === 'admin@toolrank.com' && fd.get('password') === 'admin123') router.push('/admin'); else setError('Incorrect email or password.'); }}>
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />
          <button className="btn" type="submit">Login</button>
        </form>
        <p className="small-muted">Demo: admin@toolrank.com / admin123</p>
        {error ? <p>{error}</p> : null}
      </section>
    </main>
  );
}
