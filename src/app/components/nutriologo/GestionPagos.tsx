import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/app/components/ui/table';
import { Badge } from '@/app/components/ui/badge';
import { mockPacientes, mockPagos, mockCitas } from '@/app/data/mockData';
import { useAuth } from '@/app/context/AuthContext';
import { DollarSign, Download, CreditCard } from 'lucide-react';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function GestionPagos() {
  const { user } = useAuth();

  const misPagos = mockPagos.filter(p => p.nutriologoId === user?.id);
  
  const ingresosMes = misPagos
    .filter(p => p.fecha.startsWith('2026-01'))
    .reduce((sum, p) => sum + p.monto, 0);

  const ingresosTotal = misPagos.reduce((sum, p) => sum + p.monto, 0);

  const descargarComprobante = (comprobante: string) => {
    toast.success(`Descargando comprobante ${comprobante}`);
  };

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
        <h1 className="text-3xl font-semibold text-gray-900">Historial de Pagos</h1>
        <p className="text-gray-600 mt-1">Visualiza y gestiona tus ingresos</p>
      </div>

      {/* Tarjetas de resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Ingresos del Mes
            </CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">${ingresosMes.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">Enero 2026</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Acumulado
            </CardTitle>
            <CreditCard className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">${ingresosTotal.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">Todos los tiempos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Pagos Recibidos
            </CardTitle>
            <DollarSign className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{misPagos.length}</div>
            <p className="text-xs text-gray-500 mt-1">Transacciones totales</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráfica de ingresos */}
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
              <Bar dataKey="ingresos" fill="#16a34a" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Tabla de pagos */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Transacciones</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Paciente</TableHead>
                <TableHead>Método de Pago</TableHead>
                <TableHead>Comprobante</TableHead>
                <TableHead>Monto</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {misPagos.map((pago) => {
                const paciente = mockPacientes.find(p => p.id === pago.pacienteId);
                return (
                  <TableRow key={pago.id}>
                    <TableCell>{pago.fecha}</TableCell>
                    <TableCell>
                      {paciente?.nombre} {paciente?.apellido}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{pago.metodo}</Badge>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {pago.comprobante}
                      </code>
                    </TableCell>
                    <TableCell className="font-semibold text-green-600">
                      ${pago.monto.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => descargarComprobante(pago.comprobante)}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Descargar
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Información adicional */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <CreditCard className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900">Validación de Pagos con Stripe</h3>
              <p className="text-sm text-blue-700 mt-1">
                Todos los pagos son validados automáticamente a través de Stripe. Los comprobantes
                se envían por correo electrónico al paciente después de cada transacción exitosa.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
