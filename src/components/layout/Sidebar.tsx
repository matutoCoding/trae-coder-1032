import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Landmark,
  Activity,
  Thermometer,
  Hammer,
  Users,
  Box,
  BookOpen,
  Bell,
  Archive,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';
import type { RouteItem, User } from '@/types';

interface SidebarProps {
  className?: string;
}

const menuItems: RouteItem[] = [
  { path: '/', name: '首页', icon: 'LayoutDashboard' },
  { path: '/grottoes', name: '窟龛档案', icon: 'Landmark' },
  { path: '/disease', name: '病害监测', icon: 'Activity' },
  { path: '/environment', name: '环境监测', icon: 'Thermometer' },
  { path: '/restoration', name: '修复管理', icon: 'Hammer' },
  { path: '/visitors', name: '游客调控', icon: 'Users' },
  { path: '/digital', name: '数字化', icon: 'Box' },
  { path: '/research', name: '科研档案', icon: 'BookOpen' },
  { path: '/warnings', name: '监测预警', icon: 'Bell' },
  { path: '/archive', name: '保护档案', icon: 'Archive' },
];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Landmark,
  Activity,
  Thermometer,
  Hammer,
  Users,
  Box,
  BookOpen,
  Bell,
  Archive,
};

const roleNames: Record<User['role'], string> = {
  admin: '管理员',
  expert: '专家',
  restorer: '修复师',
  researcher: '研究员',
  staff: '工作人员',
};

export default function Sidebar({ className }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { sidebarCollapsed, toggleSidebar, currentUser, unreadWarningCount } = useAppStore();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <aside
      className={cn(
        `flex flex-col h-full bg-white border-r border-grotto-100 transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`,
        className
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-grotto-100">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-grotto-600 flex items-center justify-center">
            <Landmark className="w-6 h-6 text-white" />
          </div>
          <span
            className={`font-serif text-lg font-bold text-grotto-800 whitespace-nowrap transition-all duration-300 ${
              sidebarCollapsed ? 'opacity-0 w-0' : 'opacity-100'
            }`}
          >
            石窟寺文物保护系统
          </span>
        </div>
      </div>

      <button
        onClick={toggleSidebar}
        className="absolute top-6 -right-3 w-6 h-6 rounded-full bg-grotto-600 text-white flex items-center justify-center hover:bg-grotto-700 transition-colors z-10 shadow-md"
      >
        {sidebarCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      <nav className="flex-1 py-4 overflow-y-auto scrollbar-thin">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const IconComponent = iconMap[item.icon];
            const active = isActive(item.path);
            const showBadge = item.path === '/warnings' && unreadWarningCount > 0;

            return (
              <li key={item.path}>
                <button
                  onClick={() => handleNavigation(item.path)}
                  className={`grotto-sidebar-item w-full text-left ${
                    active ? 'grotto-sidebar-item-active' : ''
                  }`}
                  title={sidebarCollapsed ? item.name : undefined}
                >
                  <div className="relative flex-shrink-0">
                    {IconComponent && (
                      <IconComponent className={`w-5 h-5 ${active ? 'text-white' : ''}`} />
                    )}
                    {showBadge && (
                      <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-4 h-4 bg-red-500 text-white text-[10px] font-medium rounded-full">
                        {unreadWarningCount > 99 ? '99+' : unreadWarningCount}
                      </span>
                    )}
                  </div>
                  <span
                    className={`whitespace-nowrap transition-all duration-300 ${
                      sidebarCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
                    }`}
                  >
                    {item.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-grotto-100 p-4">
        {currentUser && (
          <div className="flex items-center gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-10 h-10 rounded-full border-2 border-grotto-200 flex-shrink-0"
            />
            <div
              className={`flex-1 min-w-0 transition-all duration-300 ${
                sidebarCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
              }`}
            >
              <p className="font-medium text-grotto-800 truncate">{currentUser.name}</p>
              <p className="text-sm text-stone-500 truncate">
                {roleNames[currentUser.role]}
              </p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
