import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Monoprix Admin',
  description: 'Administration dashboard for Monoprix Algeria',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {/* Redux Provider will be wrapped here by client component later */}
        {children}
      </body>
    </html>
  );
}
