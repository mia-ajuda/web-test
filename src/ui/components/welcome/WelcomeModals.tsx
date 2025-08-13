import { useCallback, useEffect, useRef, useState } from 'react';
import intro1 from '../../../assets/welcome/intro1.svg';
import intro2 from '../../../assets/welcome/intro2.svg';
import intro3 from '../../../assets/welcome/intro3.svg';
import intro4 from '../../../assets/welcome/intro4.svg';

interface Slide {
	id: string;
	title: string;
	description: string;
	image: string;
	cta?: string;
}

const slides: Slide[] = [
	{
		id: 'precisa-ou-oferece',
		title: 'Precisando de Ajuda ou querendo oferecer?',
		description:
			'O Mia Ajuda possibilita que você solicite e oferte ajuda. Desde uma simples conversa até itens de necessidade básica.',
		image: intro1,
	},
	{
		id: 'nao-sabe-como',
		title: 'Não sabe como ajudar?',
		description:
			'Conte uma história! Cante para alguém! Encontre um amigo para conversar! Doe um alimento! Colabore como queira! O importante é ajudar!',
		image: intro2,
	},
	{
		id: 'ong',
		title: 'Você é uma ONG?',
		description:
			'Temos uma parte especial para ONGs. Venha ser um apoiador e torne o mundo cada vez melhor por meio da solidariedade!',
		image: intro3,
	},
	{
		id: 'espalhe-amor',
		title: 'Ajude pessoas perto de você e espalhe amor pelo mundo.',
		description: 'Temos espaço para voluntários, ONGs e quem precisa de acolhimento. Participe!',
		image: intro4,
		cta: 'Começar',
	},
];

export interface WelcomeModalsProps {
	storageKey?: string; // chave localStorage
	forceOpen?: boolean; // para Storybook / testes
	onFinish?: () => void;
}

export function WelcomeModals({ storageKey = 'mia-ajuda.welcome', forceOpen, onFinish }: WelcomeModalsProps) {
	const [open, setOpen] = useState(false);
	const [index, setIndex] = useState(0);
	const startX = useRef<number | null>(null);
	const startY = useRef<number | null>(null);

	// Abrir somente primeira vez
	useEffect(() => {
		if (forceOpen) {
			setOpen(true);
			return;
		}
		const seen = localStorage.getItem(storageKey);
		if (!seen) setOpen(true);
	}, [forceOpen, storageKey]);

	const finish = useCallback(() => {
		localStorage.setItem(storageKey, '1');
		setOpen(false);
		onFinish?.();
	}, [onFinish, storageKey]);

	const next = useCallback(() => {
		setIndex((i) => {
			if (i + 1 < slides.length) return i + 1;
			finish();
			return i;
		});
	}, [finish]);

	const prev = useCallback(() => setIndex((i) => (i > 0 ? i - 1 : i)), []);

	const skip = useCallback(() => finish(), [finish]);

	const onTouchStart = (e: React.TouchEvent) => {
		const t = e.touches[0];
		startX.current = t.clientX;
		startY.current = t.clientY;
	};
	const onTouchEnd = (e: React.TouchEvent) => {
		if (startX.current == null || startY.current == null) return;
		const dx = e.changedTouches[0].clientX - startX.current;
		const dy = e.changedTouches[0].clientY - startY.current;
		// Evitar swipe vertical involuntário
		if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
			if (dx < 0) next();
			else prev();
		}
		startX.current = null;
		startY.current = null;
	};

	if (!open) return null;

	const slide = slides[index];
	const last = index === slides.length - 1;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
			<div className="absolute inset-0 bg-black/40 backdrop-blur-sm" aria-hidden onClick={skip} />
			<div
				className="relative w-full max-w-[380px] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden select-none"
				onTouchStart={onTouchStart}
				onTouchEnd={onTouchEnd}
			>
				<button
					onClick={skip}
						className="absolute top-2 right-2 text-preto/60 hover:text-preto p-2 focus:outline-none focus-visible:ring rounded-md"
					aria-label="Fechar"
				>
					×
				</button>
				<div className="px-6 pt-8 pb-4 flex flex-col gap-6 items-center text-center">
					<img src={slide.image} alt="" className="w-full h-52 object-contain" />
					<div className="space-y-3">
						<h2 className="text-primaria font-semibold text-xl leading-snug">{slide.title}</h2>
						<p className="text-preto/80 text-sm leading-relaxed">{slide.description}</p>
					</div>
				</div>
				<div className="mt-auto px-6 pb-6 flex flex-col gap-4">
					<div className="flex items-center justify-center gap-2">
						{slides.map((s, i) => (
							<span
								key={s.id}
								className={[
									'w-2.5 h-2.5 rounded-full transition-colors',
									i === index ? 'bg-primaria' : 'bg-preto/25',
								].join(' ')}
								aria-label={`Slide ${i + 1}`}
							/>
						))}
					</div>
					<div className="flex items-center gap-4">
						<button
							onClick={skip}
							className="text-xs uppercase tracking-wide text-primaria/80 hover:text-primaria font-semibold"
						>
							Pular
						</button>
						<div className="ml-auto flex gap-3">
							{index > 0 && (
								<button
									onClick={prev}
									className="px-4 py-2 text-sm font-medium rounded-md bg-preto/5 hover:bg-preto/10"
								>
									Voltar
								</button>
							)}
							<button
								onClick={next}
								className="px-4 py-2 text-sm font-semibold rounded-md bg-primaria text-white hover:brightness-95"
							>
								{last ? slide.cta || 'Começar' : 'Próximo'}
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default WelcomeModals;
