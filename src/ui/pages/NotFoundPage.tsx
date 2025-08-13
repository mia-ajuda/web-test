import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center space-y-6">
      <h1 className="text-6xl font-bold text-primaria">404</h1>
      <p className="text-lg text-preto/80">Página não encontrada.</p>
      <Link to="/" className="text-primaria underline">
        Voltar para a página inicial
      </Link>
    </div>
  );
}
