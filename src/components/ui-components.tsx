'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { StatusBadge, AuthenticityBadge, SupplyChainTimeline } from './trace-components';

export function Navbar() {
  const [connected, setConnected] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="font-semibold text-white">TraceFlow</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/scan" className="hover:text-white transition-colors">Scan QR</Link>
            <Link href="/verify" className="hover:text-white transition-colors">Verify</Link>
          </div>
        </div>
        <button
          onClick={() => setConnected(!connected)}
          className={cn(
            'px-4 py-2 rounded-lg text-sm font-medium transition-all',
            connected
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-brand-600 text-white hover:bg-brand-500'
          )}
        >
          {connected ? '0x1a2B...eF12' : 'Connect Wallet'}
        </button>
      </div>
    </nav>
  );
}

export function ProductCard({ product }: { product: typeof MOCK_PRODUCTS[0] }) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="group bg-surface-100/50 rounded-2xl border border-gray-800/50 p-5 hover:border-brand-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-medium text-white group-hover:text-brand-300 transition-colors">{product.name}</h3>
            <p className="text-xs text-gray-500 mt-0.5">{product.brand} · {product.category}</p>
          </div>
          <StatusBadge status={product.status} />
        </div>

        <p className="text-xs text-gray-400 line-clamp-2 mb-3">{product.description}</p>

        <div className="flex items-center justify-between">
          <AuthenticityBadge score={product.authenticityScore} size="sm" />
          <div className="flex items-center gap-2">
            {product.nftTokenId && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                NFT #{product.nftTokenId}
              </span>
            )}
            <span className="text-xs text-gray-500 font-mono">{product.id.slice(0, 12)}...</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
