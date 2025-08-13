import { Breadcrumbs } from './Breadcrumbs';

export default {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  args: {
    current: 2,
    items: [
      { label: 'Acesso', step: 1 },
      { label: 'Dados', step: 2 },
      { label: 'Inf. Adic.', step: 3 },
    ]
  }
};

export const Default = {};
