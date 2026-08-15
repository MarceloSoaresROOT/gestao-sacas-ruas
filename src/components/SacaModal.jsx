'use client';
import React, { useState, useEffect } from 'react';
import { X, Save, PlusCircle, Edit3, MapPin, Tag, User, Hash } from 'lucide-react';

export default function SacaModal({ isOpen, onClose, onSave, editingSaca, defaultRua }) {
  const [rua, setRua] = useState('');
  const [identificadorSaca, setIdentificadorSaca] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [anotadoPor, setAnotadoPor] = useState('');

  useEffect(() => {
    if (editingSaca) {
      setRua(editingSaca.rua || '');
      setIdentificadorSaca(editingSaca.identificadorSaca || '');
      setQuantidade(editingSaca.quantidade || 1);
      setAnotadoPor(editingSaca.anotadoPor || '');
    } else {
      setRua(defaultRua || '');
      setIdentificadorSaca('');
      setQuantidade(1);
      setAnotadoPor('');
    }
  }, [editingSaca, defaultRua, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rua.trim()) {
      alert('Por favor, informe a Rua (ex: Rua A).');
      return;
    }
    if (!identificadorSaca.trim()) {
      alert('Por favor, informe o identificador da saca (ex: Saca A1).');
      return;
    }
    if (!anotadoPor.trim()) {
      alert('Por favor, informe o seu nome (quem está fazendo a anotação).');
      return;
    }

    onSave({
      id: editingSaca ? editingSaca.id : null,
      rua: rua.trim(),
      identificadorSaca: identificadorSaca.trim(),
      quantidade: parseInt(quantidade, 10) || 0,
      anotadoPor: anotadoPor.trim()
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel" style={{ width: '100%', maxWidth: '480px', padding: '28px', position: 'relative' }}>
        
        {/* Close Button */}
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
            {editingSaca ? <Edit3 size={22} color="#fff" /> : <PlusCircle size={22} color="#fff" />}
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', color: '#fff', margin: 0 }}>
              {editingSaca ? 'Editar Anotação' : 'Anotar Sacas por Rua'}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Preencha a rua, a saca e o seu nome.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Rua */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
              <MapPin size={14} style={{ display: 'inline', marginRight: '4px' }} /> Nome da Rua *
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="Ex: Rua A, Rua B, Rua das Palmeiras..."
              value={rua}
              onChange={(e) => setRua(e.target.value)}
              required
            />
          </div>

          {/* Identificador Saca */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
              <Tag size={14} style={{ display: 'inline', marginRight: '4px' }} /> Identificador / Código da Saca *
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="Ex: Saca A1, Saca A2, Saca B1..."
              value={identificadorSaca}
              onChange={(e) => setIdentificadorSaca(e.target.value)}
              required
            />
          </div>

          {/* Quantidade */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
              <Hash size={14} style={{ display: 'inline', marginRight: '4px' }} /> Quantidade de Sacas *
            </label>
            <input
              type="number"
              min="1"
              className="input-field"
              placeholder="Ex: 50"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              required
            />
          </div>

          {/* Nome do Anotador (Obrigatório) */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 600 }}>
              <User size={14} style={{ display: 'inline', marginRight: '4px' }} /> Seu Nome (Quem está anotando) *
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="Ex: Carlos Silva, Maria Oliveira..."
              value={anotadoPor}
              onChange={(e) => setAnotadoPor(e.target.value)}
              required
            />
          </div>

          {/* Submit Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={18} /> {editingSaca ? 'Salvar Alteração' : 'Registrar Saca'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
