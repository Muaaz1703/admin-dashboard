import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Package, 
  ShoppingCart, 
  MessageCircle, 
  Calendar, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Waves
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'messages', label: 'Messages', icon: MessageCircle, badge: 3 },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ activePage, setActivePage, isCollapsed, setIsCollapsed }: SidebarProps) {
  return (
    <aside 
      className={cn(
        "relative flex flex-col h-full bg-primary text-white transition-all duration-300 ease-in-out z-40",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Toggle Button */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-10 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-primary hover:bg-slate-50 transition-colors shadow-sm z-50"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-8 overflow-hidden">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
          <Waves className="text-white" size={24} />
        </div>
        {!isCollapsed && (
          <span className="text-xl font-bold whitespace-nowrap">Wave Admin</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group text-left",
              activePage === item.id 
                ? "bg-white/20 text-white" 
                : "text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            <item.icon size={22} className={cn("shrink-0", activePage === item.id ? "text-white" : "text-white/60 group-hover:text-white")} />
            {!isCollapsed && (
              <div className="flex-1 flex items-center justify-between overflow-hidden">
                <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                {item.badge && (
                  <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
            )}
          </button>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <div className={cn("flex items-center gap-3", isCollapsed ? "justify-center" : "px-2")}>
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <Users size={20} className="text-white" />
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">Alex Morgan</p>
              <p className="text-xs text-white/60 truncate">Administrator</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
