import fs from 'fs';
import path from 'path';

// Arquivo de persistência local para ambiente de servidor/Vercel (fallback de arquivo temporário /tmp)
const DB_FILE = process.env.NODE_ENV === 'production' 
  ? '/tmp/sacas_data.json' 
  : path.join(process.cwd(), 'sacas_data.json');

// Estrutura inicial de dados com contagens realistas para demonstração imediata
const INITIAL_DEMO_DATA = {
  lastResetTimestamp: Date.now(),
  dayDate: new Date().toLocaleDateString('pt-BR'),
  sacas: [
    {
      id: 'saca-101',
      rua: 'Rua das Palmeiras',
      numero: '142',
      quantidade: 15,
      categoria: 'Café / Grãos',
      responsavel: 'Carlos Silva',
      status: 'Pendente',
      observacao: 'Aguardando transporte da manhã. Sacas bem lacradas.',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: 'saca-102',
      rua: 'Rua das Palmeiras',
      numero: '188',
      quantidade: 28,
      categoria: 'Café / Grãos',
      responsavel: 'Carlos Silva',
      status: 'Recolhido / Armazenado',
      observacao: 'Recolhidas e conferidas no galpão principal.',
      createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 1).toISOString(),
    },
    {
      id: 'saca-103',
      rua: 'Avenida Principal',
      numero: '50',
      quantidade: 40,
      categoria: 'Adubo / Fertilizante',
      responsavel: 'Maria Santos',
      status: 'Em Trânsito',
      observacao: 'Caminhão em rota de recolhimento.',
      createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    },
    {
      id: 'saca-104',
      rua: 'Rua Ipê Amarelo',
      numero: '75',
      quantidade: 10,
      categoria: 'Entulho / Reciclável',
      responsavel: 'João Pedro',
      status: 'Pendente',
      observacao: 'Proximidades do portão lateral.',
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
    {
      id: 'saca-105',
      rua: 'Avenida Principal',
      numero: '120',
      quantidade: 22,
      categoria: 'Café / Grãos',
      responsavel: 'Maria Santos',
      status: 'Recolhido / Armazenado',
      observacao: 'Verificado sem perdas.',
      createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    }
  ]
};

// Armazenamento global em memória
let globalStore = null;

function loadStore() {
  try {
    if (globalStore) {
      check24HourReset(globalStore);
      return globalStore;
    }
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      globalStore = JSON.parse(raw);
      check24HourReset(globalStore);
      return globalStore;
    }
  } catch (err) {
    console.error('Erro ao ler DB_FILE:', err);
  }
  
  globalStore = JSON.parse(JSON.stringify(INITIAL_DEMO_DATA));
  saveStore(globalStore);
  return globalStore;
}

function saveStore(data) {
  try {
    globalStore = data;
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Erro ao salvar DB_FILE:', err);
  }
}

// Verifica e aplica o reset de 24 horas caso tenha passado de 24h ou virado o dia
function check24HourReset(store) {
  const now = Date.now();
  const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
  const timeElapsed = now - (store.lastResetTimestamp || 0);

  const todayStr = new Date().toLocaleDateString('pt-BR');
  
  // Se passaram 24 horas OU se mudou a data do dia
  if (timeElapsed >= TWENTY_FOUR_HOURS || store.dayDate !== todayStr) {
    store.sacas = [];
    store.lastResetTimestamp = now;
    store.dayDate = todayStr;
    saveStore(store);
    console.log(`[AUTORESET 24H] Dados de sacas limpos automaticamente para o novo dia: ${todayStr}`);
  }
}

export async function getSacas() {
  const store = loadStore();
  return {
    sacas: store.sacas,
    lastResetTimestamp: store.lastResetTimestamp,
    dayDate: store.dayDate,
    nextResetInSeconds: Math.max(0, Math.floor((store.lastResetTimestamp + 24 * 60 * 60 * 1000 - Date.now()) / 1000))
  };
}

export async function addSaca(sacaData) {
  const store = loadStore();
  const newSaca = {
    id: `saca-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    rua: (sacaData.rua || '').trim(),
    numero: (sacaData.numero || '').trim(),
    quantidade: parseInt(sacaData.quantidade, 10) || 0,
    categoria: sacaData.categoria || 'Café / Grãos',
    responsavel: (sacaData.responsavel || 'Operador Anônimo').trim(),
    status: sacaData.status || 'Pendente',
    observacao: (sacaData.observacao || '').trim(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  store.sacas.unshift(newSaca);
  saveStore(store);
  return newSaca;
}

export async function updateSaca(id, updates) {
  const store = loadStore();
  const index = store.sacas.findIndex(s => s.id === id);
  if (index === -1) return null;

  store.sacas[index] = {
    ...store.sacas[index],
    rua: updates.rua !== undefined ? updates.rua.trim() : store.sacas[index].rua,
    numero: updates.numero !== undefined ? updates.numero.trim() : store.sacas[index].numero,
    quantidade: updates.quantidade !== undefined ? parseInt(updates.quantidade, 10) || 0 : store.sacas[index].quantidade,
    categoria: updates.categoria || store.sacas[index].categoria,
    responsavel: updates.responsavel !== undefined ? updates.responsavel.trim() : store.sacas[index].responsavel,
    status: updates.status || store.sacas[index].status,
    observacao: updates.observacao !== undefined ? updates.observacao.trim() : store.sacas[index].observacao,
    updatedAt: new Date().toISOString(),
  };

  saveStore(store);
  return store.sacas[index];
}

export async function deleteSaca(id) {
  const store = loadStore();
  const initialLen = store.sacas.length;
  store.sacas = store.sacas.filter(s => s.id !== id);
  if (store.sacas.length !== initialLen) {
    saveStore(store);
    return true;
  }
  return false;
}

export async function resetAllData24h() {
  const store = loadStore();
  store.sacas = [];
  store.lastResetTimestamp = Date.now();
  store.dayDate = new Date().toLocaleDateString('pt-BR');
  saveStore(store);
  return {
    success: true,
    message: 'Todos os dados de sacas do dia foram zerados para as próximas 24 horas.',
    lastResetTimestamp: store.lastResetTimestamp
  };
}
