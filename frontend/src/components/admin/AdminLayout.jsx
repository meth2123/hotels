import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderOpen, 
  MessageSquare, 
  Star, 
  Settings,
  LogOut,
  Menu,
  X,
  User,
  ArrowLeft
} from 'lucide-react';
import { Button } from '../ui/button';
import { useAuth } from '../../contexts/AuthContext';

const AdminLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navigation = [
    {
      name: 'Dashboard',
      href: '/admin',
      icon: LayoutDashboard,
      current: location.pathname === '/admin'
    },
    {
      name: 'Projets',
      href: '/admin/projects',
      icon: FolderOpen,
      current: location.pathname.startsWith('/admin/projects')
    },
    {
      name: 'Témoignages',
      href: '/admin/testimonials',
      icon: Star,
      current: location.pathname.startsWith('/admin/testimonials')
    },
    {
      name: 'Messages',
      href: '/admin/contacts',
      icon: MessageSquare,
      current: location.pathname.startsWith('/admin/contacts')
    },
    {
      name: 'Services',
      href: '/admin/services',
      icon: Settings,
      current: location.pathname.startsWith('/admin/services')
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${isSidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setIsSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex w-full max-w-xs flex-col bg-white shadow-xl">
          <div className="flex h-16 shrink-0 items-center justify-between px-6 bg-gradient-to-r from-amber-800 to-amber-900">
            <Link to="/admin" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-amber-800 font-bold">
                CM
              </div>
              <span className="text-white font-bold">Admin</span>
            </Link>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-white hover:text-amber-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col px-6 py-6">
            <ul className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul className="-mx-2 space-y-1">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        onClick={() => setIsSidebarOpen(false)}
                        className={`group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors duration-200 ${
                          item.current
                            ? 'bg-amber-100 text-amber-900'
                            : 'text-gray-700 hover:text-amber-900 hover:bg-amber-50'
                        }`}
                      >
                        <item.icon className="h-6 w-6 shrink-0" />
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white border-r border-amber-200 px-6 py-8">
          <Link to="/admin" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
              CM
            </div>
            <div>
              <div className="font-bold text-amber-900">CM Web Designer</div>
              <div className="text-sm text-amber-600">Administration</div>
            </div>
          </Link>
          
          <nav className="flex flex-1 flex-col">
            <ul className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul className="-mx-2 space-y-1">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        className={`group flex gap-x-3 rounded-md p-3 text-sm leading-6 font-semibold transition-colors duration-200 ${
                          item.current
                            ? 'bg-amber-100 text-amber-900'
                            : 'text-gray-700 hover:text-amber-900 hover:bg-amber-50'
                        }`}
                      >
                        <item.icon className="h-6 w-6 shrink-0" />
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </nav>

          {/* User Profile & Actions */}
          <div className="border-t border-amber-200 pt-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="font-medium text-amber-900">{user?.username}</div>
                <div className="text-sm text-amber-600">{user?.role}</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <Link to="/">
                <Button variant="outline" className="w-full justify-start border-amber-300 text-amber-700 hover:bg-amber-50">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour au Site
                </Button>
              </Link>
              
              <Button 
                onClick={handleLogout}
                variant="outline" 
                className="w-full justify-start border-red-300 text-red-700 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-72">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-amber-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1 items-center">
              <h1 className="text-xl font-bold text-amber-900">
                {navigation.find(item => item.current)?.name || 'Administration'}
              </h1>
            </div>
            
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-amber-200" />
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {user?.username?.charAt(0)?.toUpperCase()}
                </div>
                <span className="hidden lg:block text-amber-900 font-medium">
                  {user?.username}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main>
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;