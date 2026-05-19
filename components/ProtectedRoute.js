'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Se terminou de carregar e não há usuário, manda para o login
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Enquanto verifica, mostra "Carregando..."
  if (loading || !user) {
    return <p style={{ padding: '40px', textAlign: 'center' }}>Carregando...</p>;
  }

  return children;
}