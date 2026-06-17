import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import Sidebar from './Sidebar';
import Header from './Header';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const sidebarCollapsed = useAppStore((state) => state.sidebarCollapsed);

  return (
    <div className="flex min-h-screen bg-grotto-50">
      <Sidebar className="hidden lg:block" />
      
      <div
        className={cn(
          'main-layout-content flex-1 flex flex-col min-w-0',
          'transition-all duration-300 ease-in-out',
        )}
        style={{
          marginLeft: 0,
        }}
      >
        <style>{`
          @media (min-width: 1024px) {
            .main-layout-content {
              margin-left: ${sidebarCollapsed ? '80px' : '260px'};
            }
          }
        `}</style>
        <Header />
        
        <main
          className={cn(
            'flex-1 overflow-y-auto',
            'bg-grotto-50',
            'relative',
          )}
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 80%, rgba(139, 69, 19, 0.03) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(184, 134, 11, 0.03) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(210, 180, 140, 0.02) 0%, transparent 30%)
            `,
          }}
        >
          <div
            className={cn(
              'mx-auto w-full px-4 py-6',
              'sm:px-6 lg:px-8',
              'max-w-7xl',
              'transition-all duration-300 ease-in-out',
            )}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
