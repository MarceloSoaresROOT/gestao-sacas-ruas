import { NextResponse } from 'next/server';
import { resetAllData24h } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 });
    }

    const result = await resetAllData24h();
    console.log('[CRON VERCEL 24H] Reset diário disparado com sucesso pelo Vercel Cron.');

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      message: 'Vercel Cron executado: Todos os dados de sacas foram limpos para o novo dia de 24h.'
    });
  } catch (error) {
    console.error('Erro ao executar Vercel Cron reset:', error);
    return NextResponse.json(
      { success: false, error: 'Falha no reset do Cron' },
      { status: 500 }
    );
  }
}
