import { Bell, Menu, Search, Settings, Sun, Moon } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
}

export default function Header({ className }: HeaderProps) {
  const { currentGrotto, unreadWarningCount, theme, setTheme, toggleSidebar } = useAppStore();

  return (
    <header
      className={cn(
        'h-16 bg-white border-b border-grotto-100',
        'flex items-center justify-between px-4 sm:px-6',
        'sticky top-0 z-40',
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-grotto-50 transition-colors"
        >
          <Menu className="w-5 h-5 text-grotto-700" />
        </button>

        <div className="hidden sm:flex items-center gap-3">
          {currentGrotto && (
            <div>
              <h1 className="text-lg font-serif font-semibold text-grotto-800">
                {currentGrotto.name}
              </h1>
              <p className="text-xs text-stone-500">{currentGrotto.location}</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden md:flex items-center relative">
          <Search className="absolute left-3 w-4 h-4 text-stone-400" />
          <input
            type="text"
            placeholder="搜索..."
            className="w-48 lg:w-64 pl-10 pr-4 py-2 text-sm bg-grotto-50 border border-grotto-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-grotto-300 focus:border-transparent transition-all"
          />
        </div>

        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="p-2 rounded-lg hover:bg-grotto-50 transition-colors"
          title={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-grotto-600" />
          ) : (
            <Sun className="w-5 h-5 text-grotto-600" />
          )}
        </button>

        <button
          className="p-2 rounded-lg hover:bg-grotto-50 transition-colors relative"
          title="通知"
        >
          <Bell className="w-5 h-5 text-grotto-600" />
          {unreadWarningCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 bg-red-500 text-white text-[10px] font-medium rounded-full">
              {unreadWarningCount > 99 ? '99+' : unreadWarningCount}
            </span>
          )}
        </button>

        <button
          className="p-2 rounded-lg hover:bg-grotto-50 transition-colors"
          title="设置"
        >
          <Settings className="w-5 h-5 text-grotto-600" />
        </button>
      </div>
    </header>
  );
}
