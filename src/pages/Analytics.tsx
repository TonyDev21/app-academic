import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const departmentData = [
  { name: 'Ciencias de la Computación', avgScore: 85, students: 245 },
  { name: 'Ciencia de Datos', avgScore: 82, students: 189 },
  { name: 'Salud', avgScore: 78, students: 156 },
  { name: 'Negocios', avgScore: 80, students: 234 },
  { name: 'Ingeniería', avgScore: 83, students: 198 },
  { name: 'Marketing', avgScore: 79, students: 167 },
];

const monthlyTrends = [
  { month: 'Ene', excellent: 20, good: 35, average: 30, atRisk: 15 },
  { month: 'Feb', excellent: 22, good: 33, average: 32, atRisk: 13 },
  { month: 'Mar', excellent: 25, good: 36, average: 28, atRisk: 11 },
  { month: 'Abr', excellent: 23, good: 38, average: 27, atRisk: 12 },
  { month: 'May', excellent: 28, good: 35, average: 26, atRisk: 11 },
  { month: 'Jun', excellent: 30, good: 37, average: 24, atRisk: 9 },
];

const skillsData = [
  { skill: 'Técnico', score: 85 },
  { skill: 'Comunicación', score: 78 },
  { skill: 'Resolución de Problemas', score: 82 },
  { skill: 'Trabajo en Equipo', score: 88 },
  { skill: 'Liderazgo', score: 72 },
  { skill: 'Adaptabilidad', score: 80 },
];

export default function Analytics() {
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Analíticas</h1>
            <p className="text-muted-foreground mt-1">
              Información integral sobre tendencias de rendimiento académico
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Select defaultValue="semester">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Período de tiempo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Esta Semana</SelectItem>
                <SelectItem value="month">Este Mes</SelectItem>
                <SelectItem value="semester">Este Semestre</SelectItem>
                <SelectItem value="year">Este Año</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="departments">Por Departamento</TabsTrigger>
            <TabsTrigger value="skills">Análisis de Habilidades</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Rendimiento por Departamento</CardTitle>
                  <CardDescription>Puntajes promedio predichos por departamento</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={departmentData} layout="vertical" margin={{ left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} width={100} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Bar dataKey="avgScore" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Tendencia de Categorías de Rendimiento</CardTitle>
                  <CardDescription>Distribución de estudiantes por nivel de rendimiento</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={monthlyTrends}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Line type="monotone" dataKey="excellent" stroke="hsl(142, 76%, 36%)" strokeWidth={2} dot={{ r: 4 }} name="Excellent" />
                        <Line type="monotone" dataKey="good" stroke="hsl(199, 89%, 48%)" strokeWidth={2} dot={{ r: 4 }} name="Good" />
                        <Line type="monotone" dataKey="average" stroke="hsl(38, 92%, 50%)" strokeWidth={2} dot={{ r: 4 }} name="Average" />
                        <Line type="monotone" dataKey="atRisk" stroke="hsl(0, 84%, 60%)" strokeWidth={2} dot={{ r: 4 }} name="At Risk" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-success" />
                      <span className="text-sm">Excelente</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-info" />
                      <span className="text-sm">Bueno</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-warning" />
                      <span className="text-sm">Promedio</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-destructive" />
                      <span className="text-sm">En Riesgo</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="departments">
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Estadísticas por Departamento</CardTitle>
                <CardDescription>Desglose detallado por departamento académico</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {departmentData.map((dept) => (
                    <div key={dept.name} className="p-4 rounded-lg border bg-muted/30">
                      <h4 className="font-medium mb-2">{dept.name}</h4>
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-3xl font-bold">{dept.avgScore}</p>
                          <p className="text-sm text-muted-foreground">Puntaje Prom.</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-semibold">{dept.students}</p>
                          <p className="text-sm text-muted-foreground">Estudiantes</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills">
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Evaluación de Habilidades</CardTitle>
                <CardDescription>Puntuaciones promedio de habilidades en todos los estudiantes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillsData}>
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis dataKey="skill" tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} />
                      <Radar name="Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} strokeWidth={2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
