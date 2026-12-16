import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'MYM Agentic Office', description: 'Espacio de trabajo de MYM' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="es"><body>{children}</body></html>; }
