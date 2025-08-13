import { Button } from '../components/Button';

const imgIcon = 'http://localhost:3845/assets/18d62966203f2175b206f22ff8834d5e9fbb24fa.svg';
const imgLogoGoogleg48Dp = 'http://localhost:3845/assets/176a269d3384b31f1bcb7a09b9a2d1ed6ec2d6f9.svg';
const imgFacebookLogo = 'http://localhost:3845/assets/3ddc2c459163c6319c38c0e23581b418e3d84ba7.svg';

export function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-120px)] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-background rounded-3xl shadow-sm p-8 space-y-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <img src={imgIcon} alt="Ícone" className="w-20 h-20" />
          <h1 className="text-3xl font-bold text-primaria">Mia Ajuda</h1>
          <p className="text-preto font-semibold text-base">
            Ajude pessoas perto de você e espalhe amor pelo mundo
          </p>
          <p className="text-sm text-preto/80">
            Venha fazer parte de uma comunidade onde você pode ajudar pessoas ou ser ajudado
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Button variant="primary" type="button">Criar Conta</Button>
          <Button variant="secondary" type="button">
            <img src={imgLogoGoogleg48Dp} alt="Google" className="w-4 h-4 mr-2" />
            Entrar com o Google
          </Button>
          <Button variant="secondary" type="button">
            <img src={imgFacebookLogo} alt="Facebook" className="w-4 h-4 mr-2" />
            Entrar com o Facebook
          </Button>
        </div>
        <p className="text-center text-xs text-preto/70">
          Já possui conta? <a href="#" className="text-primaria hover:underline">Entrar</a>
        </p>
      </div>
    </div>
  );
}
