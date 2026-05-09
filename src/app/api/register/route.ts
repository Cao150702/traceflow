import { NextResponse } from 'next/server';
import { RegisterProductSchema } from '@/lib/openai';
import { generateProductId } from '@/lib/utils';
import { registerOnChain } from '@/lib/chain';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = RegisterProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.flatten() }, { status: 400 });
    }

    const { name, category, brand, description, manufacturer, purchaseProof } = parsed.data;
    if (purchaseProof.aiConfidence < 0.65) {
      return NextResponse.json(
        { error: 'Purchase proof confidence is below the MVP registration threshold' },
        { status: 422 }
      );
    }

    const productId = generateProductId();

    // Attempt on-chain registration
    let chainResult = null;
    try {
      chainResult = await registerOnChain(
        productId,
        manufacturer,
        JSON.stringify({ description, proofHash: purchaseProof.proofHash })
      );
    } catch {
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
        registrationMode: 'purchase-proof-bound',
        purchaseProof,
        status: 'registered',
        authenticityScore: purchaseProof.aiConfidence,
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
