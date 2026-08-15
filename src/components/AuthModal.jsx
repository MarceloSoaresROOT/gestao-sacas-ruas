'use client';
import React, { useState } from 'react';
import { X, LogIn, UserPlus, Shield, User, Lock, KeyRound, Sparkles } from 'lucide-react';
import { authenticate } from '@/lib/auth';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [loginInput, setLoginInput] = useState('');
  const [password, setPassword] = useState('');
  const [nomeInput, setNomeInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (isRegisterMode) {
      if (!loginInput || !password || !nomeInput) {
        setErrorMsg('Preencha todos os campos para se cadastrar.');
        return;
      }
      // Cadastro de novo usuário operador
      const newUser = {
        id: `usr-${Date.now()}`,
        user: loginInput.trim().toLowerCase(),
        nome: nomeInput.trim(),
        role: 'user'
      };
      onLoginSuccess(newUser);
      onClose();
    } else {
      const user = authenticate(loginInput.trim(), password);
      if (user) {
        onLoginSuccess(user);
        onClose();
      } else {
        setErrorMsg('Usuário ou senha incorretos. Tente os botões de atalho abaixo.');
      }
    }
  };

  const handleQuickLogin = (roleType) => {
    if (roleType === 'admin') {
      const user = authenticate('admin', 'admin123');
      onLoginSuccess(user);
    } else {
      const user = authenticate('operador', 'operador123');
      onLoginSuccess(user);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel" style={{ width: '100%', maxWidth: '460px', padding: '28px', position: 'relative' }}>
        
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            right: '20px',
            top: '20px',
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer'
          }}
        >
          <X size={24} />
        </button>

        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'var(--gradient-main)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <LogIn size={22} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', color: '#fff', margin: 0 }}>
              {isRegisterMode ? 'Criar Conta no Sistema' : 'Entrar na sua Conta'}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {isRegisterMode ? 'Cadastre-se para editar e apagar sacas.' : 'Identifique-se para liberar ações de edição e relatórios.'}
            </p>
          </div>
        </div>

        {/* Quick Demo Login Shortcut Buttons */}
        {!isRegisterMode && (
          <div style={{ 
            background: 'rgba(15, 23, 42, 0.8)', 
            padding: '14px', 
            borderRadius: '12px', 
            marginBottom: '20px',
            border: '1px solid rgba(99, 102, 241, 0.3)' 
          }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              ⚡ ENTRADA RÁPIDA (CONTAS PRÉ-DEFINIDAS)
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button 
                type="button" 
                onClick={() => handleQuickLogin('admin')}
                className="btn btn-primary btn-sm"
                style={{ background: 'var(--gradient-amber)', fontSize: '0.8rem' }}
              >
                <Shield size={14} /> Entrar como Admin
              </button>

              <button 
                type="button" 
                onClick={() => handleQuickLogin('user')}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.8rem' }}
              >
                <User size={14} /> Entrar como Operador
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <div style={{ 
            background: 'rgba(244, 63, 94, 0.15)', 
            color: '#fca5a5', 
            padding: '10px 14px', 
            borderRadius: '8px', 
            fontSize: '0.85rem', 
            marginBottom: '16px',
            border: '1px solid rgba(244, 63, 94, 0.3)' 
          }}>
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          
          {isRegisterMode && (
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                Seu Nome Completo *
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Ex: Carlos Silva"
                value={nomeInput}
                onChange={(e) => setNomeInput(e.target.value)}
                required
              />
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
              {isRegisterMode ? 'Nome de Usuário *' : 'Usuário ou E-mail'}
            </label>
            <input
              type="text"
              className="input-field"
              placeholder={isRegisterMode ? "Ex: carlossilva" : "admin ou operador"}
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
              Senha
            </label>
            <input
              type="password"
              className="input-field"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>
            {isRegisterMode ? <UserPlus size={18} /> : <LogIn size={18} />}
            {isRegisterMode ? 'Concluir Cadastro' : 'Entrar no Sistema'}
          </button>

        </form>

        <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {isRegisterMode ? (
            <span>Já tem uma conta? <a href="#" onClick={(e) => { e.preventDefault(); setIsRegisterMode(false); }} style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Fazer Login</a></span>
          ) : (
            <span>Não tem conta? <a href="#" onClick={(e) => { e.preventDefault(); setIsRegisterMode(true); }} style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Criar uma conta nova</a></span>
          )}
        </div>

      </div>
    </div>
  );
}
