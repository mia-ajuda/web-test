import { WelcomeModals } from '../components/welcome/WelcomeModals';

export function HomePage() {
  return (
    <>
      <WelcomeModals />
      <div className="max-w-3xl mx-auto px-6 py-16 space-y-6">
        <h1 className="text-4xl font-bold text-preto">Bem-vindo ao Mia Ajuda</h1>
        <p className="text-preto/80 text-lg leading-relaxed">
          Uma plataforma para conectar quem precisa de ajuda com quem deseja ajudar. Explore pedidos,
          ofereça suporte e faça parte de uma comunidade solidária.
        </p>
      </div>
    </>
  );
}
