import { FileText, Download, Calendar, Users, Brain, Filter, Plus } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Report {
  id: string;
  title: string;
  type: 'performance' | 'prediction' | 'analytics' | 'custom';
  createdAt: string;
  author: string;
  format: 'PDF' | 'Excel' | 'CSV';
  size: string;
}

const reports: Report[] = [
  { id: '1', title: 'Q4 2024 Performance Summary', type: 'performance', createdAt: '2024-12-10', author: 'System', format: 'PDF', size: '2.4 MB' },
  { id: '2', title: 'Batch Predictions - Computer Science', type: 'prediction', createdAt: '2024-12-09', author: 'Dr. Martinez', format: 'Excel', size: '1.8 MB' },
  { id: '3', title: 'At-Risk Students Analysis', type: 'analytics', createdAt: '2024-12-08', author: 'System', format: 'PDF', size: '3.1 MB' },
  { id: '4', title: 'Monthly Attendance Report', type: 'custom', createdAt: '2024-12-07', author: 'Prof. Lopez', format: 'CSV', size: '856 KB' },
  { id: '5', title: 'Department Comparison Q3-Q4', type: 'analytics', createdAt: '2024-12-05', author: 'System', format: 'PDF', size: '4.2 MB' },
];

const reportTemplates = [
  { icon: Users, title: 'Rendimiento de Estudiantes', description: 'Métricas de rendimiento individual y grupal' },
  { icon: Brain, title: 'Predicciones IA', description: 'Exportar resultados de predicciones y puntajes de confianza' },
  { icon: Calendar, title: 'Resumen de Asistencia', description: 'Tasas de asistencia y participación en prácticas' },
];

function getTypeColor(type: string) {
  switch (type) {
    case 'performance': return 'bg-success/10 text-success border-success/20';
    case 'prediction': return 'bg-info/10 text-info border-info/20';
    case 'analytics': return 'bg-accent/10 text-accent border-accent/20';
    default: return 'bg-muted text-muted-foreground';
  }
}

function getFormatColor(format: string) {
  switch (format) {
    case 'PDF': return 'bg-destructive/10 text-destructive';
    case 'Excel': return 'bg-success/10 text-success';
    case 'CSV': return 'bg-info/10 text-info';
    default: return 'bg-muted text-muted-foreground';
  }
}

export default function Reports() {
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Reportes</h1>
            <p className="text-muted-foreground mt-1">
              Genera y descarga reportes en varios formatos
            </p>
          </div>
          <Button variant="gradient" className="gap-2">
            <Plus className="h-4 w-4" />
            Generar Nuevo Reporte
          </Button>
        </div>

        {/* Report Templates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reportTemplates.map((template, index) => (
            <Card key={index} variant="interactive" className="group">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <template.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{template.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
                <Button variant="outline" size="sm" className="w-full">
                  Crear Reporte
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Reports */}
        <Card variant="elevated">
          <CardHeader>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <CardTitle>Reportes Recientes</CardTitle>
                <CardDescription>Descarga o regenera reportes anteriores</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <Select defaultValue="all">
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los Tipos</SelectItem>
                    <SelectItem value="performance">Rendimiento</SelectItem>
                    <SelectItem value="prediction">Prediction</SelectItem>
                    <SelectItem value="analytics">Analytics</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.map((report) => (
                <div 
                  key={report.id}
                  className="flex items-center justify-between p-4 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-card flex items-center justify-center border shadow-sm">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{report.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{report.createdAt}</span>
                        <span>•</span>
                        <span>{report.author}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={getTypeColor(report.type)}>
                      {report.type}
                    </Badge>
                    <Badge className={getFormatColor(report.format)}>
                      {report.format}
                    </Badge>
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
