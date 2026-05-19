'use client';
import { useState, type SyntheticEvent } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const router = useRouter();

  const handleLogin = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErro('');

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      router.push('/dashboard');
    } catch (error) {
      setErro('Email ou senha incorretos.');
    }
  };

  const estiloInput = {
    width: '100%', padding: '10px 12px', borderRadius: '8px',
    border: '1px solid #ddd', fontSize: '15px', marginTop: '6px',
  };

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto', padding: '32px',
      border: '1px solid #e5e7eb', borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,.08)' }}>

      <h1 style={{ fontSize: '24px', marginBottom: '6px' }}>Entrar</h1>
      <p style={{ color: '#6b7280', marginBottom: '24px', fontSize: '14px' }}>
        Não tem conta? <Link href="/cadastro" style={{ color: '#3b82f6' }}>Cadastre-se</Link>
      </p>

      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontWeight: '500', fontSize: '14px' }}>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com" required style={estiloInput} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: '500', fontSize: '14px' }}>Senha</label>
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)}
            placeholder="••••••" required style={estiloInput} />
        </div>

        {erro && (
          <p style={{ color: '#ef4444', marginBottom: '16px', fontSize: '14px' }}>{erro}</p>
        )}

        <button type="submit" style={{ width: '100%', padding: '12px',
          background: '#3b82f6', color: 'white', border: 'none',
          borderRadius: '8px', fontSize: '15px', cursor: 'pointer', fontWeight: '600' }}>
          Entrar
        </button>
      </form>
    </div>
  );
}
