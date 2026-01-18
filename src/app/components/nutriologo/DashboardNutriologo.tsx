import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Users, Calendar, DollarSign, TrendingUp } from 'lucide-react';
import { mockPacientes, mockCitas, mockPagos } from '@/app/data/mockData';
import { useAuth } from '@/app/context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export function DashboardNutriologo() {
  const { user } = useAuth();

  // Filtrar datos por nutriólogo
  const misPacientes = mockPacientes.filter(p => p.nutriologoId === user?.id);
  const misCitas = mockCitas.filter(c => c.nutriologoId === user?.id);
  const misPagos = mockPagos.filter(p => p.nutriologoId === user?.id);

  const citasActivas = misCitas.filter(c => c.estado === 'confirmada' || c.estado === 'pendiente').length;
  const citasCompletadas = misCitas.filter(c => c.estado === 'completada').length;
  const ingresosMes = misPagos
    .filter(p => p.fecha.startsWith('2026-01'))
    .reduce((sum, p) => sum + p.monto, 0);

  // Datos para gráficas
  const citasPorEstado = [
    { name: 'Confirmadas', value: misCitas.filter(c => c.estado === 'confirmada').length },
    { name: 'Completadas', value: citasCompletadas },
    { name: 'Pendientes', value: misCitas.filter(c => c.estado === 'pendiente').length }
  ];

  const COLORS = ['#3b82f6', '#16a34a', '#eab308'];

  const ingresosPorMes = [
    { mes: 'Sep', ingresos: 2000 },
    { mes: 'Oct', ingresos: 2500 },
    { mes: 'Nov', ingresos: 3000 },
    { mes: 'Dic', ingresos: 2800 },
    { mes: 'Ene', ingresos: ingresosMes }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">
          Bienvenido, {user?.nombre}
        </h1>
        <p className="text-gray-600 mt-1">Resumen de tu actividad</p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Mis Pacientes
            </CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{misPacientes.length}</div>
            <p className="text-xs text-gray-500 mt-1">Pacientes activos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Citas Activas
            </CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{citasActivas}</div>
            <p className="text-xs text-gray-500 mt-1">{citasCompletadas} completadas</p>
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

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Consultas Totales
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{misCitas.length}</div>
            <p className="text-xs text-gray-500 mt-1">Todas las citas</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ingresos por Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ingresosPorMes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="ingresos" fill="#16a34a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estado de Citas</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={citasPorEstado}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {citasPorEstado.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Próximas citas */}
      <Card>
        <CardHeader>
          <CardTitle>Próximas Citas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {misCitas
              .filter(c => c.estado === 'confirmada')
              .slice(0, 5)
              .map((cita) => {
                const paciente = mockPacientes.find(p => p.id === cita.pacienteId);
                return (
                  <div key={cita.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="h-6 w-6 text-green-700" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {paciente?.nombre} {paciente?.apellido}
                        </p>
                        <p className="text-sm text-gray-500">
                          {cita.fecha} a las {cita.hora}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">${cita.monto}</p>
                      <p className="text-xs text-gray-500">
                        {cita.pagada ? 'Pagada' : 'Pendiente de pago'}
                      </p>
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
