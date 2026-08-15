'use client';
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import DashboardStats from '@/components/DashboardStats';
import ResetTimerCard from '@/components/ResetTimerCard';
import StreetGrid from '@/components/StreetGrid';
import FieldOperatorView from '@/components/FieldOperatorView';
import SacaModal from '@/components/SacaModal';
import ExportModal from '@/components/ExportModal';
import { Loader2, RefreshCw, AlertCircle } from 'lucide-react';

export default function HomePage() {
  const [sacas, setSacas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('dashboard'); // 'dashboard' | 'field'
  
  // Timer & Date state
  const [nextResetInSeconds, setNextResetInSeconds] = useState(86400);
  const [dayDate, setDayDate] = useState(new Date().toLocaleDateString('pt-BR'));

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSaca, setEditingSaca] = useState(null);
  const [defaultRua, setDefaultRua] = useState('');
  const [isExportOpen, setIsExportOpen] = useState(false);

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
    // Atualização em tempo real a cada 5 segundos para sincronia entre ruas
    const interval = setInterval(() => {
      fetchSacas();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Handlers CRUD
  const handleSaveSaca = async (sacaData) => {
    try {
      if (sacaData.id) {
        // PUT update
        const res = await fetch(`/api/sacas/${sacaData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sacaData)
        });
        const result = await res.json();
        if (result.success) {
          setSacas(prev => prev.map(s => s.id === sacaData.id ? result.data : s));
        }
      } else {
        // POST add new
        const res = await fetch('/api/sacas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sacaData)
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
    if (!confirm('Tem certeza que deseja excluir a anotação desta casa/rua?')) return;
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
    // Atualização otimista na interface
    setSacas(prev => prev.map(s => s.id === id ? { ...s, quantidade: newQuantity } : s));

    try {
      await fetch(`/api/sacas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantidade: newQuantity })
      });
    } catch (err) {
      console.error('Erro ao atualizar quantidade:', err);
      fetchSacas(); // Reverte em caso de erro
    }
  };

  const handleManualReset = async () => {
    if (!confirm('Deseja ZERAR TODOS os dados de sacas registrados hoje? Esta ação libera o banco de dados para as próximas 24h.')) {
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

  const handleOpenModal = (options = null) => {
    if (options && options.rua) {
      setDefaultRua(options.rua);
      setEditingSaca(null);
    } else if (options && options.id) {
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
      
      {/* App Header */}
      <Header
        viewMode={viewMode}
        setViewMode={setViewMode}
        onOpenModal={handleOpenModal}
        onOpenExport={() => setIsExportOpen(true)}
        totalSacas={sacas.reduce((acc, curr) => acc + curr.quantidade, 0)}
        onResetData={handleManualReset}
      />

      {/* Error Alert if any */}
      {error && (
        <div className="glass-panel" style={{ padding: '14px 20px', marginBottom: '20px', borderColor: 'var(--accent-rose)', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AlertCircle size={20} color="var(--accent-rose)" />
          <span>{error}</span>
        </div>
      )}

      {/* 24-Hour Reset Banner Card */}
      <ResetTimerCard
        nextResetInSeconds={nextResetInSeconds}
        dayDate={dayDate}
        onManualReset={handleManualReset}
      />

      {/* Dashboard Stats */}
      <DashboardStats sacas={sacas} />

      {/* Main View: Grid by Street OR Mobile Field View */}
      {viewMode === 'dashboard' ? (
        <StreetGrid
          sacas={sacas}
          onEdit={(saca) => handleOpenModal(saca)}
          onDelete={handleDeleteSaca}
          onQuickUpdateQuantity={handleQuickUpdateQuantity}
          onOpenModal={handleOpenModal}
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
        <p>SacaControl © {new Date().getFullYear()} • Sistema de Controle por Rua e Número com Reset Diário 24h Vercel</p>
      </footer>

      {/* CRUD Modal */}
      <SacaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveSaca}
        editingSaca={editingSaca}
        defaultRua={defaultRua}
      />

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        sacas={sacas}
        dayDate={dayDate}
      />

    </main>
  );
}
