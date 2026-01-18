import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog';
import { Progress } from '@/app/components/ui/progress';
import { mockPacientes } from '@/app/data/mockData';
import { useAuth } from '@/app/context/AuthContext';
import { Award, TrendingUp, Plus, Trophy, Star } from 'lucide-react';
import { toast } from 'sonner';

export function Gamificacion() {
  const { user } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPaciente, setSelectedPaciente] = useState('');
  const [puntosAsignar, setPuntosAsignar] = useState('');

  const misPacientes = mockPacientes.filter(p => p.nutriologoId === user?.id);
  const pacientesOrdenados = [...misPacientes].sort((a, b) => b.puntos - a.puntos);

  const handleAsignarPuntos = (e: React.FormEvent) => {
    e.preventDefault();
    const paciente = misPacientes.find(p => p.id === selectedPaciente);
    toast.success(`${puntosAsignar} puntos asignados a ${paciente?.nombre}`);
    setIsDialogOpen(false);
    setSelectedPaciente('');
    setPuntosAsignar('');
  };

  const getNivelPaciente = (puntos: number) => {
    if (puntos >= 300) return { nivel: 'Oro', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    if (puntos >= 200) return { nivel: 'Plata', color: 'text-gray-600', bgColor: 'bg-gray-100' };
    if (puntos >= 100) return { nivel: 'Bronce', color: 'text-orange-600', bgColor: 'bg-orange-100' };
    return { nivel: 'Iniciante', color: 'text-blue-600', bgColor: 'bg-blue-100' };
  };

  const getProgresoNivel = (puntos: number) => {
    if (puntos >= 300) return 100;
    if (puntos >= 200) return ((puntos - 200) / 100) * 100;
    if (puntos >= 100) return ((puntos - 100) / 100) * 100;
    return (puntos / 100) * 100;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Sistema de Gamificación</h1>
          <p className="text-gray-600 mt-1">Motiva a tus pacientes con puntos y recompensas</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="h-4 w-4 mr-2" />
              Asignar Puntos
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Asignar Puntos a Paciente</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAsignarPuntos} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Seleccionar Paciente</Label>
                <Select value={selectedPaciente} onValueChange={setSelectedPaciente}>
                  <SelectTrigger>
                    <SelectValue placeholder="Elige un paciente" />
                  </SelectTrigger>
                  <SelectContent>
                    {misPacientes.map((paciente) => (
                      <SelectItem key={paciente.id} value={paciente.id}>
                        {paciente.nombre} {paciente.apellido} ({paciente.puntos} pts)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="puntos">Puntos a Asignar</Label>
                <Input
                  id="puntos"
                  type="number"
                  placeholder="Ej: 50"
                  value={puntosAsignar}
                  onChange={(e) => setPuntosAsignar(e.target.value)}
                  required
                  min="1"
                />
                <p className="text-xs text-gray-500">
                  Asigna puntos por cumplimiento de objetivos, asistencia a citas, etc.
                </p>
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
                  Asignar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Sistema de niveles */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-purple-600" />
            Sistema de Niveles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg border-2 border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-blue-600">Iniciante</span>
              </div>
              <p className="text-sm text-gray-600">0 - 99 puntos</p>
            </div>
            <div className="bg-white p-4 rounded-lg border-2 border-orange-200">
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-5 w-5 text-orange-600" />
                <span className="font-semibold text-orange-600">Bronce</span>
              </div>
              <p className="text-sm text-gray-600">100 - 199 puntos</p>
            </div>
            <div className="bg-white p-4 rounded-lg border-2 border-gray-300">
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-5 w-5 text-gray-600" />
                <span className="font-semibold text-gray-600">Plata</span>
              </div>
              <p className="text-sm text-gray-600">200 - 299 puntos</p>
            </div>
            <div className="bg-white p-4 rounded-lg border-2 border-yellow-300">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="h-5 w-5 text-yellow-600" />
                <span className="font-semibold text-yellow-600">Oro</span>
              </div>
              <p className="text-sm text-gray-600">300+ puntos</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ranking de pacientes */}
      <Card>
        <CardHeader>
          <CardTitle>Ranking de Pacientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pacientesOrdenados.map((paciente, index) => {
              const nivel = getNivelPaciente(paciente.puntos);
              const progreso = getProgresoNivel(paciente.puntos);
              return (
                <div key={paciente.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg ${
                        index === 0 ? 'bg-yellow-100 text-yellow-700' :
                        index === 1 ? 'bg-gray-100 text-gray-700' :
                        index === 2 ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        #{index + 1}
                      </div>
                      <div>
                        <p className="font-semibold">
                          {paciente.nombre} {paciente.apellido}
                        </p>
                        <p className="text-sm text-gray-500">{paciente.objetivo}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${nivel.bgColor}`}>
                        <Award className={`h-4 w-4 ${nivel.color}`} />
                        <span className={`font-semibold ${nivel.color}`}>{nivel.nivel}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{paciente.puntos} puntos</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Progreso al siguiente nivel</span>
                      <span>{progreso.toFixed(0)}%</span>
                    </div>
                    <Progress value={progreso} className="h-2" />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Metas de pacientes */}
      <Card>
        <CardHeader>
          <CardTitle>Progreso de Metas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {misPacientes.map((paciente) => {
              const promedioCalorias = paciente.caloriasConsumidas.reduce((a, b) => a + b, 0) / 7;
              const cumplimiento = (promedioCalorias / paciente.metaCalorias) * 100;
              return (
                <div key={paciente.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium">
                        {paciente.nombre} {paciente.apellido}
                      </p>
                      <p className="text-sm text-gray-500">
                        Meta: {paciente.metaCalorias} kcal/día
                      </p>
                    </div>
                    <div className="text-right">
                      <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${
                        cumplimiento >= 90 && cumplimiento <= 110 ? 'bg-green-100 text-green-700' :
                        cumplimiento < 90 ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        <TrendingUp className="h-4 w-4" />
                        <span className="font-semibold">{cumplimiento.toFixed(0)}%</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Promedio semanal</p>
                    </div>
                  </div>
                  <Progress 
                    value={Math.min(cumplimiento, 100)} 
                    className="h-2"
                  />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
