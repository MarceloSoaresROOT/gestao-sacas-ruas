import './globals.css';

export const metadata = {
  title: 'SacaControl - Gestão e Controle de Sacas por Rua',
  description: 'Sistema web para anotação em tempo real de sacas por rua e número de casa com reset diário automático de 24 horas na Vercel.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '24px 16px' }}>
          {children}
        </div>
      </body>
    </html>
  );
}
