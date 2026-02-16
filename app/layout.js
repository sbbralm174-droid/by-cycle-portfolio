// app/layout.js
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Ride Through the Mind',
  description: 'An immersive 3D bicycle journey through creative philosophy',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white overflow-hidden`}>
        {children}
      </body>
    </html>
  );
}