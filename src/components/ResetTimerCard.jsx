'use client';
import React, { useState, useEffect } from 'react';
import { Timer, Trash2, Sparkles, Shield } from 'lucide-react';

export default function ResetTimerCard({ nextResetInSeconds, dayDate, onManualReset, currentUser }) {
  const [timeLeft, setTimeLeft] = useState(nextResetInSeconds || 86400);

  useEffect(() => {
    setTimeLeft(nextResetInSeconds || 86400);
  }, [nextResetInSeconds]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          return 86400;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const format2Digits = (num) => String(num).padStart(2, '0');

  return (
    <div className="glass-panel" style={{ 
      padding: '20px 24px', 
      marginBottom: '24px', 
      background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.85) 0%, rgba(30, 27, 75, 0.6) 100%)',
      border: '1px solid rgba(99, 102, 241, 0.3)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Left side info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="animate-pulse-glow" style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            background: 'rgba(99, 102, 241, 0.2)',
            border: '1px solid rgba(99, 102, 241, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Timer size={28} color="var(--accent-primary)" />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#fff', margin: 0 }}>
                Ciclo de 24 Horas Ativo ({dayDate})
              </h3>
              <span className="badge badge-recolhido" style={{ fontSize: '0.75rem' }}>
                <Sparkles size={12} /> Auto-Limpeza Vercel Cron
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px', maxWidth: '600px' }}>
              Após 24h, os dados do dia são limpos automaticamente para liberar espaço no banco.
            </p>
          </div>
        </div>

        {/* Right side countdown timer & action */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              REINÍCIO EM (24h)
            </span>
            <div style={{ 
              fontFamily: 'Outfit, monospace', 
              fontSize: '1.8rem', 
              fontWeight: 800, 
              color: '#a5b4fc',
              letterSpacing: '1px'
            }}>
              {format2Digits(hours)}:{format2Digits(minutes)}:{format2Digits(seconds)}
            </div>
          </div>

          {/* Reset button - Restricted to Admin */}
          <button 
            onClick={onManualReset} 
            className="btn btn-secondary btn-sm"
            style={{ borderColor: 'rgba(244, 63, 94, 0.4)', color: '#fca5a5' }}
            title={currentUser?.role === 'admin' ? "Zerar todos os dados do dia agora" : "Requer conta de Administrador"}
          >
            <Trash2 size={16} color="var(--accent-rose)" /> 
            Zerar Contador {currentUser?.role !== 'admin' && <Shield size={12} color="var(--accent-amber)" />}
          </button>

        </div>

      </div>
    </div>
  );
}
