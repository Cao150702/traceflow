import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TraceFlow — Decentralized Product Traceability',
  description: 'Digital passports for physical goods. Blockchain-verified provenance for every product.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-surface text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
