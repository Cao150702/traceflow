import type { TracedProduct, TransferRecord, AIProvenanceAnalysis } from '@/types';

// Mock data for demo

export const MOCK_PRODUCTS: TracedProduct[] = [
  {
    id: 'TF-M3X7K2-QW9ERT',
    name: 'Single Origin Ethiopian Yirgacheffe',
    category: 'Coffee',
    brand: 'BeanVault',
    description: 'Premium single-origin coffee beans from the Yirgacheffe region of Ethiopia. Hand-picked, sun-dried, medium roast.',
    coverImage: '',
    manufacturer: 'Yirgacheffe Coffee Cooperative',
    manufacturedAt: '2025-08-15T00:00:00Z',
    qrCodeUrl: '',
    nftTokenId: '472891',
    status: 'verified',
    authenticityScore: 0.96,
    createdAt: '2025-08-16T00:00:00Z',
  },
  {
    id: 'TF-N4J8L3-RT8YUI',
    name: 'Campus Creative 2025 Limited T-Shirt',
    category: 'Merchandise',
    brand: 'UniOrigins',
    description: 'Limited edition campus creative merchandise. Designed by students, manufactured locally.',
    coverImage: '',
    manufacturer: 'Shanghai Creative Studio',
    manufacturedAt: '2025-09-01T00:00:00Z',
    qrCodeUrl: '',
    nftTokenId: '472892',
    status: 'delivered',
    authenticityScore: 0.91,
    createdAt: '2025-09-02T00:00:00Z',
  },
  {
    id: 'TF-P5K9M4-YU7OPL',
    name: 'HackRF One SDR Device',
    category: 'Electronics',
    brand: 'Great Scott Gadgets',
    description: 'Software Defined Radio peripheral capable of reception or transmission of radio signals from 1 MHz to 6 GHz.',
    coverImage: '',
    manufacturer: 'Great Scott Gadgets',
    manufacturedAt: '2025-06-20T00:00:00Z',
    qrCodeUrl: '',
    nftTokenId: null,
    status: 'in-transit',
    authenticityScore: 0.85,
    createdAt: '2025-06-25T00:00:00Z',
  },
  {
    id: 'TF-Q6L0N5-IP6KJH',
    name: 'Nendoroid #1845 Custom Figure',
    category: 'Collectibles',
    brand: 'Good Smile Company',
    description: 'Limited edition collectible figure with unique paint job. Includes authenticity certificate.',
    coverImage: '',
    manufacturer: 'Good Smile Company (Japan)',
    manufacturedAt: '2025-07-10T00:00:00Z',
    qrCodeUrl: '',
    nftTokenId: '472893',
    status: 'verified',
    authenticityScore: 0.98,
    createdAt: '2025-07-15T00:00:00Z',
  },
];

export const MOCK_TRANSFERS: Record<string, TransferRecord[]> = {
  'TF-M3X7K2-QW9ERT': [
    {
      id: 't1',
      productId: 'TF-M3X7K2-QW9ERT',
      from: 'Yirgacheffe Cooperative',
      to: 'Addis Ababa Export Hub',
      fromRole: 'manufacturer',
      toRole: 'distributor',
      location: 'Addis Ababa, Ethiopia',
      timestamp: '2025-08-16T10:00:00Z',
      txHash: '0xa1b2c3...d4e5f6',
      notes: 'Export quality check passed. 50kg lot.',
    },
    {
      id: 't2',
      productId: 'TF-M3X7K2-QW9ERT',
      from: 'Addis Ababa Export Hub',
      to: 'Shanghai Port Warehouse',
      fromRole: 'distributor',
      toRole: 'distributor',
      location: 'Shanghai, China',
      timestamp: '2025-08-28T14:00:00Z',
      txHash: '0xb2c3d4...e5f6a7',
      notes: 'International shipping complete. Customs cleared.',
    },
    {
      id: 't3',
      productId: 'TF-M3X7K2-QW9ERT',
      from: 'Shanghai Port Warehouse',
      to: 'BeanVault Roastery',
      fromRole: 'distributor',
      toRole: 'retailer',
      location: 'Shanghai, China',
      timestamp: '2025-09-02T09:00:00Z',
      txHash: '0xc3d4e5...f6a7b8',
      notes: 'Roasting complete. Quality verified.',
    },
    {
      id: 't4',
      productId: 'TF-M3X7K2-QW9ERT',
      from: 'BeanVault Roastery',
      to: 'Customer #2847',
      fromRole: 'retailer',
      toRole: 'consumer',
      location: 'Shanghai, China',
      timestamp: '2025-09-05T16:30:00Z',
      txHash: '0xd4e5f6...a7b8c9',
      notes: 'Delivered to customer. Verified via QR scan.',
    },
  ],
  'TF-P5K9M4-YU7OPL': [
    {
      id: 't5',
      productId: 'TF-P5K9M4-YU7OPL',
      from: 'Great Scott Gadgets',
      to: 'Mouser Electronics',
      fromRole: 'manufacturer',
      toRole: 'distributor',
      location: 'Austin, TX, USA',
      timestamp: '2025-06-25T11:00:00Z',
      txHash: null,
      notes: 'Bulk shipment to distributor.',
    },
    {
      id: 't6',
      productId: 'TF-P5K9M4-YU7OPL',
      from: 'Mouser Electronics',
      to: 'Shenzhen Tech Import',
      fromRole: 'distributor',
      toRole: 'retailer',
      location: 'Shenzhen, China',
      timestamp: '2025-07-15T08:00:00Z',
      txHash: null,
      notes: 'International transfer. Pending final delivery.',
    },
  ],
};

export const MOCK_AI_ANALYSIS: Record<string, AIProvenanceAnalysis> = {
  'TF-M3X7K2-QW9ERT': {
    riskLevel: 'low',
    riskScore: 8,
    anomalies: [],
    summary: 'Clean supply chain. All transfers verified on-chain. Geographic route matches expected coffee import path from Ethiopia to China.',
    recommendations: ['No action needed', 'Consider adding temperature monitoring during shipping'],
  },
  'TF-P5K9M4-YU7OPL': {
    riskLevel: 'medium',
    riskScore: 35,
    anomalies: [
      { type: 'consistency', description: 'No on-chain proof for recent transfers', severity: 'medium' },
      { type: 'role', description: 'Product currently with retailer — expected delivery to consumer', severity: 'low' },
    ],
    summary: 'Product in transit with 2 verified transfers. Recent transfers lack blockchain confirmation. Recommend verification upon delivery.',
    recommendations: ['Verify serial number upon receipt', 'Request on-chain transfer from retailer', 'Check manufacturer documentation'],
  },
};

// Rule-based risk scoring for quick pre-screen
export function ruleBasedRiskCheck(product: TracedProduct, transfers: TransferRecord[]): AIProvenanceAnalysis {
  const anomalies: AIProvenanceAnalysis['anomalies'] = [];
  let riskScore = 0;

  // Check: no transfers
  if (transfers.length === 0) {
    anomalies.push({ type: 'consistency', description: 'No transfer records found', severity: 'high' });
    riskScore += 40;
  }

  // Check: no NFT
  if (!product.nftTokenId) {
    anomalies.push({ type: 'consistency', description: 'No NFT passport issued', severity: 'medium' });
    riskScore += 15;
  }

  // Check: missing on-chain proof
  const onchainCount = transfers.filter(t => t.txHash).length;
  if (onchainCount < transfers.length) {
    anomalies.push({
      type: 'consistency',
      description: `${transfers.length - onchainCount} transfer(s) lack blockchain verification`,
      severity: 'medium',
    });
    riskScore += 20;
  }

  // Check: role sequence anomalies
  const expectedSequence = ['manufacturer', 'distributor', 'retailer', 'consumer'];
  const actualRoles = transfers.map(t => t.fromRole);
  if (actualRoles[0] !== 'manufacturer') {
    anomalies.push({ type: 'role', description: 'Chain does not start from manufacturer', severity: 'high' });
    riskScore += 25;
  }

  // Check: timeline anomalies (same-day transfers across countries)
  for (let i = 1; i < transfers.length; i++) {
    const timeDiff = new Date(transfers[i].timestamp).getTime() - new Date(transfers[i - 1].timestamp).getTime();
    const daysDiff = timeDiff / (1000 * 60 * 60 * 24);
    if (daysDiff < 1 && transfers[i].location !== transfers[i - 1].location) {
      anomalies.push({ type: 'time', description: `Suspiciously fast transfer (#${i}): ${daysDiff.toFixed(1)} days`, severity: 'high' });
      riskScore += 30;
    }
  }

  riskScore = Math.min(100, riskScore);

  const riskLevel: AIProvenanceAnalysis['riskLevel'] =
    riskScore <= 15 ? 'low' :
    riskScore <= 40 ? 'medium' :
    riskScore <= 70 ? 'high' : 'critical';

  return {
    riskLevel,
    riskScore,
    anomalies,
    summary: riskScore <= 15
      ? 'Supply chain appears legitimate. All major checkpoints verified.'
      : `Detected ${anomalies.length} anomaly(ies) requiring attention.`,
    recommendations: riskScore <= 15
      ? ['No action needed']
      : ['Verify physical product against digital records', 'Contact manufacturer for confirmation'],
  };
}
