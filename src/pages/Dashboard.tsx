import { GraduationCap, Users, Brain, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { PerformanceChart } from '@/components/dashboard/PerformanceChart';
import { PredictionDistribution } from '@/components/dashboard/PredictionDistribution';
import { RecentPredictions } from '@/components/dashboard/RecentPredictions';
import { useAuth } from '@/contexts/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">
              ¡Bienvenido, {user?.name.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground mt-1">
              Aquí hay un resumen de las predicciones de rendimiento académico
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-success/10 text-success">
              <CheckCircle className="h-4 w-4" />
              <span>Modelo entrenado: hace 2 horas</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total de Estudiantes"
            value="1,284"
            subtitle="En prácticas pre-profesionales"
            icon={<GraduationCap className="h-6 w-6" />}
            trend={{ value: 12, label: 'vs último semestre' }}
            variant="primary"
          />
          <StatCard
            title="Evaluadores Activos"
            value="48"
            subtitle="En 12 departamentos"
            icon={<Users className="h-6 w-6" />}
            trend={{ value: 5, label: 'nuevos este mes' }}
            variant="info"
          />
          <StatCard
            title="Predicciones Realizadas"
            value="3,847"
            subtitle="95.2% de precisión"
            icon={<Brain className="h-6 w-6" />}
            trend={{ value: 23, label: 'esta semana' }}
            variant="success"
          />
          <StatCard
            title="Estudiantes en Riesgo"
            value="156"
            subtitle="Requieren intervención"
            icon={<AlertTriangle className="h-6 w-6" />}
            trend={{ value: -8, label: 'vs mes pasado' }}
            variant="warning"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <PerformanceChart />
          <PredictionDistribution />
        </div>

        {/* Recent Predictions */}
        <RecentPredictions />
      </div>
    </DashboardLayout>
  );
}
