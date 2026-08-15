'use client';
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import DashboardStats from '@/components/DashboardStats';
import ResetTimerCard from '@/components/ResetTimerCard';
import StreetGrid from '@/components/StreetGrid';
import FieldOperatorView from '@/components/FieldOperatorView';
import SacaModal from '@/components/SacaModal';
import ExportModal from '@/components/ExportModal';
import AuthModal from '@/components/AuthModal';
import { Loader2, AlertCircle } from 'lucide-react';
import { PREDEFINED_USERS } from '@/lib/auth';

export default function HomePage() {
  const [sacas, setSacas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('dashboard');
  
  // User Auth State (Default: null / Visitante, ou recuperado do localStorage)
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Timer & Date state
  const [nextResetInSeconds, setNextResetInSeconds] = useState(86400);
  const [dayDate, setDayDate] = useState(new Date().toLocaleDateString('pt-BR'));

  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSaca, setEditingSaca] = useState(null);
  const [defaultRua, setDefaultRua] = useState('');
  const [isExportOpen, setIsExportOpen] = useState(false);

  // Carregar usuário salvo no localStorage
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('sacacontrol_user');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Carregar sacas da API
  const fetchSacas = async () => {
    try {
      const res = await fetch('/api/sacas', { cache: 'no-store' });
      const data = await res.json();
      
      if (data.success) {
        setSacas(data.sacas || []);
        if (data.nextResetInSeconds !== undefined) {
          setNextResetInSeconds(data.nextResetInSeconds);
        }
        if (data.dayDate) {
          setDayDate(data.dayDate);
        }
        setError(null);
      } else {
        setError(data.error || 'Erro ao carregar sacas');
      }
    } catch (err) {
      console.error('Erro ao buscar sacas:', err);
      setError('Erro de conexão com o servidor de nuvem');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSacas();
    const interval = setInterval(() => {
      fetchSacas();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('sacacontrol_user', JSON.stringify(user));
    } catch (e) {}
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('sacacontrol_user');
    } catch (e) {}
  };

  // Handlers CRUD
  const handleSaveSaca = async (sacaData) => {
    try {
      // Se não estiver logado, mas forneceu o nome no form, aceita a adição
      const anotadorFinal = currentUser ? currentUser.nome : (sacaData.anotadoPor || 'Visitante da Rua');

      if (sacaData.id) {
        if (!currentUser) {
          alert('Login necessário para salvar edições.');
          setIsAuthModalOpen(true);
          return;
        }
        const res = await fetch(`/api/sacas/${sacaData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...sacaData, anotadoPor: anotadorFinal })
        });
        const result = await res.json();
        if (result.success) {
          setSacas(prev => prev.map(s => s.id === sacaData.id ? result.data : s));
        }
      } else {
        // Nova Saca: Permitido para qualquer pessoa (mesmo sem conta)
        const res = await fetch('/api/sacas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...sacaData, anotadoPor: anotadorFinal })
        });
        const result = await res.json();
        if (result.success) {
          setSacas(prev => [result.data, ...prev]);
        }
      }
    } catch (err) {
      console.error('Erro ao salvar saca:', err);
      alert('Erro ao salvar no servidor. Tente novamente.');
    }
  };

  const handleDeleteSaca = async (id) => {
    if (!currentUser) {
      alert('Somente usuários registrados em uma conta podem apagar sacas.');
      setIsAuthModalOpen(true);
      return;
    }
    if (!confirm('Tem certeza que deseja excluir esta saca?')) return;
    
    try {
      const res = await fetch(`/api/sacas/${id}`, { method: 'DELETE' });
      const result = await res.json();
      if (result.success) {
        setSacas(prev => prev.filter(s => s.id !== id));
      }
    } catch (err) {
      console.error('Erro ao excluir saca:', err);
    }
  };

  const handleQuickUpdateQuantity = async (id, newQuantity) => {
    if (!currentUser) {
      alert('Somente usuários registrados em uma conta podem alterar a quantidade de sacas.');
      setIsAuthModalOpen(true);
      return;
    }

    setSacas(prev => prev.map(s => s.id === id ? { ...s, quantidade: newQuantity, anotadoPor: currentUser.nome } : s));

    try {
      await fetch(`/api/sacas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantidade: newQuantity, anotadoPor: currentUser.nome })
      });
    } catch (err) {
      console.error('Erro ao atualizar quantidade:', err);
      fetchSacas();
    }
  };

  const handleManualReset = async () => {
    if (!currentUser || currentUser.role !== 'admin') {
      alert('Acesso Restrito: Somente administradores podem zerar o contador do dia.');
      setIsAuthModalOpen(true);
      return;
    }

    if (!confirm('Deseja ZERAR TODOS os dados de sacas registrados hoje? Esta ação libera o banco para as próximas 24h.')) {
      return;
    }

    try {
      const res = await fetch('/api/sacas', { method: 'DELETE' });
      const result = await res.json();
      if (result.success) {
        setSacas([]);
        setNextResetInSeconds(86400);
        alert('Dados zerados com sucesso para as próximas 24 horas!');
      }
    } catch (err) {
      console.error('Erro ao zerar dados:', err);
    }
  };

  const handleOpenExport = () => {
    if (!currentUser || currentUser.role !== 'admin') {
      alert('Acesso Restrito: Somente administradores do site podem baixar os relatórios em CSV/PDF.');
      setIsAuthModalOpen(true);
      return;
    }
    setIsExportOpen(true);
  };

  const handleOpenModal = (options = null) => {
    if (options && options.rua) {
      setDefaultRua(options.rua);
      setEditingSaca(null);
    } else if (options && options.id) {
      if (!currentUser) {
        alert('Para editar sacas existentes, faça login na sua conta.');
        setIsAuthModalOpen(true);
        return;
      }
      setEditingSaca(options);
      setDefaultRua('');
    } else {
      setEditingSaca(null);
      setDefaultRua('');
    }
    setIsModalOpen(true);
  };

  if (loading && sacas.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '16px' }}>
        <Loader2 className="animate-spin" size={42} color="var(--accent-primary)" />
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Conectando ao servidor em nuvem Vercel...</p>
      </div>
    );
  }

  return (
    <main>
      
      {/* App Header with Account Status */}
      <Header
        currentUser={currentUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        viewMode={viewMode}
        setViewMode={setViewMode}
        onOpenModal={handleOpenModal}
        onOpenExport={handleOpenExport}
        totalSacas={sacas.reduce((acc, curr) => acc + curr.quantidade, 0)}
      />

      {/* Error Alert */}
      {error && (
        <div className="glass-panel" style={{ padding: '14px 20px', marginBottom: '20px', borderColor: 'var(--accent-rose)', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AlertCircle size={20} color="var(--accent-rose)" />
          <span>{error}</span>
        </div>
      )}

      {/* 24-Hour Reset Banner */}
      <ResetTimerCard
        nextResetInSeconds={nextResetInSeconds}
        dayDate={dayDate}
        onManualReset={handleManualReset}
        currentUser={currentUser}
      />

      {/* Dashboard Stats */}
      <DashboardStats sacas={sacas} />

      {/* Main Table / Grid */}
      {viewMode === 'dashboard' ? (
        <StreetGrid
          sacas={sacas}
          currentUser={currentUser}
          onEdit={(saca) => handleOpenModal(saca)}
          onDelete={handleDeleteSaca}
          onQuickUpdateQuantity={handleQuickUpdateQuantity}
          onOpenModal={handleOpenModal}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
        />
      ) : (
        <FieldOperatorView
          sacas={sacas}
          onQuickUpdateQuantity={handleQuickUpdateQuantity}
          onOpenModal={handleOpenModal}
        />
      )}

      {/* Footer Info */}
      <footer style={{ textAlign: 'center', marginTop: '48px', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
        <p>SacaControl © {new Date().getFullYear()} • Sistema de Controle por Rua e Número com Reset 24h Vercel</p>
      </footer>

      {/* Auth Modal (Login / Register) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* CRUD Saca Modal */}
      <SacaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveSaca}
        editingSaca={editingSaca}
        defaultRua={defaultRua}
      />

      {/* Export Modal (Admin only) */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        sacas={sacas}
        dayDate={dayDate}
      />

    </main>
  );
}
