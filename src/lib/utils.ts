import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateProductId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 8);
  return `TF-${timestamp}-${random}`.toUpperCase();
}

export function generateNFTTokenId(): string {
  return Math.floor(Math.random() * 1000000).toString();
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function getRiskColor(level: string): string {
  switch (level) {
    case 'low': return 'text-emerald-400';
    case 'medium': return 'text-yellow-400';
    case 'high': return 'text-orange-400';
    case 'critical': return 'text-red-400';
    default: return 'text-gray-400';
  }
}

export function getRiskBg(level: string): string {
  switch (level) {
    case 'low': return 'bg-emerald-400';
    case 'medium': return 'bg-yellow-400';
    case 'high': return 'bg-orange-400';
    case 'critical': return 'bg-red-400';
    default: return 'bg-gray-400';
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'registered': return 'bg-blue-400/10 text-blue-400 border-blue-400/20';
    case 'in-transit': return 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20';
    case 'delivered': return 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20';
    case 'verified': return 'bg-brand-400/10 text-brand-400 border-brand-400/20';
    default: return 'bg-gray-400/10 text-gray-400 border-gray-400/20';
  }
}

export function getRoleColor(role: string): string {
  switch (role) {
    case 'manufacturer': return 'bg-purple-400/10 text-purple-400 border-purple-400/20';
    case 'distributor': return 'bg-blue-400/10 text-blue-400 border-blue-400/20';
    case 'retailer': return 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20';
    case 'consumer': return 'bg-orange-400/10 text-orange-400 border-orange-400/20';
    default: return 'bg-gray-400/10 text-gray-400 border-gray-400/20';
  }
}
