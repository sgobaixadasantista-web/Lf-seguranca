import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'LF | Gestão Operacional',description:'Plataforma LF'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}