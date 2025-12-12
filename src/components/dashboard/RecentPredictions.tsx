import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Prediction {
  id: string;
  studentName: string;
  practiceArea: string;
  predictedScore: number;
  confidence: number;
  trend: 'up' | 'down' | 'stable';
}

const recentPredictions: Prediction[] = [
  { id: '1', studentName: 'Maria Garcia', practiceArea: 'Software Engineering', predictedScore: 92, confidence: 95, trend: 'up' },
  { id: '2', studentName: 'Carlos Rodriguez', practiceArea: 'Data Science', predictedScore: 85, confidence: 88, trend: 'stable' },
  { id: '3', studentName: 'Ana Martinez', practiceArea: 'Healthcare Admin', predictedScore: 78, confidence: 82, trend: 'up' },
  { id: '4', studentName: 'Luis Hernandez', practiceArea: 'Finance', predictedScore: 68, confidence: 75, trend: 'down' },
  { id: '5', studentName: 'Sofia Morales', practiceArea: 'Marketing', predictedScore: 88, confidence: 91, trend: 'up' },
];

function getScoreColor(score: number) {
  if (score >= 90) return 'bg-success text-success-foreground';
  if (score >= 80) return 'bg-info text-info-foreground';
  if (score >= 70) return 'bg-warning text-warning-foreground';
  return 'bg-destructive text-destructive-foreground';
}

function getScoreLabel(score: number) {
  if (score >= 90) return 'Excelente';
  if (score >= 80) return 'Bueno';
  if (score >= 70) return 'Promedio';
  return 'En Riesgo';
}

export function RecentPredictions() {
  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>Predicciones Recientes</CardTitle>
        <CardDescription>Últimas predicciones de rendimiento IA</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentPredictions.map((prediction) => (
            <div 
              key={prediction.id}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">
                    {prediction.studentName.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{prediction.studentName}</p>
                  <p className="text-sm text-muted-foreground">{prediction.practiceArea}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl font-bold">{prediction.predictedScore}</p>
                  <p className="text-xs text-muted-foreground">{prediction.confidence}% confianza</p>
                </div>
                <Badge className={cn("min-w-20 justify-center", getScoreColor(prediction.predictedScore))}>
                  {getScoreLabel(prediction.predictedScore)}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
