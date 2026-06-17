import { useState, useRef, useEffect } from 'react';
import { Bell, Menu, Search, Settings, Sun, Moon, CheckCircle, Clock, AlertTriangle, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { warningLevelText, warningTypeText, warningStatusText } from '@/mock';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  className?: string;
}

export default function Header({ className }: HeaderProps) {
  const { currentGrotto, unreadWarningCount, warnings, theme, setTheme, toggleSidebar, markWarningAsRead, updateWarningStatus, currentUser } = useAppStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [handleNote, setHandleNote] = useState('');
  const [handlingId, setHandlingId] = useState<string | null>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
        setHandlingId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const recentWarnings = warnings.slice(0, 8);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'danger': return 'text-red-600 bg-red-50 border-red-200';
      case 'warning': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'danger': return <AlertTriangle className="w-3.5 h-3.5" />;
      case 'warning': return <AlertTriangle className="w-3.5 h-3.5" />;
      default: return <Clock className="w-3.5 h-3.5" />;
    }
  };

  const handleQuickResolve = (id: string) => {
    if (handlingId === id && handleNote.trim()) {
      updateWarningStatus(id, 'resolved', handleNote);
      setHandlingId(null);
      setHandleNote('');
    } else {
      setHandlingId(id);
      setHandleNote('');
    }
  };

  const handleQuickRead = (id: string) => {
    markWarningAsRead(id);
  };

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

        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg hover:bg-grotto-50 transition-colors relative"
            title="通知"
          >
            <Bell className="w-5 h-5 text-grotto-600" />
            {unreadWarningCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 bg-red-500 text-white text-[10px] font-medium rounded-full animate-pulse-slow">
                {unreadWarningCount > 99 ? '99+' : unreadWarningCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-xl shadow-2xl border border-grotto-100 z-50 animate-slide-up overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-grotto-50 border-b border-grotto-100">
                <h4 className="font-semibold text-grotto-800 font-serif">预警通知</h4>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-500">{unreadWarningCount} 条未读</span>
                  <button
                    onClick={() => navigate('/warnings')}
                    className="text-xs text-grotto-600 hover:text-grotto-800 font-medium"
                  >
                    查看全部
                  </button>
                </div>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {recentWarnings.length === 0 ? (
                  <div className="py-8 text-center text-stone-400">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-400" />
                    <p className="text-sm">暂无预警通知</p>
                  </div>
                ) : (
                  recentWarnings.map((warning) => (
                    <div
                      key={warning.id}
                      className={cn(
                        'px-4 py-3 border-b border-grotto-50 hover:bg-grotto-50/50 transition-colors',
                        warning.status === 'pending' && 'bg-red-50/30',
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn('flex-shrink-0 mt-0.5 p-1 rounded border', getLevelColor(warning.level))}>
                          {getLevelIcon(warning.level)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-xs font-medium text-stone-400">
                              {warningTypeText[warning.type]}
                            </span>
                            <span className={cn(
                              'text-xs px-1.5 py-0.5 rounded',
                              warning.status === 'pending' ? 'bg-red-100 text-red-700' :
                              warning.status === 'processing' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-green-100 text-green-700'
                            )}>
                              {warningStatusText[warning.status]}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-grotto-800 truncate">{warning.title}</p>
                          <p className="text-xs text-stone-500 mt-0.5 truncate">{warning.message}</p>
                          {warning.grottoName && (
                            <p className="text-xs text-stone-400 mt-0.5">{warning.grottoName}</p>
                          )}

                          {handlingId === warning.id && (
                            <div className="mt-2">
                              <textarea
                                value={handleNote}
                                onChange={(e) => setHandleNote(e.target.value)}
                                placeholder="输入处理备注..."
                                className="w-full text-xs p-2 border border-grotto-200 rounded-lg resize-none h-16 focus:outline-none focus:ring-1 focus:ring-grotto-400"
                                autoFocus
                              />
                              <div className="flex gap-2 mt-1.5">
                                <button
                                  onClick={() => handleQuickResolve(warning.id)}
                                  disabled={!handleNote.trim()}
                                  className="px-3 py-1 text-xs bg-grotto-600 text-white rounded-lg hover:bg-grotto-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                  确认解决
                                </button>
                                <button
                                  onClick={() => { setHandlingId(null); setHandleNote(''); }}
                                  className="px-3 py-1 text-xs bg-stone-100 text-stone-600 rounded-lg hover:bg-stone-200 transition-colors"
                                >
                                  取消
                                </button>
                              </div>
                            </div>
                          )}

                          {warning.status !== 'resolved' && handlingId !== warning.id && (
                            <div className="flex gap-2 mt-2">
                              {warning.status === 'pending' && (
                                <button
                                  onClick={() => handleQuickRead(warning.id)}
                                  className="px-2.5 py-1 text-xs bg-stone-100 text-stone-600 rounded-lg hover:bg-stone-200 transition-colors"
                                >
                                  标记已读
                                </button>
                              )}
                              <button
                                onClick={() => handleQuickResolve(warning.id)}
                                className="px-2.5 py-1 text-xs bg-grotto-600 text-white rounded-lg hover:bg-grotto-700 transition-colors"
                              >
                                处理
                              </button>
                            </div>
                          )}

                          {warning.status === 'resolved' && warning.handler && (
                            <p className="text-xs text-green-600 mt-1">
                              已由 {warning.handler} 处理
                            </p>
                          )}
                        </div>
                        <span className="text-[10px] text-stone-400 flex-shrink-0">
                          {new Date(warning.createTime).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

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
