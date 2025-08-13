import { Route, Routes } from 'react-router-dom';

import { RootLayout } from '../ui/layouts/RootLayout';
import { HomePage } from '../ui/pages/HomePage';
import { LoginPage } from '../ui/pages/LoginPage';
import { NotFoundPage } from '../ui/pages/NotFoundPage';
import { NotificationsPage } from '../ui/pages/NotificationsPage';
import { MapPage } from '../ui/pages/MapPage';
import { OrdersPage } from '../ui/pages/OrdersPage';
import { TimelinePage } from '../ui/pages/TimelinePage';
import { FeedbacksPage } from '../ui/pages/FeedbacksPage';
import { ProfilePage } from '../ui/pages/ProfilePage';
import { HelpPage } from '../ui/pages/HelpPage';
import { RegisterWizard } from '../ui/pages/register/RegisterWizard';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
  <Route path="login" element={<LoginPage />} />
  <Route path="notificacoes" element={<NotificationsPage />} />
  <Route path="mapa" element={<MapPage />} />
  <Route path="pedidos" element={<OrdersPage />} />
  <Route path="timeline" element={<TimelinePage />} />
  <Route path="feedbacks" element={<FeedbacksPage />} />
  <Route path="perfil" element={<ProfilePage />} />
  <Route path="ajuda" element={<HelpPage />} />
  <Route path="register" element={<RegisterWizard />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
