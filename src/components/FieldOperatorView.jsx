'use client';
import React, { useState } from 'react';
import { Smartphone, Plus, MapPin, Hash, CheckCircle2, Clock, User, PlusCircle } from 'lucide-react';

export default function FieldOperatorView({ sacas, onQuickUpdateQuantity, onOpenModal }) {
  const [selectedRua, setSelectedRua] = useState('todas');

  const ruasUnicas = Array.from(new Set(sacas.map(s => s.rua.trim())));

  const sacasExibidas = selectedRua === 'todas'
    ? sacas
    : sacas.filter(s => s.rua.trim() === selectedRua);

  return (
    <div style={{ marginBottom: '32px' }}>
      
      {/* Header Banner for Field Mode */}
      <div className="glass-panel" style={{ 
        padding: '16px 20px', 
        marginBottom: '20px', 
        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(99, 102, 241, 0.2) 100%)',
        border: '1px solid rgba(6, 182, 212, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Smartphone size={28} color="var(--accent-cyan)" />
          <div>
            <h2 style={{ fontSize: '1.1rem', color: '#fff', margin: 0 }}>Modo Operador de Campo (Mobile)</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Toque rápido nos botões + e - para contar sacas casa por casa direto pelo celular.
            </p>
          </div>
        </div>

        <button onClick={() => onOpenModal(null)} className="btn btn-primary btn-sm">
          <PlusCircle size={18} /> Novo Ponto de Rua
        </button>
      </div>

      {/* Street Filter Pills */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '20px' }}>
        <button
          onClick={() => setSelectedRua('todas')}
          className={`btn btn-sm ${selectedRua === 'todas' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ whiteSpace: 'nowrap' }}
        >
          Todas as Ruas ({sacas.length})
        </button>
        {ruasUnicas.map(rua => (
          <button
            key={rua}
            onClick={() => setSelectedRua(rua)}
            className={`btn btn-sm ${selectedRua === rua ? 'btn-primary' : 'btn-secondary'}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            <MapPin size={14} /> {rua}
          </button>
        ))}
      </div>

      {/* Grid of House Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {sacasExibidas.map(item => (
          <div key={item.id} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={14} color="var(--accent-primary)" /> {item.rua}
                </span>
                <span className={`badge ${item.status === 'Recolhido / Armazenado' ? 'badge-recolhido' : 'badge-pendente'}`}>
                  {item.status === 'Recolhido / Armazenado' ? 'Recolhido' : 'Pendente'}
                </span>
              </div>

              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>
                Nº {item.numero}
              </div>

              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                Responsável: <strong style={{ color: '#e5e7eb' }}>{item.responsavel}</strong>
              </div>
            </div>

            {/* Huge Touch Counter */}
            <div style={{ 
              background: 'rgba(15, 23, 42, 0.9)', 
              borderRadius: '16px', 
              padding: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <button
                onClick={() => onQuickUpdateQuantity(item.id, Math.max(0, item.quantidade - 1))}
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: 'rgba(244, 63, 94, 0.2)',
                  color: 'var(--accent-rose)',
                  border: '1px solid rgba(244, 63, 94, 0.4)',
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                -
              </button>

              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>SACAS</span>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
                  {item.quantidade}
                </div>
              </div>

              <button
                onClick={() => onQuickUpdateQuantity(item.id, item.quantidade + 1)}
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: 'rgba(16, 185, 129, 0.2)',
                  color: 'var(--accent-emerald)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                +
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
