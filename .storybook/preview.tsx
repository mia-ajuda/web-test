import '../src/index.css';
import React from 'react';
import { AuthProvider } from '../src/contexts/AuthContext';
import type { Preview } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';

const preview: Preview = {
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/notificacoes']}>
        <AuthProvider>
          <div className="bg-background min-h-screen p-4 text-preto">
            <Story />
          </div>
        </AuthProvider>
      </MemoryRouter>
    ),
  ],
};

export default preview;
