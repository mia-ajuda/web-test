// Simplified story definitions (types relaxed)
import { WelcomeModals } from './WelcomeModals';

export default {
	title: 'Onboarding/WelcomeModals',
	component: WelcomeModals,
};

export const Sequence = {
	render: () => <WelcomeModals forceOpen storageKey="storybook.welcome.sequence" />,
};

export const FirstSlide = {
	render: () => <WelcomeModals forceOpen storageKey="storybook.welcome.first" />,
};
