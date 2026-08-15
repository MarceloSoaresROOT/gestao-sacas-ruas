import fs from 'fs';
import path from 'path';

const DB_FILE = process.env.NODE_ENV === 'production' 
  ? '/tmp/sacas_data.json' 
  : path.join(process.cwd(), 'sacas_data.json');

// Dados iniciais simplificados demonstrativos (ex: Rua A, Saca A1 = 50 sacas; Rua A, Saca A2 = 30 sacas)
const INITIAL_DEMO_DATA = {
  lastResetTimestamp: Date.now(),
  dayDate: new Date().toLocaleDateString('pt-BR'),
  sacas: [
    {
      id: 'saca-101',
      rua: 'Rua A',
      identificadorSaca: 'Saca A1',
      quantidade: 50,
      anotadoPor: 'Carlos Silva',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: 'saca-102',
      rua: 'Rua A',
      identificadorSaca: 'Saca A2',
      quantidade: 30,
      anotadoPor: 'Carlos Silva',
      createdAt: new Date(Date.now() - 3600000 * 1).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 1).toISOString(),
    },
    {
      id: 'saca-103',
      rua: 'Rua B',
      identificadorSaca: 'Saca B1',
      quantidade: 45,
      anotadoPor: 'Maria Oliveira',
      createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    },
    {
      id: 'saca-104',
      rua: 'Rua B',
      identificadorSaca: 'Saca B2',
      quantidade: 20,
      anotadoPor: 'João Pedro',
      createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    }
  ]
};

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

function check24HourReset(store) {
  const now = Date.now();
  const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
  const timeElapsed = now - (store.lastResetTimestamp || 0);

  const todayStr = new Date().toLocaleDateString('pt-BR');
  
  if (timeElapsed >= TWENTY_FOUR_HOURS || store.dayDate !== todayStr) {
    store.sacas = [];
    store.lastResetTimestamp = now;
    store.dayDate = todayStr;
    saveStore(store);
    console.log(`[AUTORESET 24H] Dados de sacas limpos automaticamente para o dia: ${todayStr}`);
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
    rua: (sacaData.rua || 'Rua A').trim(),
    identificadorSaca: (sacaData.identificadorSaca || 'Saca A1').trim(),
    quantidade: parseInt(sacaData.quantidade, 10) || 0,
    anotadoPor: (sacaData.anotadoPor || 'Operador').trim(),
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
    identificadorSaca: updates.identificadorSaca !== undefined ? updates.identificadorSaca.trim() : store.sacas[index].identificadorSaca,
    quantidade: updates.quantidade !== undefined ? parseInt(updates.quantidade, 10) || 0 : store.sacas[index].quantidade,
    anotadoPor: updates.anotadoPor !== undefined ? updates.anotadoPor.trim() : store.sacas[index].anotadoPor,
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
    message: 'Dados zerados para o novo dia.',
    lastResetTimestamp: store.lastResetTimestamp
  };
}
