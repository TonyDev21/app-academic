import { useState } from 'react';
import { Brain, TrendingUp, Target, Zap, Play, RefreshCw, Download, Info } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface ModelMetric {
  name: string;
  value: number;
  description: string;
}

const modelMetrics: ModelMetric[] = [
  { name: 'Precisión', value: 95.2, description: 'Precisión general de predicción' },
  { name: 'Exactitud', value: 93.8, description: 'Precisión de predicción positiva' },
  { name: 'Recall', value: 91.5, description: 'Tasa de verdaderos positivos' },
  { name: 'F1 Score', value: 92.6, description: 'Media armónica de precisión y recall' },
];

interface PredictionResult {
  studentId: string;
  studentName: string;
  currentGPA: number;
  attendanceRate: number;
  practiceHours: number;
  predictedScore: number;
  confidence: number;
  riskLevel: 'low' | 'medium' | 'high';
  recommendations: string[];
}

const samplePredictions: PredictionResult[] = [
  {
    studentId: 'STU-2024-001',
    studentName: 'Maria Garcia',
    currentGPA: 3.8,
    attendanceRate: 98,
    practiceHours: 240,
    predictedScore: 92,
    confidence: 95,
    riskLevel: 'low',
    recommendations: ['Continuar trayectoria actual', 'Considerar proyectos avanzados'],
  },
  {
    studentId: 'STU-2024-004',
    studentName: 'Luis Hernandez',
    currentGPA: 2.9,
    attendanceRate: 78,
    practiceHours: 180,
    predictedScore: 68,
    confidence: 82,
    riskLevel: 'high',
    recommendations: ['Aumentar horas de práctica', 'Programar sesiones de tutoría', 'Mejorar asistencia'],
  },
];

function getRiskColor(risk: string) {
  switch (risk) {
    case 'low': return 'bg-success/10 text-success border-success/20';
    case 'medium': return 'bg-warning/10 text-warning border-warning/20';
    case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
    default: return 'bg-muted text-muted-foreground';
  }
}

export default function Predictions() {
  const [isTraining, setIsTraining] = useState(false);
  const [selectedModel, setSelectedModel] = useState('random-forest');

  const handleTrainModel = () => {
    setIsTraining(true);
    setTimeout(() => setIsTraining(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Predicciones IA</h1>
            <p className="text-muted-foreground mt-1">
              Entrena modelos y genera predicciones de rendimiento
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={selectedModel} onValueChange={setSelectedModel}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Seleccionar modelo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="random-forest">Random Forest</SelectItem>
                <SelectItem value="neural-network">Red Neuronal</SelectItem>
                <SelectItem value="gradient-boost">Gradient Boosting</SelectItem>
                <SelectItem value="svm">Máquina de Vectores de Soporte</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="gradient" 
              className="gap-2"
              onClick={handleTrainModel}
              disabled={isTraining}
            >
              {isTraining ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Entrenando...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Entrenar Modelo
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Model Performance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modelMetrics.map((metric) => (
            <Card key={metric.name} variant="stat">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-muted-foreground font-medium">{metric.name}</span>
                  <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                    Excelente
                  </Badge>
                </div>
                <div className="text-3xl font-bold mb-2">{metric.value}%</div>
                <Progress value={metric.value} className="h-2" />
                <p className="text-xs text-muted-foreground mt-2">{metric.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="individual" className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="individual">Predicciones Individuales</TabsTrigger>
            <TabsTrigger value="batch">Predicciones en Lote</TabsTrigger>
            <TabsTrigger value="model">Detalles del Modelo</TabsTrigger>
          </TabsList>

          <TabsContent value="individual" className="space-y-6">
            <Card variant="elevated">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Predicciones Recientes</CardTitle>
                    <CardDescription>Pronósticos de rendimiento generados por IA con puntajes de confianza</CardDescription>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Exportar Resultados
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {samplePredictions.map((prediction) => (
                  <div 
                    key={prediction.studentId}
                    className="p-6 rounded-xl border bg-gradient-to-r from-card to-muted/20"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center">
                          <span className="text-lg font-bold text-primary-foreground">
                            {prediction.studentName.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">{prediction.studentName}</h3>
                          <p className="text-sm text-muted-foreground">{prediction.studentId}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-6">
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Promedio Actual</p>
                          <p className="text-2xl font-bold">{prediction.currentGPA}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Asistencia</p>
                          <p className="text-2xl font-bold">{prediction.attendanceRate}%</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Horas de Práctica</p>
                          <p className="text-2xl font-bold">{prediction.practiceHours}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <div className="w-20 h-20 rounded-full border-4 border-primary flex items-center justify-center">
                            <span className="text-2xl font-bold">{prediction.predictedScore}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {prediction.confidence}% confianza
                          </p>
                        </div>
                        <Badge variant="outline" className={cn("capitalize", getRiskColor(prediction.riskLevel))}>
                          {prediction.riskLevel === 'low' ? 'bajo' : prediction.riskLevel === 'medium' ? 'medio' : 'alto'} riesgo
                        </Badge>
                      </div>
                    </div>

                    {prediction.recommendations.length > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="text-sm font-medium mb-2 flex items-center gap-2">
                          <Info className="h-4 w-4 text-info" />
                          Recomendaciones IA
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {prediction.recommendations.map((rec, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {rec}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="batch">
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Predicciones en Lote</CardTitle>
                <CardDescription>Genera predicciones para múltiples estudiantes a la vez</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Ejecutar Predicción en Lote</h3>
                <p className="text-muted-foreground text-center max-w-md mb-6">
                  Genera predicciones para todos los estudiantes del departamento o área de práctica seleccionada
                </p>
                <Button variant="gradient" className="gap-2">
                  <Play className="h-4 w-4" />
                  Iniciar Predicción en Lote
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="model">
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Configuración del Modelo</CardTitle>
                <CardDescription>Modelo actual: {selectedModel.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Características Utilizadas</h4>
                    <div className="space-y-2">
                      {['Historial de Promedio', 'Tasa de Asistencia', 'Horas de Práctica', 'Calificaciones del Supervisor', 'Puntajes de Tareas', 'Métricas de Participación'].map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-medium">Información de Entrenamiento</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Último Entrenamiento</span>
                        <span className="font-medium">hace 2 horas</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Muestras de Entrenamiento</span>
                        <span className="font-medium">12,847</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">División de Validación</span>
                        <span className="font-medium">20%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Validación Cruzada</span>
                        <span className="font-medium">5-fold</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
