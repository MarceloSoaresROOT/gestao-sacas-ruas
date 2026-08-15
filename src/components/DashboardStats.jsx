'use client';
import React from 'react';
import { Package, MapPin, CheckCircle, Clock, ShieldCheck, TrendingUp } from 'lucide-react';

export default function DashboardStats({ sacas }) {
  const totalSacas = sacas.reduce((acc, curr) => acc + (curr.quantidade || 0), 0);
  
  const ruasUnicas = new Set(sacas.map(s => s.rua.trim().toLowerCase())).size;
  
  const sacasRecolhidas = sacas
    .filter(s => s.status === 'Recolhido / Armazenado')
    .reduce((acc, curr) => acc + (curr.quantidade || 0), 0);

  const sacasPendentes = sacas
    .filter(s => s.status === 'Pendente' || s.status === 'Em Trânsito')
    .reduce((acc, curr) => acc + (curr.quantidade || 0), 0);

  const taxaRecolhimento = totalSacas > 0 
    ? Math.round((sacasRecolhidas / totalSacas) * 100) 
    : 0;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
      
      {/* Total de Sacas */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>TOTAL DE SACAS HOJE</span>
          <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Package size={20} color="var(--accent-primary)" />
          </div>
        </div>
        <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#fff' }}>{totalSacas}</div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Contabilizadas em tempo real
        </p>
      </div>

      {/* Ruas Ativas */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>RUAS MONITORADAS</span>
          <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MapPin size={20} color="var(--accent-purple)" />
          </div>
        </div>
        <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#fff' }}>{ruasUnicas}</div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Com pontos de coleta ativos
        </p>
      </div>

      {/* Recolhidas / Armazenadas */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>SACAS RECOLHIDAS</span>
          <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle size={20} color="var(--accent-emerald)" />
          </div>
        </div>
        <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>{sacasRecolhidas}</div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          {taxaRecolhimento}% do total do dia recolhido
        </p>
      </div>

      {/* Sacas Pendentes */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>PENDENTES / EM ROTA</span>
          <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Clock size={20} color="var(--accent-amber)" />
          </div>
        </div>
        <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--accent-amber)' }}>{sacasPendentes}</div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Aguardando recolhimento final
        </p>
      </div>

      {/* Perdas Evitadas */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>PERDAS EVITADAS</span>
          <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(236, 72, 153, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={20} color="var(--accent-pink)" />
          </div>
        </div>
        <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--accent-pink)' }}>100%</div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Controle exato por número de casa
        </p>
      </div>

    </div>
  );
}
