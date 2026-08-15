'use client';
import React, { useState } from 'react';
import { Search, MapPin, Tag, User, Edit3, Trash2, Plus, Clock, Lock } from 'lucide-react';

export default function StreetGrid({ 
  sacas, 
  currentUser,
  onEdit, 
  onDelete, 
  onQuickUpdateQuantity, 
  onOpenModal,
  onOpenAuthModal 
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSacas = sacas.filter(s => {
    const term = searchTerm.toLowerCase();
    return s.rua.toLowerCase().includes(term) ||
           s.identificadorSaca.toLowerCase().includes(term) ||
           s.anotadoPor.toLowerCase().includes(term);
  });

  const sacasPorRua = filteredSacas.reduce((acc, saca) => {
    const ruaKey = saca.rua.trim();
    if (!acc[ruaKey]) {
      acc[ruaKey] = [];
    }
    acc[ruaKey].push(saca);
    return acc;
  }, {});

  const formatHora = (isoDateStr) => {
    if (!isoDateStr) return '';
    try {
      return new Date(isoDateStr).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  };

  const handleRestrictedAction = (actionCallback) => {
    if (!currentUser) {
      alert('Para editar ou apagar sacas, você precisa estar registrado em uma conta.');
      onOpenAuthModal();
      return;
    }
    actionCallback();
  };

  return (
    <div style={{ marginBottom: '32px' }}>
      
      {/* Search Bar */}
      <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ position: 'relative', flex: '1 1 300px' }}>
          <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="input-field"
            style={{ paddingLeft: '42px' }}
            placeholder="Buscar por rua (ex: Rua A), saca (ex: Saca A1) ou anotador..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Anyone can add sacas */}
        <button onClick={() => onOpenModal(null)} className="btn btn-primary">
          <Plus size={18} /> Anotar Nova Saca
        </button>
      </div>

      {/* Empty State */}
      {Object.keys(sacasPorRua).length === 0 && (
        <div className="glass-panel" style={{ padding: '48px', textAlign: 'center' }}>
          <MapPin size={48} color="var(--text-dim)" style={{ marginBottom: '12px' }} />
          <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>Nenhuma saca registrada hoje</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
            {searchTerm ? 'Tente mudar os termos da busca.' : 'Qualquer pessoa pode cadastrar a primeira saca da rua.'}
          </p>
          <button onClick={() => onOpenModal(null)} className="btn btn-primary">
            <Plus size={18} /> Cadastrar Registro
          </button>
        </div>
      )}

      {/* Street Groups */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {Object.entries(sacasPorRua).map(([nomeRua, listaSacas]) => {
          const totalRua = listaSacas.reduce((acc, curr) => acc + curr.quantidade, 0);

          return (
            <div key={nomeRua} className="glass-panel" style={{ overflow: 'hidden' }}>
              
              {/* Street Header */}
              <div style={{ 
                padding: '16px 24px', 
                background: 'rgba(15, 23, 42, 0.9)', 
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ 
                    width: '38px', 
                    height: '38px', 
                    borderRadius: '10px', 
                    background: 'var(--gradient-main)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    <MapPin size={22} color="#fff" />
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1.25rem', color: '#fff', margin: 0 }}>{nomeRua}</h2>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {listaSacas.length} saca(s) ou lote(s) registrados nesta rua
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>TOTAL NA RUA</span>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#818cf8' }}>
                      {totalRua} <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-muted)' }}>sacas</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => onOpenModal({ rua: nomeRua })} 
                    className="btn btn-secondary btn-sm"
                    title="Adicionar outra saca nesta rua"
                  >
                    <Plus size={16} /> Adicionar Saca
                  </button>
                </div>
              </div>

              {/* Table */}
              <div style={{ overflowX: 'auto' }}>
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Identificador / Código</th>
                      <th>Qtd. Sacas</th>
                      <th>Anotado por (Responsável)</th>
                      <th>Hora da Anotação</th>
                      <th style={{ textAlign: 'right' }}>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {listaSacas.map(item => (
                      <tr key={item.id}>
                        
                        {/* Saca Identifier */}
                        <td style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Tag size={18} color="var(--accent-cyan)" /> {item.identificadorSaca}
                          </span>
                        </td>

                        {/* Quantity */}
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <button
                              onClick={() => handleRestrictedAction(() => onQuickUpdateQuantity(item.id, Math.max(0, item.quantidade - 1)))}
                              className="counter-btn counter-btn-minus"
                              title="Subtrair 1 saca (requer conta)"
                            >
                              -
                            </button>

                            <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', minWidth: '36px', textAlign: 'center' }}>
                              {item.quantidade}
                            </span>

                            <button
                              onClick={() => handleRestrictedAction(() => onQuickUpdateQuantity(item.id, item.quantidade + 1))}
                              className="counter-btn counter-btn-plus"
                              title="Adicionar 1 saca (requer conta)"
                            >
                              +
                            </button>
                          </div>
                        </td>

                        {/* Anotado Por */}
                        <td>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: '#e5e7eb', fontWeight: 500 }}>
                            <User size={16} color="var(--accent-amber)" /> {item.anotadoPor}
                          </span>
                        </td>

                        {/* Time */}
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <Clock size={14} /> {formatHora(item.updatedAt || item.createdAt)}
                          </span>
                        </td>

                        {/* Actions (Restricted to logged-in accounts) */}
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', gap: '8px' }}>
                            <button
                              onClick={() => handleRestrictedAction(() => onEdit(item))}
                              className="btn btn-secondary btn-sm"
                              style={{ padding: '6px 12px' }}
                              title={currentUser ? "Editar este registro" : "Login necessário para editar"}
                            >
                              {currentUser ? <Edit3 size={14} /> : <Lock size={14} color="var(--accent-amber)" />} Editar
                            </button>
                            <button
                              onClick={() => handleRestrictedAction(() => onDelete(item.id))}
                              className="btn btn-danger btn-sm"
                              style={{ padding: '6px 12px' }}
                              title={currentUser ? "Excluir este registro" : "Login necessário para apagar"}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
