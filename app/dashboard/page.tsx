'use client';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function Dashboard() {
  const { user, logout } = useAuth()!;

  return (
    <ProtectedRoute>
      <div style={{ padding: '60px', maxWidth: '700px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Dashboard</h1>
        <p style={{ color: '#6b7280', marginBottom: '32px' }}>
          Bem-vindo, <strong>{(user as any)?.displayName || (user as any)?.email}</strong>! Você está logado.
        </p>
        <p style={{ color: '#6b7280', marginBottom: '32px' }}>
          Esta página é protegida — só aparece para usuários autenticados.
        </p>
        <button onClick={logout} style={{ padding: '10px 24px', background: '#ef4444',
          color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer',
          fontSize: '14px', fontWeight: '600' }}>
          Sair
        </button>
      </div>
    </ProtectedRoute>
  );
}























