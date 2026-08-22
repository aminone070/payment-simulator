'use client';

import { useSidebar } from '@/contexts/sidebar-context';
import { Footer } from '@/components/ui/footer-section';
import { cn } from '@/lib/utils';

export function MainContent({ children }: { children: React.ReactNode }) {
  const { isCollapsed } = useSidebar();

  return (
    <>
      <main
        className={cn(
          'app-main-content mt-16 min-h-screen transition-all duration-300 bg-background p-6',
          isCollapsed ? 'ml-20' : 'ml-64'
        )}
      >
        {children}
      </main>
      <div
        className={cn(
          'app-footer-shell',
          isCollapsed ? 'app-footer-shell-collapsed' : 'app-footer-shell-expanded'
        )}
      >
        <Footer />
      </div>
    </>
  );
}
