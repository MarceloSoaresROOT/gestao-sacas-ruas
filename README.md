# 📦 SacaControl - Gestão & Anotação de Sacas por Rua e Número

Sistema web moderno e responsivo para anotação em tempo real de sacas por rua e número residencial. Projetado para ser hospedado no **Vercel**, com armazenamento em nuvem e **reset automático de 24 horas** (Vercel Cron) que descarte os dados diariamente para liberar espaço para o próximo dia.

---

## 🚀 Funcionalidades

1. **CRUD Completo de Sacas por Rua & Número**:
   - Cadastro de Nome da Rua, Número da Casa/Residência, Quantidade de Sacas, Categoria (Café, Grãos, Adubo, Entulho, etc.), Responsável pela anotação, Status (Pendente, Em Trânsito, Recolhido) e Observações.
   - Edição rápida e exclusão com 1 clique.

2. **Reset Automático de 24 Horas (Vercel Cron)**:
   - Configurado via `vercel.json` para disparar a cada 24 horas (`0 0 * * *` - meia-noite).
   - Limpa automaticamente os registros do dia anterior, liberando espaço no banco para o próximo dia.
   - Temporizador regressivo em tempo real visível para os operadores na página.
   - Botão de reset manual instantâneo para administradores.

3. **Modo Operador de Campo (Mobile)**:
   - Interface otimizada com botões grandes de `+` e `-` para uso em smartphones e tablets na rua, sem perder tempo.

4. **Sincronização em Tempo Real (Nouvem)**:
   - Todos os responsáveis por ruas diferentes enxergam a contagem de todas as ruas ao mesmo tempo.

5. **Relatórios e Exportação (CSV e PDF)**:
   - Exportação em 1 clique de planilha `.csv` com o balanço diário total de sacas por número e rua.

---

## 🛠️ Como Hospedar Gratuitamente na Vercel (Em 2 minutos)

1. **Suba este projeto para o seu GitHub**:
   - Crie um repositório no GitHub (ex: `gestao-sacas-ruas`).
   - Faça push dos arquivos desta pasta.

2. **Importe na Vercel**:
   - Acesse [vercel.com](https://vercel.com) e faça login.
   - Clique em **"Add New" -> "Project"** e selecione o seu repositório no GitHub.
   - O Vercel detectará o **Next.js** automaticamente. Clique em **"Deploy"**.

3. **Cron Job de 24h na Vercel**:
   - O arquivo `vercel.json` incluído no projeto ativa automaticamente o Cron Job de 24 horas na Vercel no endpoint `/api/cron/reset`.

---

## 💻 Como Rodar Localmente

```bash
# 1. Instalar as dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev

# 3. Acesse no navegador
http://localhost:3000
```

---

## 📊 Estrutura de Arquivos

```
gestao-sacas-ruas/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── sacas/route.js          # API REST (GET, POST, DELETE reset)
│   │   │   ├── sacas/[id]/route.js     # API REST (PUT, DELETE por ID)
│   │   │   └── cron/reset/route.js     # Vercel Cron API Reset 24h
│   │   ├── globals.css                 # Sistema de Design Glassmorphic Vanilla CSS
│   │   ├── layout.jsx
│   │   └── page.jsx                    # Controlador principal do Dashboard
│   ├── components/
│   │   ├── Header.jsx                  # Barra superior com seletor de modo
│   │   ├── DashboardStats.jsx          # Cards de estatísticas e totais do dia
│   │   ├── ResetTimerCard.jsx          # Cronômetro regressivo 24h e alerta
│   │   ├── StreetGrid.jsx              # Exibição agrupadada por rua e número
│   │   ├── FieldOperatorView.jsx       # Modo mobile com toque rápido (+ / -)
│   │   ├── SacaModal.jsx               # Modal de criação/edição CRUD
│   │   └── ExportModal.jsx             # Exportação CSV / PDF
│   └── lib/
│       └── storage.js                  # Lógica de persistência e verificação de 24h
├── vercel.json                         # Configuração Vercel Cron 24h
└── package.json
```
