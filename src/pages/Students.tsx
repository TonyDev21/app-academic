import { useState } from 'react';
import { Search, Filter, Download, Plus, MoreVertical, Eye, Edit, Trash2 } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface Student {
  id: string;
  name: string;
  email: string;
  studentId: string;
  department: string;
  practiceArea: string;
  supervisor: string;
  gpa: number;
  predictedScore: number;
  status: 'active' | 'completed' | 'pending';
}

const students: Student[] = [
  { id: '1', name: 'Maria Garcia', email: 'maria.garcia@university.edu', studentId: 'STU-2024-001', department: 'Computer Science', practiceArea: 'Software Engineering', supervisor: 'Dr. Martinez', gpa: 3.8, predictedScore: 92, status: 'active' },
  { id: '2', name: 'Carlos Rodriguez', email: 'carlos.rodriguez@university.edu', studentId: 'STU-2024-002', department: 'Data Science', practiceArea: 'Machine Learning', supervisor: 'Dr. Lopez', gpa: 3.5, predictedScore: 85, status: 'active' },
  { id: '3', name: 'Ana Martinez', email: 'ana.martinez@university.edu', studentId: 'STU-2024-003', department: 'Healthcare', practiceArea: 'Hospital Admin', supervisor: 'Dr. Gonzalez', gpa: 3.2, predictedScore: 78, status: 'active' },
  { id: '4', name: 'Luis Hernandez', email: 'luis.hernandez@university.edu', studentId: 'STU-2024-004', department: 'Business', practiceArea: 'Finance', supervisor: 'Prof. Sanchez', gpa: 2.9, predictedScore: 68, status: 'pending' },
  { id: '5', name: 'Sofia Morales', email: 'sofia.morales@university.edu', studentId: 'STU-2024-005', department: 'Marketing', practiceArea: 'Digital Marketing', supervisor: 'Prof. Torres', gpa: 3.7, predictedScore: 88, status: 'active' },
  { id: '6', name: 'Diego Fernandez', email: 'diego.fernandez@university.edu', studentId: 'STU-2024-006', department: 'Engineering', practiceArea: 'Civil Engineering', supervisor: 'Dr. Ramirez', gpa: 3.4, predictedScore: 82, status: 'completed' },
];

function getScoreColor(score: number) {
  if (score >= 90) return 'bg-success text-success-foreground';
  if (score >= 80) return 'bg-info text-info-foreground';
  if (score >= 70) return 'bg-warning text-warning-foreground';
  return 'bg-destructive text-destructive-foreground';
}

function getStatusColor(status: string) {
  switch (status) {
    case 'active': return 'bg-success/10 text-success border-success/20';
    case 'completed': return 'bg-info/10 text-info border-info/20';
    case 'pending': return 'bg-warning/10 text-warning border-warning/20';
    default: return 'bg-muted text-muted-foreground';
  }
}

export default function Students() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Estudiantes</h1>
            <p className="text-muted-foreground mt-1">
              Gestiona y monitorea estudiantes en prácticas pre-profesionales
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Exportar
            </Button>
            <Button variant="gradient" className="gap-2">
              <Plus className="h-4 w-4" />
              Agregar Estudiante
            </Button>
          </div>
        </div>

        <Card variant="elevated">
          <CardHeader>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <CardTitle>Registro de Estudiantes</CardTitle>
                <CardDescription>{filteredStudents.length} estudiantes encontrados</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar estudiantes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Estudiante</TableHead>
                  <TableHead>Departamento</TableHead>
                  <TableHead>Área de Práctica</TableHead>
                  <TableHead>Promedio</TableHead>
                  <TableHead>Puntaje Predicho</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id} className="data-table-row">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-semibold text-primary">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.studentId}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{student.department}</TableCell>
                    <TableCell>{student.practiceArea}</TableCell>
                    <TableCell>
                      <span className="font-medium">{student.gpa.toFixed(1)}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn("min-w-12 justify-center", getScoreColor(student.predictedScore))}>
                        {student.predictedScore}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn("capitalize", getStatusColor(student.status))}>
                        {student.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <Eye className="h-4 w-4" /> Ver Detalles
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Edit className="h-4 w-4" /> Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-destructive">
                            <Trash2 className="h-4 w-4" /> Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
