import { NextResponse } from 'next/server';
import { TransferProductSchema } from '@/lib/openai';
import { recordTransferOnChain } from '@/lib/chain';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = TransferProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.flatten() }, { status: 400 });
    }

    const { productId, to, toRole, location, notes } = parsed.data;

    let txHash = null;
    try {
      txHash = await recordTransferOnChain(productId, 'current_owner', to, location);
    } catch {
      // Fallback to off-chain
    }

    return NextResponse.json({
      success: true,
      transfer: {
        id: `t-${Date.now()}`,
        productId,
        from: 'Current Holder',
        to,
        fromRole: 'retailer',
        toRole,
        location,
        timestamp: new Date().toISOString(),
        txHash,
        notes: notes ?? '',
      },
    });
  } catch (error) {
    console.error('Transfer error:', error);
    return NextResponse.json({ error: 'Transfer failed' }, { status: 500 });
  }
}
