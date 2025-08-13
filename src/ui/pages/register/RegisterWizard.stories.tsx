import React from 'react';
import { RegisterWizard } from './RegisterWizard';

// Basic stories for the multi-step registration wizard.
// The component manages its own internal step state; these stories
// simply render the live experience. Additional variant stories
// can be created later if the wizard exposes props for initial step
// or default form values.

export default {
	title: 'Flows/RegisterWizard',
	component: RegisterWizard,
	parameters: {
		layout: 'fullscreen'
	}
};

export const Default = () => <RegisterWizard />;

// A helper wrapper to show the wizard inside a constrained container (mobile width)
const MobileFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
	<div className="mx-auto w-[390px] max-w-full border border-preto/10 rounded-2xl shadow-sm bg-background p-4 min-h-screen">{children}</div>
);

export const Mobile = () => (
	<MobileFrame>
		<RegisterWizard />
	</MobileFrame>
);

// Placeholder future story for an Institution path (same start, but user switches to Institution on step 2).
// Left here to document intent; currently identical to Default.
export const InstitutionPath = () => <RegisterWizard />;

