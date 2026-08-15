'use client';
import React from 'react';
import { X, Download, Printer, FileSpreadsheet, CheckCircle2 } from 'lucide-react';

export default function ExportModal({ isOpen, onClose, sacas, dayDate }) {
  if (!isOpen) return null;

  const totalSacas = sacas.reduce((acc, curr) => acc + curr.quantidade, 0);

  const exportCSV = () => {
    const headers = ['ID', 'Rua', 'Numero', 'Quantidade_Sacas', 'Categoria', 'Responsavel', 'Status', 'Observacoes', 'Data_Hora'];
    const rows = sacas.map(s => [
      s.id,
      `"${s.rua.replace(/"/g, '""')}"`,
      `"${s.numero.replace(/"/g, '""')}"`,
      s.quantidade,
      `"${s.categoria.replace(/"/g, '""')}"`,
      `"${s.responsavel.replace(/"/g, '""')}"`,
      `"${s.status.replace(/"/g, '""')}"`,
      `"${(s.observacao || '').replace(/"/g, '""')}"`,
      s.updatedAt || s.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + 
      [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `relatorio_sacas_${dayDate.replace(/\//g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel" style={{ width: '100%', maxWidth: '600px', padding: '28px', position: 'relative' }}>
        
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'var(--gradient-emerald)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Download size={24} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', color: '#fff', margin: 0 }}>Exportar Relatório do Dia ({dayDate})</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Baixe os dados contabilizados de hoje para controle financeiro e logístico.
            </p>
          </div>
        </div>

        {/* Resumo da exportação */}
        <div style={{ 
          background: 'rgba(15, 23, 42, 0.8)', 
          padding: '16px', 
          borderRadius: '12px', 
          marginBottom: '24px',
          border: '1px solid rgba(255, 255, 255, 0.08)' 
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Data do Registro:</span>
            <strong style={{ color: '#fff' }}>{dayDate}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total de Ruas Contabilizadas:</span>
            <strong style={{ color: '#fff' }}>{new Set(sacas.map(s => s.rua)).size} ruas</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Volume Total de Sacas:</span>
            <strong style={{ color: 'var(--accent-emerald)', fontSize: '1.1rem' }}>{totalSacas} sacas</strong>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <button onClick={exportCSV} className="btn btn-primary" style={{ background: 'var(--gradient-emerald)' }}>
            <FileSpreadsheet size={20} /> Baixar Planilha CSV
          </button>
          <button onClick={handlePrint} className="btn btn-secondary">
            <Printer size={20} /> Imprimir / Salvar PDF
          </button>
        </div>

      </div>
    </div>
  );
}
