import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { mockPacientes, mockCitas, mockPagos, mockNutriologos } from '@/app/data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { Users, Calendar, TrendingUp, DollarSign } from 'lucide-react';

export function EstadisticasAdmin() {
  // Estadísticas generales
  const totalPacientes = mockPacientes.length;
  const totalNutriologos = mockNutriologos.length;
  const citasMes = mockCitas.filter(c => c.fecha.startsWith('2026-01')).length;
  const ingresosMes = mockPagos
    .filter(p => p.fecha.startsWith('2026-01'))
    .reduce((sum, p) => sum + p.monto, 0);

  // Citas por nutriólogo
  const citasPorNutriologo = mockNutriologos.map(nutriologo => ({
    nombre: `${nutriologo.nombre} ${nutriologo.apellido}`,
    citas: mockCitas.filter(c => c.nutriologoId === nutriologo.id).length
  }));

  // Pacientes por nutriólogo
  const pacientesPorNutriologo = mockNutriologos.map(nutriologo => ({
    name: nutriologo.nombre,
    pacientes: mockPacientes.filter(p => p.nutriologoId === nutriologo.id).length
  }));

  const COLORS = ['#16a34a', '#3b82f6', '#eab308', '#ef4444'];

  // Tendencia de visitas por mes
  const visitasPorMes = [
    { mes: 'Ago', visitas: 45 },
    { mes: 'Sep', visitas: 52 },
    { mes: 'Oct', visitas: 58 },
    { mes: 'Nov', visitas: 65 },
    { mes: 'Dic', visitas: 62 },
    { mes: 'Ene', visitas: citasMes }
  ];

  // Ingresos por mes
  const ingresosPorMes = [
    { mes: 'Ago', ingresos: 22500 },
    { mes: 'Sep', ingresos: 26000 },
    { mes: 'Oct', ingresos: 29000 },
    { mes: 'Nov', ingresos: 32500 },
    { mes: 'Dic', ingresos: 31000 },
    { mes: 'Ene', ingresos: ingresosMes }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Estadísticas del Consultorio</h1>
        <p className="text-gray-600 mt-1">Análisis detallado de la actividad del consultorio</p>
      </div>

      {/* Tarjetas de resumen */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Pacientes
            </CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{totalPacientes}</div>
            <p className="text-xs text-gray-500 mt-1">Pacientes registrados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Nutriólogos Activos
            </CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{totalNutriologos}</div>
            <p className="text-xs text-gray-500 mt-1">Profesionales en plantilla</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Visitas del Mes
            </CardTitle>
            <Calendar className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{citasMes}</div>
            <p className="text-xs text-gray-500 mt-1">Enero 2026</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Ingresos del Mes
            </CardTitle>
            <DollarSign className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">${ingresosMes.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">Enero 2026</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficas principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Tendencia de Visitas Mensuales</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={visitasPorMes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="visitas" 
                  stroke="#16a34a" 
                  strokeWidth={2}
                  dot={{ fill: '#16a34a', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ingresos Mensuales</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ingresosPorMes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="ingresos" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Distribución por nutriólogo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Citas por Nutriólogo</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={citasPorNutriologo}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nombre" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="citas" fill="#16a34a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribución de Pacientes</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pacientesPorNutriologo}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.pacientes}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="pacientes"
                >
                  {pacientesPorNutriologo.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de rendimiento por nutriólogo */}
      <Card>
        <CardHeader>
          <CardTitle>Rendimiento por Nutriólogo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockNutriologos.map((nutriologo) => {
              const pacientes = mockPacientes.filter(p => p.nutriologoId === nutriologo.id).length;
              const citas = mockCitas.filter(c => c.nutriologoId === nutriologo.id).length;
              const ingresos = mockPagos
                .filter(p => p.nutriologoId === nutriologo.id)
                .reduce((sum, p) => sum + p.monto, 0);
              
              return (
                <div key={nutriologo.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold">
                        {nutriologo.nombre} {nutriologo.apellido}
                      </p>
                      <p className="text-sm text-gray-500">{nutriologo.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Tarifa</p>
                      <p className="font-semibold">${nutriologo.tarifa}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-3">
                    <div className="text-center p-3 bg-white rounded">
                      <p className="text-2xl font-semibold text-green-600">{pacientes}</p>
                      <p className="text-xs text-gray-500">Pacientes</p>
                    </div>
                    <div className="text-center p-3 bg-white rounded">
                      <p className="text-2xl font-semibold text-blue-600">{citas}</p>
                      <p className="text-xs text-gray-500">Citas</p>
                    </div>
                    <div className="text-center p-3 bg-white rounded">
                      <p className="text-2xl font-semibold text-yellow-600">${ingresos.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">Ingresos</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
