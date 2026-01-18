import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog';
import { Badge } from '@/app/components/ui/badge';
import { mockPacientes, mockCitas } from '@/app/data/mockData';
import { useAuth } from '@/app/context/AuthContext';
import { Calendar, Clock, Plus, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export function GestionCitas() {
  const { user } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPaciente, setSelectedPaciente] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');

  const misPacientes = mockPacientes.filter(p => p.nutriologoId === user?.id);
  const misCitas = mockCitas.filter(c => c.nutriologoId === user?.id);

  const citasPendientes = misCitas.filter(c => c.estado === 'pendiente' || c.estado === 'confirmada');
  const citasCompletadas = misCitas.filter(c => c.estado === 'completada');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Cita agendada exitosamente. Se notificará al paciente.');
    setIsDialogOpen(false);
    setSelectedPaciente('');
    setFecha('');
    setHora('');
  };

  const marcarComoCompletada = (citaId: string) => {
    toast.success('Cita marcada como completada');
  };

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case 'confirmada':
        return 'bg-blue-100 text-blue-700';
      case 'completada':
        return 'bg-green-100 text-green-700';
      case 'pendiente':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelada':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Gestión de Citas</h1>
          <p className="text-gray-600 mt-1">Administra las citas de tus pacientes</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="h-4 w-4 mr-2" />
              Agendar Cita
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Agendar Nueva Cita</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Paciente</Label>
                <Select value={selectedPaciente} onValueChange={setSelectedPaciente}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un paciente" />
                  </SelectTrigger>
                  <SelectContent>
                    {misPacientes
                      .filter(p => {
                        // Solo mostrar pacientes con citas pagadas previas
                        const citasPagadas = misCitas.filter(
                          c => c.pacienteId === p.id && c.pagada
                        );
                        return citasPagadas.length > 0;
                      })
                      .map((paciente) => (
                        <SelectItem key={paciente.id} value={paciente.id}>
                          {paciente.nombre} {paciente.apellido}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500">
                  Solo se muestran pacientes con citas pagadas anteriormente
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha</Label>
                <Input
                  id="fecha"
                  type="date"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hora">Hora</Label>
                <Input
                  id="hora"
                  type="time"
                  value={hora}
                  onChange={(e) => setHora(e.target.value)}
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" className="bg-green-600 hover:bg-green-700">
                  Agendar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Citas Activas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{citasPendientes.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Completadas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{citasCompletadas.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total del Mes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{misCitas.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Próximas citas */}
      <Card>
        <CardHeader>
          <CardTitle>Próximas Citas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {citasPendientes.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                <p>No hay citas pendientes</p>
              </div>
            ) : (
              citasPendientes.map((cita) => {
                const paciente = mockPacientes.find(p => p.id === cita.pacienteId);
                return (
                  <div key={cita.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-green-700" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {paciente?.nombre} {paciente?.apellido}
                        </p>
                        <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {cita.fecha}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {cita.hora}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={getEstadoBadge(cita.estado)}>
                        {cita.estado}
                      </Badge>
                      <Badge className={cita.pagada ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                        {cita.pagada ? 'Pagada' : 'No pagada'}
                      </Badge>
                      {cita.estado === 'confirmada' && (
                        <Button 
                          size="sm"
                          onClick={() => marcarComoCompletada(cita.id)}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Completar
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </CardContent>
      </Card>

      {/* Historial de citas */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Citas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {citasCompletadas.map((cita) => {
              const paciente = mockPacientes.find(p => p.id === cita.pacienteId);
              return (
                <div key={cita.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">
                      {paciente?.nombre} {paciente?.apellido}
                    </p>
                    <p className="text-sm text-gray-500">
                      {cita.fecha} a las {cita.hora}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge className={getEstadoBadge(cita.estado)}>
                      {cita.estado}
                    </Badge>
                    <p className="text-sm text-gray-500 mt-1">${cita.monto}</p>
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
