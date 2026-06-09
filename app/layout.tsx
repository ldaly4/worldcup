import './globals.css';

export const metadata = {
  title: 'Sweepstake Mundial',
  description: 'World Cup Sweepstake HQ for 2026',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
