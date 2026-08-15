'use client';
import React, { useState } from 'react';
import { X, LogIn, Lock, User } from 'lucide-react';
import { authenticate } from '@/lib/auth';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [loginInput, setLoginInput] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!loginInput || !password) {
      setErrorMsg('Informe o usuário e a senha.');
      return;
    }

    const user = authenticate(loginInput.trim(), password);
    if (user) {
      onLoginSuccess(user);
      setLoginInput('');
      setPassword('');
      onClose();
    } else {
      setErrorMsg('Usuário ou senha incorretos.');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '28px', position: 'relative' }}>
        
        {/* Close button */}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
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
              Acesso ao Sistema
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Digite seu usuário e senha para entrar.
            </p>
          </div>
        </div>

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

        {/* Standard Login Form Only */}
        <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
              <User size={14} style={{ display: 'inline', marginRight: '4px' }} /> Usuário
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="Digite seu usuário..."
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
              <Lock size={14} style={{ display: 'inline', marginRight: '4px' }} /> Senha
            </label>
            <input
              type="password"
              className="input-field"
              placeholder="Digite sua senha..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>
            <LogIn size={18} /> Entrar
          </button>

        </form>

      </div>
    </div>
  );
}
