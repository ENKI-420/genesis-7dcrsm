import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Genesis 7D-CRSM | Attractor Platform',
  description: 'Field dynamics, not marketing. Organic creator adoption through gravitational pull.',
  keywords: ['creator platform', 'digital twin', 'attractor field', '7D-CRSM', 'organic growth'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
