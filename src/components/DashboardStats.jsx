'use client';
import React from 'react';
import { Package, MapPin, Tag } from 'lucide-react';

export default function DashboardStats({ sacas }) {
  const totalSacas = sacas.reduce((acc, curr) => acc + (curr.quantidade || 0), 0);
  const ruasUnicas = new Set(sacas.map(s => s.rua.trim().toLowerCase())).size;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
      
      {/* Total de Sacas */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>TOTAL DE SACAS HOJE</span>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Package size={22} color="var(--accent-primary)" />
          </div>
        </div>
        <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#fff' }}>{totalSacas} <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-muted)' }}>sacas</span></div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Soma de todas as sacas registradas
        </p>
      </div>

      {/* Ruas Cadastradas */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>TOTAL DE RUAS</span>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MapPin size={22} color="var(--accent-purple)" />
          </div>
        </div>
        <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#fff' }}>{ruasUnicas} <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-muted)' }}>ruas</span></div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Ruas ativas com contagem de sacas
        </p>
      </div>

      {/* Total de Registros / Sacas por Código */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>TOTAL DE REGISTROS</span>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Tag size={22} color="var(--accent-emerald)" />
          </div>
        </div>
        <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>{sacas.length} <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-muted)' }}>lotes</span></div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Identificadores de sacas registrados
        </p>
      </div>

    </div>
  );
}
