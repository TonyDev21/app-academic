import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const data = [
  { name: 'Excelente (90-100)', value: 25, color: 'hsl(142, 76%, 36%)' },
  { name: 'Bueno (80-89)', value: 35, color: 'hsl(199, 89%, 48%)' },
  { name: 'Promedio (70-79)', value: 28, color: 'hsl(38, 92%, 50%)' },
  { name: 'En Riesgo (< 70)', value: 12, color: 'hsl(0, 84%, 60%)' },
];

export function PredictionDistribution() {
  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>Distribución de Rendimiento</CardTitle>
        <CardDescription>Categorías de rendimiento estudiantil</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [`${value}%`, 'Estudiantes']}
              />
              <Legend 
                verticalAlign="bottom"
                iconType="circle"
                wrapperStyle={{ fontSize: '12px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
