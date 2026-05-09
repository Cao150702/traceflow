export type PurchaseProofType = 'invoice' | 'order-screenshot' | 'receipt';

export interface PurchaseProof {
  type: PurchaseProofType;
  issuer?: string;
  documentId?: string;
  proofHash: string;
  aiConfidence: number;
}

export type RegistrationMode = 'purchase-proof-bound';

export interface TracedProduct {
  id: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  coverImage: string;
  manufacturer: string;
  manufacturedAt: string;
  qrCodeUrl: string;
  nftTokenId: string | null;
  registrationMode: RegistrationMode;
  purchaseProof: PurchaseProof;
  status: 'registered' | 'in-transit' | 'delivered' | 'verified';
  authenticityScore: number;
  createdAt: string;
}

export interface TransferRecord {
  id: string;
  productId: string;
  from: string;
  to: string;
  fromRole: 'manufacturer' | 'distributor' | 'retailer' | 'consumer';
  toRole: 'manufacturer' | 'distributor' | 'retailer' | 'consumer';
  location: string;
  timestamp: string;
  txHash: string | null;
  notes: string;
}

export interface VerificationResult {
  isAuthentic: boolean;
  confidence: number;
  riskFactors: string[];
  timeline: TransferRecord[];
  product: TracedProduct;
  aiAnalysis: AIProvenanceAnalysis;
}

export interface AIProvenanceAnalysis {
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  riskScore: number;
  anomalies: {
    type: string;
    description: string;
    severity: 'low' | 'medium' | 'high';
  }[];
  summary: string;
  recommendations: string[];
}

export interface RegisterProductInput {
  name: string;
  category: string;
  brand: string;
  description: string;
  manufacturer: string;
  purchaseProof: PurchaseProof;
}

export interface TransferProductInput {
  productId: string;
  to: string;
  toRole: 'distributor' | 'retailer' | 'consumer';
  location: string;
  notes: string;
}

export type SupplyChainRole = 'manufacturer' | 'distributor' | 'retailer' | 'consumer';
