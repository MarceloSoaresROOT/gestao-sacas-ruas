'use client';
import React from 'react';
import { Package, PlusCircle, Smartphone, LayoutDashboard, Cloud, Download, LogIn, LogOut, Shield, User } from 'lucide-react';

export default function Header({ 
  currentUser,
  onOpenAuthModal,
  onLogout,
  viewMode, 
  setViewMode, 
  onOpenModal, 
  onOpenExport 
}) {
  return (
    <header className="glass-panel" style={{ padding: '16px 24px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Logo & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '12px',
            background: 'var(--gradient-main)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)'
          }}>
            <Package size={26} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.4rem', color: '#fff', margin: 0 }}>SacaControl</h1>
              <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                <Cloud size={12} /> Nuvem Vercel
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Controle de Sacas por Rua e Número • Reset 24h
            </p>
          </div>
        </div>

        {/* Auth User Profile & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          
          {/* User Account Status Pill */}
          {currentUser ? (
            <div style={{ 
              background: 'rgba(15, 23, 42, 0.9)', 
              padding: '6px 14px', 
              borderRadius: '9999px', 
              border: '1px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {currentUser.role === 'admin' ? (
                  <Shield size={16} color="var(--accent-amber)" />
                ) : (
                  <User size={16} color="var(--accent-emerald)" />
                )}
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
                  {currentUser.nome}
                </span>
                <span className={`badge ${currentUser.role === 'admin' ? 'badge-pendente' : 'badge-recolhido'}`} style={{ fontSize: '0.65rem' }}>
                  {currentUser.role === 'admin' ? 'ADMINISTRADOR' : 'OPERADOR'}
                </span>
              </div>

              <button 
                onClick={onLogout}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                title="Sair da conta"
              >
                <LogOut size={16} color="var(--accent-rose)" />
              </button>
            </div>
          ) : (
            <button onClick={onOpenAuthModal} className="btn btn-secondary btn-sm">
              <LogIn size={16} /> Entrar / Criar Conta
            </button>
          )}

          {/* Mode Selector */}
          <div style={{ 
            background: 'rgba(15, 23, 42, 0.8)', 
            padding: '4px', 
            borderRadius: '12px', 
            border: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            gap: '4px'
          }}>
            <button
              onClick={() => setViewMode('dashboard')}
              className={`btn btn-sm ${viewMode === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ border: 'none' }}
            >
              <LayoutDashboard size={16} /> Tabela
            </button>
            <button
              onClick={() => setViewMode('field')}
              className={`btn btn-sm ${viewMode === 'field' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ border: 'none' }}
            >
              <Smartphone size={16} /> Modo Campo
            </button>
          </div>

          {/* Export button (Admin only warning / action) */}
          <button onClick={onOpenExport} className="btn btn-secondary btn-sm" title="Exportar relatório CSV/PDF">
            <Download size={16} /> Relatório
          </button>

          {/* New Saca button (Allowed for EVERYONE, including non-logged in users) */}
          <button onClick={() => onOpenModal(null)} className="btn btn-primary btn-sm">
            <PlusCircle size={18} /> Anotar Saca
          </button>
        </div>

      </div>
    </header>
  );
}
