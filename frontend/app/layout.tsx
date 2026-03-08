import './globals.css';
import { TopNav } from '@/components/layout/TopNav';
import { ToastContainer } from '@/components/layout/ToastContainer';
import { AIServiceProvider } from '@/components/providers/AIServiceProvider';

export const metadata = {
  title: 'Focus Forward',
  description: 'AI-powered adaptive learning platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <AIServiceProvider>
          <div className="flex flex-col h-screen">
            <TopNav />
            {children}
            <ToastContainer />
          </div>
        </AIServiceProvider>
      </body>
    </html>
  );
}
