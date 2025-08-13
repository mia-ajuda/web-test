import { Outlet, Link } from 'react-router-dom';
import { useState } from 'react';

import { Logo } from '../components/Logo';
import { Sidebar } from '../components/Sidebar';
import { useAuth } from '../../contexts/AuthContext';

export function RootLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true); // mobile visibility
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // desktop collapsed variant
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen flex bg-background">
      {user && (
        <>
          {/* Desktop sidebar always mounted; width toggles when collapsed */}
          <Sidebar
            className="hidden md:flex"
            onLogout={logout}
            collapsed={sidebarCollapsed}
          />
          {/* Mobile drawer (overlay) */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-40 md:hidden flex" role="dialog" aria-modal="true">
              <div
                className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                onClick={() => setSidebarOpen(false)}
                aria-hidden="true"
              />
              <Sidebar
                className="relative z-50 w-64"
                onLogout={() => {
                  logout();
                  setSidebarOpen(false);
                }}
              />
            </div>
          )}
        </>
      )}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center gap-4 px-4 md:px-6 py-4 bg-white shadow-sm">
          {user && <div className="flex items-center gap-2">
            <button
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-preto/5"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Alternar menu"
            >
              <span className="material-icons">menu</span>
            </button>
            <button
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-preto/5"
              onClick={() => setSidebarCollapsed((v) => !v)}
              aria-label={sidebarCollapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
            >
              <span className="material-icons">
                {sidebarCollapsed ? 'chevron_right' : 'chevron_left'}
              </span>
            </button>
          </div>}
          <Link to="/" className="flex items-center gap-2">
            <Logo />
            <span className="text-xl font-semibold text-primaria">Mia Ajuda</span>
          </Link>
          <div className="ml-auto flex items-center gap-4 text-sm">
            {!user && (
              <Link to="/login" className="hover:text-primaria transition-colors">
                Entrar
              </Link>
            )}
          </div>
        </header>
        <main className="flex-1 min-w-0 p-4 md:p-6">
          <Outlet />
        </main>
        <footer className="px-6 py-4 text-center text-xs text-preto/60 bg-white border-t border-preto/10">
          © {new Date().getFullYear()} Mia Ajuda
        </footer>
      </div>
    </div>
  );
}
