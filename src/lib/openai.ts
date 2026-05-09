import OpenAI from 'openai';
import { z } from 'zod';

let _openai: OpenAI | null = null;

export function getOpenAI(): OpenAI {
  if (!_openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error('OPENAI_API_KEY is not configured');
    _openai = new OpenAI({ apiKey });
  }
  return _openai;
}

export const RegisterProductSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  category: z.string().min(1, 'Category is required'),
  brand: z.string().min(1, 'Brand is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  manufacturer: z.string().min(1, 'Manufacturer is required'),
  purchaseProof: z.object({
    type: z.enum(['invoice', 'order-screenshot', 'receipt']),
    issuer: z.string().optional(),
    documentId: z.string().optional(),
    proofHash: z.string().min(1, 'Purchase proof hash is required'),
    aiConfidence: z.number().min(0).max(1),
  }),
});

export const TransferProductSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  to: z.string().min(1, 'Recipient is required'),
  toRole: z.enum(['distributor', 'retailer', 'consumer']),
  location: z.string().min(1, 'Location is required'),
  notes: z.string().optional(),
});

export const VerifyProductSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  qrData: z.string().optional(),
});
