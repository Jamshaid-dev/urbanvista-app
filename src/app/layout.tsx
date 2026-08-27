import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';

export const metadata: Metadata = {
  title: 'UrbanVista Estates Portal | Pakistan Sovereign Real Estate & 3D Visualizer',
  description: 'Enterprise-grade Pakistani real estate portal featuring interactive Three.js 3D models, 20/80 milestone payment plans, 3-5-10 year ROI simulations, and Gemini AI advisory across Islamabad, Lahore, Karachi, and Multan.',
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-white text-slate-900 min-h-screen">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
