import { latin } from '@/app/ui/font';
import './ui/global.css';


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${latin.className} antialiased`}>{children}</body>
      {/* <body>{children}</body> */}
    </html>
  );
}
