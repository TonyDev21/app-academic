import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Sparkles, TrendingUp, Users, Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { useAuth } from '@/contexts/AuthContext';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, isLoading, navigate]);

  const features = [
    { icon: Brain, title: 'Predicciones con IA', description: 'Modelos de aprendizaje automático para pronósticos precisos de rendimiento' },
    { icon: TrendingUp, title: 'Analíticas en Tiempo Real', description: 'Tableros interactivos con visualización de datos en vivo' },
    { icon: Users, title: 'Gestión de Estudiantes', description: 'Seguimiento integral de prácticas pre-profesionales' },
    { icon: Shield, title: 'Acceso por Roles', description: 'Sistema de permisos multinivel seguro' },
  ];

  return (
    <div className="min-h-screen w-full relative">
      {/* Azure Depths */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "radial-gradient(125% 125% at 50% 10%, #000000 40%, #010133 100%)",
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex">
        {/* Right side - Auth Form */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center shadow-lg">
              <Brain className="h-7 w-7 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">ProTalent</h1>
              <p className="text-sm text-muted-foreground">Predictor de Rendimiento</p>
            </div>
          </div>

          <Card variant="elevated" className="p-8">
            <div className="text-center mb-8">
            
              <h2 className="text-2xl font-bold mb-2">
                {isLogin ? 'ProTalent' : 'Crear Cuenta'}
              </h2>
              <p className="text-muted-foreground">
                {isLogin 
                  ? 'Ingresa tus credenciales para acceder al sistema' 
                  : 'Unéte a la plataforma académica inteligente'}
              </p>
            </div>

            {isLogin ? (
              <LoginForm onToggleMode={() => setIsLogin(false)} />
            ) : (
              <RegisterForm onToggleMode={() => setIsLogin(true)} />
            )}
          </Card>

          
        </div>
        </div>
      </div>
    </div>
  );
}
