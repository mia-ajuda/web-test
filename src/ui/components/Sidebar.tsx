import { NavLink } from 'react-router-dom';
import { useMemo } from 'react';
import {
  MdNotifications,
  MdMap,
  MdVolunteerActivism,
  MdHistory,
  MdReviews,
  MdPerson,
  MdHelp,
  MdLogout,
} from 'react-icons/md';

// Image assets exported from Figma (can be swapped later)
const imgAvatar = 'http://localhost:3845/assets/5ba80e9cc6b9cc1fb6b05cb64e367113e3a4b66b.png';
const imgBrand = 'http://localhost:3845/assets/3398f157066ec8731a5ea7cb06a2243805ee5fef.svg';

export interface SidebarNavItem {
  label: string;
  to: string;
  icon?: React.ReactNode; // react icon element
}

export interface SidebarProps {
  className?: string;
  items?: SidebarNavItem[];
  user?: { name: string; email: string; avatarUrl?: string };
  onLogout?: () => void;
  collapsed?: boolean; // render compact variant
}

/**
 * Barra de navegação lateral inspirada no design do Figma.
 * - Usa Tailwind para estilos.
 * - Destaca item ativo com fundo azul claro.
 * - Exibe informações do usuário e botão de logout na base.
 */
export function Sidebar({
  className,
  items,
  user = { name: 'Ana Maria Silva', email: 'ana.maria@email.com', avatarUrl: imgAvatar },
  onLogout,
  collapsed = false,
}: SidebarProps) {
  const navItems = useMemo<SidebarNavItem[]>(
    () =>
      items ?? [
  { label: 'Notificações', to: '/notificacoes', icon: <MdNotifications className="text-xl" /> },
  { label: 'Mapa', to: '/mapa', icon: <MdMap className="text-xl" /> },
  { label: 'Meus pedidos e ofertas', to: '/pedidos', icon: <MdVolunteerActivism className="text-xl" /> },
  { label: 'Linha do Tempo', to: '/timeline', icon: <MdHistory className="text-xl" /> },
  { label: 'Feedbacks', to: '/feedbacks', icon: <MdReviews className="text-xl" /> },
  { label: 'Perfil', to: '/perfil', icon: <MdPerson className="text-xl" /> },
  { label: 'Ajuda', to: '/ajuda', icon: <MdHelp className="text-xl" /> },
      ],
    [items],
  );

  return (
    <aside
      className={[
        'h-screen bg-white flex flex-col border-r border-preto/10 shadow-sm',
        collapsed ? 'w-20' : 'w-64',
        'text-preto transition-[width] duration-200',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Brand */}
      <div className={['flex items-center gap-3 px-5 py-6', collapsed && 'justify-center'].filter(Boolean).join(' ')}>
        <img src={imgBrand} alt="Logo" className="w-10 h-10" />
        {!collapsed && (
          <h1 className="text-2xl font-bold text-primaria leading-none">Mia Ajuda</h1>
        )}
      </div>
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-4" aria-label="Navegação principal">
        <ul className="flex flex-col gap-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  [
                    'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                    isActive
                      ? 'bg-[#e4f4ff] font-medium text-preto'
                      : 'hover:bg-preto/5 text-preto/80',
                    collapsed && 'justify-center',
                  ].join(' ')
                }
              >
                {item.icon && (
                  <span
                    aria-hidden
                    className="text-preto/70 group-hover:text-preto flex items-center justify-center"
                  >
                    {item.icon}
                  </span>
                )}
                {!collapsed && <span className="line-clamp-1">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {/* User section */}
      <div className={["border-t border-preto/10 px-4 py-4 flex items-center gap-3 text-xs", collapsed && 'flex-col'].filter(Boolean).join(' ')}>
        <img
          src={user.avatarUrl || imgAvatar}
          alt={user.name}
          className="w-10 h-10 rounded-full object-cover border border-preto/10"
        />
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <button
              type="button"
              className="block text-left text-[13px] font-semibold truncate hover:text-primaria"
              title={user.name}
            >
              {user.name}
            </button>
            <p className="text-preto/70 truncate" title={user.email}>
              {user.email}
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="text-[11px] uppercase tracking-wide font-medium text-preto/70 hover:text-preto flex items-center gap-1"
          aria-label="Sair"
        >
          {!collapsed ? 'logout' : <MdLogout className="text-lg" />}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
