'use client';
import React, { useState } from 'react';
import { Search, MapPin, Hash, User, Edit3, Trash2, Plus, Minus, Tag, Filter, CheckCircle2, Clock } from 'lucide-react';

export default function StreetGrid({ sacas, onEdit, onDelete, onQuickUpdateQuantity, onOpenModal }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');

  // Filtrar sacas
  const filteredSacas = sacas.filter(s => {
    const term = searchTerm.toLowerCase();
    const matchTerm = s.rua.toLowerCase().includes(term) ||
                      s.numero.toLowerCase().includes(term) ||
                      s.responsavel.toLowerCase().includes(term) ||
                      s.categoria.toLowerCase().includes(term);

    const matchStatus = statusFilter === 'todos' || 
      (statusFilter === 'recolhido' && s.status === 'Recolhido / Armazenado') ||
      (statusFilter === 'pendente' && s.status === 'Pendente') ||
      (statusFilter === 'transito' && s.status === 'Em Trânsito');

    return matchTerm && matchStatus;
  });

  // Agrupar por rua
  const sacasPorRua = filteredSacas.reduce((acc, saca) => {
    const ruaKey = saca.rua.trim();
    if (!acc[ruaKey]) {
      acc[ruaKey] = [];
    }
    acc[ruaKey].push(saca);
    return acc;
  }, {});

  const getStatusBadge = (status) => {
    if (status === 'Recolhido / Armazenado') {
      return <span className="badge badge-recolhido"><CheckCircle2 size={12} /> Recolhido</span>;
    } else if (status === 'Em Trânsito') {
      return <span className="badge badge-transito"><Clock size={12} /> Em Trânsito</span>;
    }
    return <span className="badge badge-pendente"><Clock size={12} /> Pendente</span>;
  };

  return (
    <div style={{ marginBottom: '32px' }}>
      
      {/* Search & Filter Toolbar */}
      <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Search input */}
        <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: '400px' }}>
          <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="input-field"
            style={{ paddingLeft: '42px' }}
            placeholder="Buscar por rua, número, responsável ou tipo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Status Filters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Filter size={14} /> Status:
          </span>
          <button
            onClick={() => setStatusFilter('todos')}
            className={`btn btn-sm ${statusFilter === 'todos' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Todos ({sacas.length})
          </button>
          <button
            onClick={() => setStatusFilter('pendente')}
            className={`btn btn-sm ${statusFilter === 'pendente' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Pendentes
          </button>
          <button
            onClick={() => setStatusFilter('transito')}
            className={`btn btn-sm ${statusFilter === 'transito' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Em Trânsito
          </button>
          <button
            onClick={() => setStatusFilter('recolhido')}
            className={`btn btn-sm ${statusFilter === 'recolhido' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Recolhidos
          </button>
        </div>

      </div>

      {/* Empty State */}
      {Object.keys(sacasPorRua).length === 0 && (
        <div className="glass-panel" style={{ padding: '48px', textAlign: 'center' }}>
          <MapPin size={48} color="var(--text-dim)" style={{ marginBottom: '12px' }} />
          <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>Nenhum registro de saca encontrado</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
            {searchTerm ? 'Tente mudar os termos da busca ou filtros.' : 'Cadastre a primeira rua e número de sacas para hoje.'}
          </p>
          <button onClick={() => onOpenModal(null)} className="btn btn-primary">
            <Plus size={18} /> Cadastrar Nova Saca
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
                    width: '36px', 
                    height: '36px', 
                    borderRadius: '10px', 
                    background: 'var(--gradient-main)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    <MapPin size={20} color="#fff" />
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1.2rem', color: '#fff', margin: 0 }}>{nomeRua}</h2>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {listaSacas.length} ponto(s) anotado(s) nesta rua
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
                    title="Adicionar novo número nesta rua"
                  >
                    <Plus size={16} /> Anotar Número
                  </button>
                </div>
              </div>

              {/* House Numbers Table / Grid */}
              <div style={{ overflowX: 'auto' }}>
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Nº Residência</th>
                      <th>Qtd. Sacas</th>
                      <th>Tipo / Categoria</th>
                      <th>Status</th>
                      <th>Responsável pela Anotação</th>
                      <th>Observações</th>
                      <th style={{ textAlign: 'right' }}>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {listaSacas.map(item => (
                      <tr key={item.id}>
                        
                        {/* Número */}
                        <td style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Hash size={16} color="var(--accent-purple)" /> Nº {item.numero}
                          </span>
                        </td>

                        {/* Qtd Sacas com Quick Buttons */}
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <button
                              onClick={() => onQuickUpdateQuantity(item.id, Math.max(0, item.quantidade - 1))}
                              className="counter-btn counter-btn-minus"
                              title="Subtrair 1 saca"
                            >
                              -
                            </button>

                            <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', minWidth: '32px', textAlign: 'center' }}>
                              {item.quantidade}
                            </span>

                            <button
                              onClick={() => onQuickUpdateQuantity(item.id, item.quantidade + 1)}
                              className="counter-btn counter-btn-plus"
                              title="Adicionar 1 saca"
                            >
                              +
                            </button>
                          </div>
                        </td>

                        {/* Categoria */}
                        <td>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            <Tag size={14} color="var(--accent-cyan)" /> {item.categoria}
                          </span>
                        </td>

                        {/* Status */}
                        <td>
                          {getStatusBadge(item.status)}
                        </td>

                        {/* Responsável */}
                        <td>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#e5e7eb' }}>
                            <User size={14} color="var(--accent-amber)" /> {item.responsavel}
                          </span>
                        </td>

                        {/* Observação */}
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.observacao || '—'}
                        </td>

                        {/* Actions */}
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', gap: '8px' }}>
                            <button
                              onClick={() => onEdit(item)}
                              className="btn btn-secondary btn-sm"
                              style={{ padding: '6px 10px' }}
                              title="Editar este registro"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              onClick={() => onDelete(item.id)}
                              className="btn btn-danger btn-sm"
                              style={{ padding: '6px 10px' }}
                              title="Excluir este registro"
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
