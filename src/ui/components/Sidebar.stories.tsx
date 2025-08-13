// Types temporarily relaxed because Storybook types may not yet be installed
// eslint-disable-next-line @typescript-eslint/no-explicit-any
import { Sidebar, SidebarNavItem } from './Sidebar';
import {
  MdNotifications,
  MdMap,
  MdVolunteerActivism,
  MdHistory,
  MdReviews,
  MdPerson,
  MdHelp,
} from 'react-icons/md';

const meta = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  args: {},
} as any;
export default meta;

type Story = any;

// Example explicit items (optional). If you omit items prop, Sidebar will use its full default list with icons.
const baseItems: SidebarNavItem[] = [
  { label: 'Notificações', to: '/notificacoes', icon: <MdNotifications className="text-xl" /> },
  { label: 'Mapa', to: '/mapa', icon: <MdMap className="text-xl" /> },
  { label: 'Meus pedidos e ofertas', to: '/pedidos', icon: <MdVolunteerActivism className="text-xl" /> },
  { label: 'Linha do Tempo', to: '/timeline', icon: <MdHistory className="text-xl" /> },
  { label: 'Feedbacks', to: '/feedbacks', icon: <MdReviews className="text-xl" /> },
  { label: 'Perfil', to: '/perfil', icon: <MdPerson className="text-xl" /> },
  { label: 'Ajuda', to: '/ajuda', icon: <MdHelp className="text-xl" /> },
];

export const Default: Story = { args: { items: baseItems } };

export const Collapsed: Story = { args: { items: baseItems, collapsed: true } };

// If you want to showcase the internal default (auto-provided) items with icons, you can do:
export const WithInternalDefaults: Story = { args: {} };
