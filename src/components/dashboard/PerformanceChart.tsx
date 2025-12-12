import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const data = [
  { month: 'Ene', actual: 72, predicted: 70 },
  { month: 'Feb', actual: 75, predicted: 73 },
  { month: 'Mar', actual: 78, predicted: 76 },
  { month: 'Abr', actual: 74, predicted: 77 },
  { month: 'May', actual: 80, predicted: 79 },
  { month: 'Jun', actual: 82, predicted: 81 },
  { month: 'Jul', actual: 79, predicted: 82 },
  { month: 'Ago', actual: 85, predicted: 83 },
  { month: 'Sep', actual: 83, predicted: 84 },
  { month: 'Oct', actual: 87, predicted: 85 },
  { month: 'Nov', actual: 88, predicted: 86 },
  { month: 'Dic', actual: 90, predicted: 88 },
];

export function PerformanceChart() {
  return (
    <Card variant="elevated" className="col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle>Tendencias de Rendimiento Académico</CardTitle>
        <CardDescription>Rendimiento real vs predicho a lo largo del tiempo</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="month" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                domain={[60, 100]}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Area
                type="monotone"
                dataKey="actual"
                stroke="hsl(199, 89%, 48%)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorActual)"
                name="Actual"
              />
              <Area
                type="monotone"
                dataKey="predicted"
                stroke="hsl(38, 92%, 50%)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPredicted)"
                name="Predicted"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-info" />
            <span className="text-sm text-muted-foreground">Rendimiento Real</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-sm text-muted-foreground">Predicción IA</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
