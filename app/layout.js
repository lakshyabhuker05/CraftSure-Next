import './globals.css';
import { AuthProvider } from '@/components/ui/AuthProvider';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';

export const metadata = {
  title: 'CraftSure AI – AI-Based Handicraft Authenticity Assistant for ODOP',
  description:
    'Analyze Indian handicraft images for visual similarity, explore One District One Product (ODOP) heritage crafts, and inspect Geographical Indication (GI) reference records.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-ivory-50 font-sans text-navy-900">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
