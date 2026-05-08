import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const data = searchParams.get('data');
  const size = parseInt(searchParams.get('size') ?? '200', 10);

  if (!data) {
    return NextResponse.json({ error: 'data parameter is required' }, { status: 400 });
  }

  // In production, generate actual QR code image using qrcode library
  // This endpoint would return SVG/PNG QR code data
  return NextResponse.json({
    qr: `QR_CODE_FOR:${data}`,
    size,
    format: 'svg',
    data,
  });
}
