import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOutIcon } from 'lucide-react';
interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}
export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const { user, logout } = useAuth();
  const studentNavItems = [
  {
    id: 'enrollment',
    label: 'Enrollment',
    icon: '📝'
  },
  {
    id: 'requirements',
    label: 'Requirements',
    icon: '📁'
  },
  {
    id: 'status',
    label: 'Application Status',
    icon: '📊'
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: '📞'
  }];

  const adminNavItems = [
  {
    id: 'adminDashboard',
    label: 'Classroom Overview',
    icon: '🏫'
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: '📞'
  }];

  const navItems = user?.role === 'admin' ? adminNavItems : studentNavItems;
  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-white shadow-lg flex flex-col z-50">
      {/* Logo Area */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <span className="text-4xl">☀️</span>
          <div>
            <h1 className="font-extrabold text-gray-800 text-lg leading-tight">
              St. Joseph
            </h1>
            <p className="text-xs text-gray-500 font-medium">Daycare Center</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="mb-4 px-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            {user?.role === 'admin' ? 'Admin Portal' : 'Student Portal'}
          </span>
        </div>
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-200 ${isActive ? 'bg-[#BAE6FD] text-gray-800 shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}>

                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              </li>);

          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${user?.role === 'admin' ? 'bg-[#FBCFE8]' : 'bg-[#BBF7D0]'}`}>

            <span className="text-lg">
              {user?.role === 'admin' ? '👩‍🏫' : '👤'}
            </span>
          </div>
          <div className="overflow-hidden">
            <p className="font-bold text-gray-800 text-sm truncate">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-red-500 hover:bg-red-50 font-semibold text-sm transition-colors">

          <LogOutIcon className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>);

}