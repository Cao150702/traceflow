import { NextResponse } from 'next/server';
import { RegisterProductSchema } from '@/lib/openai';
import { generateProductId, generateNFTTokenId } from '@/lib/utils';
import { registerOnChain } from '@/lib/chain';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = RegisterProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.flatten() }, { status: 400 });
    }

    const { name, category, brand, description, manufacturer } = parsed.data;
    const productId = generateProductId();

    // Attempt on-chain registration
    let chainResult = null;
    try {
      chainResult = await registerOnChain(productId, manufacturer, description);
    } {
      // Fallback to off-chain only
    }

    return NextResponse.json({
      success: true,
      product: {
        id: productId,
        name,
        category,
        brand,
        description,
        manufacturer,
        manufacturedAt: new Date().toISOString(),
        nftTokenId: chainResult?.tokenId ?? null,
        status: 'registered',
        authenticityScore: 1.0,
        createdAt: new Date().toISOString(),
        qrCodeUrl: `/api/qrcode?data=${encodeURIComponent(productId)}`,
        chainResult: chainResult ? {
          txHash: chainResult.txHash,
          explorerUrl: `https://polygonscan.com/tx/${chainResult.txHash}`,
        } : null,
      },
    });
  } catch (error) {
    console.error('Product registration error:', error);
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}
