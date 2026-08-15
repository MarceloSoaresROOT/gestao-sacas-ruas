import { NextResponse } from 'next/server';
import { getSacas, addSaca, resetAllData24h } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = await getSacas();
    return NextResponse.json({ success: true, ...data });
  } catch (error) {
    console.error('Erro na rota GET /api/sacas:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar dados das sacas' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    if (!body.rua || !body.identificadorSaca || !body.anotadoPor) {
      return NextResponse.json(
        { success: false, error: 'Rua, Identificador da Saca e Nome do Responsável são obrigatórios' },
        { status: 400 }
      );
    }

    const newSaca = await addSaca(body);
    return NextResponse.json({ success: true, data: newSaca }, { status: 201 });
  } catch (error) {
    console.error('Erro na rota POST /api/sacas:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao cadastrar saca' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const result = await resetAllData24h();
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    console.error('Erro no reset de dados:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao resetar dados das 24h' },
      { status: 500 }
    );
  }
}
