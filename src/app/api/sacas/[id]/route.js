import { NextResponse } from 'next/server';
import { updateSaca, deleteSaca } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();

    const updated = await updateSaca(id, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Saca não encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Erro no PUT /api/sacas/[id]:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao atualizar saca' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const deleted = await deleteSaca(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Saca não encontrada para exclusão' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: 'Saca removida com sucesso' });
  } catch (error) {
    console.error('Erro no DELETE /api/sacas/[id]:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao excluir saca' },
      { status: 500 }
    );
  }
}
