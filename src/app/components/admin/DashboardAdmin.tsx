import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Users, Calendar, TrendingUp, DollarSign } from 'lucide-react';
import { mockPacientes, mockCitas, mockPagos } from '@/app/data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

export function DashboardAdmin() {
  // Calcular estadísticas generales
  const totalPacientes = mockPacientes.length;
  const citasHoy = mockCitas.filter(c => c.fecha === '2026-01-16').length;
  const citasMes = mockCitas.filter(c => c.fecha.startsWith('2026-01')).length;
  const ingresosMes = mockPagos
    .filter(p => p.fecha.startsWith('2026-01'))
    .reduce((sum, p) => sum + p.monto, 0);

  // Datos para gráficas
  const citasPorDia = [
    { dia: 'Lun', citas: 3 },
    { dia: 'Mar', citas: 5 },
    { dia: 'Mié', citas: 4 },
    { dia: 'Jue', citas: 6 },
    { dia: 'Vie', citas: 7 },
    { dia: 'Sab', citas: 2 },
    { dia: 'Dom', citas: 1 }
  ];

  const ingresosPorSemana = [
    { semana: 'Sem 1', ingresos: 4500 },
    { semana: 'Sem 2', ingresos: 5200 },
    { semana: 'Sem 3', ingresos: 6100 },
    { semana: 'Sem 4', ingresos: 5800 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Dashboard Administrativo</h1>
        <p className="text-gray-600 mt-1">Vista general del consultorio</p>
      </div>

      {/* Tarjetas de estadísticas */}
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
            <p className="text-xs text-gray-500 mt-1">Pacientes activos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Citas Este Mes
            </CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{citasMes}</div>
            <p className="text-xs text-gray-500 mt-1">+{citasHoy} hoy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Ingresos Mensuales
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
              Tasa de Asistencia
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">92%</div>
            <p className="text-xs text-gray-500 mt-1">+5% vs mes anterior</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Citas por Día</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={citasPorDia}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="dia" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="citas" fill="#16a34a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ingresos por Semana</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ingresosPorSemana}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="semana" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="ingresos" stroke="#2563eb" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de visitas recientes */}
      <Card>
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockCitas.slice(0, 5).map((cita) => {
              const paciente = mockPacientes.find(p => p.id === cita.pacienteId);
              return (
                <div key={cita.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-green-700" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">
                        {paciente?.nombre} {paciente?.apellido}
                      </p>
                      <p className="text-xs text-gray-500">
                        {cita.fecha} a las {cita.hora}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                      cita.estado === 'completada' ? 'bg-green-100 text-green-700' :
                      cita.estado === 'confirmada' ? 'bg-blue-100 text-blue-700' :
                      cita.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {cita.estado}
                    </span>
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
