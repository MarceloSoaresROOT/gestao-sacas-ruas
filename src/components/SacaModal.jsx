'use client';
import React, { useState, useEffect } from 'react';
import { X, Save, PlusCircle, Edit3, MapPin, Hash, User, Tag, FileText, CheckCircle2 } from 'lucide-react';

export default function SacaModal({ isOpen, onClose, onSave, editingSaca, defaultRua }) {
  const [rua, setRua] = useState('');
  const [numero, setNumero] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [categoria, setCategoria] = useState('Café / Grãos');
  const [responsavel, setResponsavel] = useState('');
  const [status, setStatus] = useState('Pendente');
  const [observacao, setObservacao] = useState('');

  useEffect(() => {
    if (editingSaca) {
      setRua(editingSaca.rua || '');
      setNumero(editingSaca.numero || '');
      setQuantidade(editingSaca.quantidade || 1);
      setCategoria(editingSaca.categoria || 'Café / Grãos');
      setResponsavel(editingSaca.responsavel || '');
      setStatus(editingSaca.status || 'Pendente');
      setObservacao(editingSaca.observacao || '');
    } else {
      setRua(defaultRua || '');
      setNumero('');
      setQuantidade(1);
      setCategoria('Café / Grãos');
      setResponsavel('');
      setStatus('Pendente');
      setObservacao('');
    }
  }, [editingSaca, defaultRua, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rua.trim() || !numero.trim()) {
      alert('Por favor, informe a Rua e o Número da residência.');
      return;
    }

    onSave({
      id: editingSaca ? editingSaca.id : null,
      rua: rua.trim(),
      numero: numero.trim(),
      quantidade: parseInt(quantidade, 10) || 0,
      categoria,
      responsavel: responsavel.trim() || 'Operador de Rua',
      status,
      observacao: observacao.trim()
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel" style={{ width: '100%', maxWidth: '540px', padding: '28px', position: 'relative' }}>
        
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
              {editingSaca ? 'Editar Anotação de Saca' : 'Nova Anotação de Sacas por Rua'}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Cadastre com precisão para atualizar o painel geral em tempo real.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Grid Rua e Número */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                <MapPin size={14} inline /> Nome da Rua *
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Ex: Rua das Palmeiras"
                value={rua}
                onChange={(e) => setRua(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                <Hash size={14} inline /> Nº Casa *
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Ex: 142"
                value={numero}
                onChange={(e) => setNumero(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Grid Quantidade e Categoria */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                Qtd. de Sacas *
              </label>
              <input
                type="number"
                min="0"
                className="input-field"
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                <Tag size={14} inline /> Categoria / Conteúdo
              </label>
              <select
                className="select-field"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
              >
                <option value="Café / Grãos">Café / Grãos</option>
                <option value="Adubo / Fertilizante">Adubo / Fertilizante</option>
                <option value="Entulho / Reciclável">Entulho / Reciclável</option>
                <option value="Horta / Frutas">Horta / Frutas</option>
                <option value="Outros">Outros</option>
              </select>
            </div>
          </div>

          {/* Grid Responsável e Status */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                <User size={14} inline /> Responsável pela Rua
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Ex: Carlos Silva"
                value={responsavel}
                onChange={(e) => setResponsavel(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                <CheckCircle2 size={14} inline /> Status Atual
              </label>
              <select
                className="select-field"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Pendente">Pendente (Na rua)</option>
                <option value="Em Trânsito">Em Trânsito (Caminhão)</option>
                <option value="Recolhido / Armazenado">Recolhido / Armazenado</option>
              </select>
            </div>
          </div>

          {/* Observações */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
              <FileText size={14} inline /> Observações / Detalhes do Local
            </label>
            <textarea
              className="textarea-field"
              rows="3"
              placeholder="Ex: Sacas guardadas sob lona amarela perto do portão principal..."
              value={observacao}
              onChange={(e) => setObservacao(e.target.value)}
            />
          </div>

          {/* Submit Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={18} /> {editingSaca ? 'Salvar Alterações' : 'Confirmar Anotação'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
