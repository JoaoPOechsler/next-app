'use client';
import { useState, FormEvent } from 'react';
import { createUserWithEmailAndPassword, updateProfile, AuthError } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Cadastro() {
  const [nome,  setNome]  = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro,  setErro]  = useState('');
  const router = useRouter();

  const handleCadastro = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErro('');

    try {
      // 1. Cria o usuário no Firebase com email e senha
      const resultado = await createUserWithEmailAndPassword(auth, email, senha);

      // 2. Salva o nome no perfil do usuário
      await updateProfile(resultado.user, { displayName: nome });

      // 3. Redireciona para o dashboard
      router.push('/dashboard');

    } catch (error) {
      const authError = error as AuthError;
      if (authError.code === 'auth/email-already-in-use') {
        setErro('Este email já está em uso.');
      } else if (authError.code === 'auth/weak-password') {
        setErro('A senha deve ter pelo menos 6 caracteres.');
      } else {
        setErro('Erro ao criar conta. Tente novamente.');
      }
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

      <h1 style={{ fontSize: '24px', marginBottom: '6px' }}>Criar Conta</h1>
      <p style={{ color: '#6b7280', marginBottom: '24px', fontSize: '14px' }}>
        Já tem conta? <Link href="/login" style={{ color: '#3b82f6' }}>Entrar</Link>
      </p>

      <form onSubmit={handleCadastro}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontWeight: '500', fontSize: '14px' }}>Nome</label>
          <input type="text" value={nome} onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome" required style={estiloInput} />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontWeight: '500', fontSize: '14px' }}>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com" required style={estiloInput} />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: '500', fontSize: '14px' }}>Senha</label>
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)}
            placeholder="Mínimo 6 caracteres" required style={estiloInput} />
        </div>

        {erro && (
          <p style={{ color: '#ef4444', marginBottom: '16px', fontSize: '14px' }}>{erro}</p>
        )}

        <button type="submit" style={{ width: '100%', padding: '12px',
          background: '#3b82f6', color: 'white', border: 'none',
          borderRadius: '8px', fontSize: '15px', cursor: 'pointer', fontWeight: '600' }}>
          Criar Conta
        </button>
      </form>
    </div>
  );
}