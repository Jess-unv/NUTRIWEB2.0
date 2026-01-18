import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/app/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog';
import { Badge } from '@/app/components/ui/badge';
import { mockPacientes } from '@/app/data/mockData';
import { useAuth } from '@/app/context/AuthContext';
import { Search, Award, TrendingUp, User } from 'lucide-react';

export function GestionPacientes() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPaciente, setSelectedPaciente] = useState<any>(null);

  const misPacientes = mockPacientes.filter(p => p.nutriologoId === user?.id);
  const pacientesFiltrados = misPacientes.filter(p => 
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calcularIMC = (peso: number, altura: number) => {
    const imc = peso / Math.pow(altura / 100, 2);
    return imc.toFixed(1);
  };

  const categoriaIMC = (imc: number) => {
    if (imc < 18.5) return { label: 'Bajo peso', color: 'bg-blue-100 text-blue-700' };
    if (imc < 25) return { label: 'Normal', color: 'bg-green-100 text-green-700' };
    if (imc < 30) return { label: 'Sobrepeso', color: 'bg-yellow-100 text-yellow-700' };
    return { label: 'Obesidad', color: 'bg-red-100 text-red-700' };
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Mis Pacientes</h1>
        <p className="text-gray-600 mt-1">Gestiona la información de tus pacientes</p>
      </div>

      {/* Buscador */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
        <Input
          placeholder="Buscar paciente por nombre o email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabla de pacientes */}
      <Card>
        <CardHeader>
          <CardTitle>Pacientes Activos ({pacientesFiltrados.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Paciente</TableHead>
                <TableHead>Edad</TableHead>
                <TableHead>Peso/Altura</TableHead>
                <TableHead>IMC</TableHead>
                <TableHead>Objetivo</TableHead>
                <TableHead>Puntos</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pacientesFiltrados.map((paciente) => {
                const imc = Number(calcularIMC(paciente.peso, paciente.altura));
                const categoria = categoriaIMC(imc);
                return (
                  <TableRow key={paciente.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {paciente.nombre} {paciente.apellido}
                        </p>
                        <p className="text-sm text-gray-500">{paciente.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>{paciente.edad} años</TableCell>
                    <TableCell>{paciente.peso}kg / {paciente.altura}cm</TableCell>
                    <TableCell>
                      <Badge className={categoria.color}>
                        {imc} - {categoria.label}
                      </Badge>
                    </TableCell>
                    <TableCell>{paciente.objetivo}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Award className="h-4 w-4 text-yellow-500" />
                        <span className="font-medium">{paciente.puntos}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedPaciente(paciente)}
                          >
                            Ver Detalles
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>
                              Perfil de {paciente.nombre} {paciente.apellido}
                            </DialogTitle>
                          </DialogHeader>
                          {selectedPaciente && (
                            <div className="space-y-6 mt-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <p className="text-sm text-gray-500">Email</p>
                                  <p className="font-medium">{paciente.email}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-gray-500">Edad</p>
                                  <p className="font-medium">{paciente.edad} años</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-gray-500">Peso Actual</p>
                                  <p className="font-medium">{paciente.peso} kg</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-gray-500">Altura</p>
                                  <p className="font-medium">{paciente.altura} cm</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-gray-500">IMC</p>
                                  <p className="font-medium">{calcularIMC(paciente.peso, paciente.altura)}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-gray-500">Objetivo</p>
                                  <p className="font-medium">{paciente.objetivo}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-gray-500">Meta Calórica</p>
                                  <p className="font-medium">{paciente.metaCalorias} kcal/día</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-gray-500">Puntos Acumulados</p>
                                  <p className="font-medium flex items-center gap-1">
                                    <Award className="h-4 w-4 text-yellow-500" />
                                    {paciente.puntos}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-gray-500">Fecha de Registro</p>
                                  <p className="font-medium">{paciente.fechaRegistro}</p>
                                </div>
                              </div>

                              <div className="pt-4 border-t">
                                <h4 className="font-semibold mb-3">Progreso Semanal</h4>
                                <div className="grid grid-cols-7 gap-2">
                                  {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((dia, idx) => {
                                    const calorias = paciente.caloriasConsumidas[idx];
                                    const porcentaje = (calorias / paciente.metaCalorias) * 100;
                                    return (
                                      <div key={dia} className="text-center">
                                        <div className="text-xs text-gray-500 mb-1">{dia}</div>
                                        <div className={`h-20 rounded-lg flex items-end justify-center ${
                                          porcentaje >= 90 && porcentaje <= 110 ? 'bg-green-100' : 
                                          porcentaje < 90 ? 'bg-blue-100' : 'bg-red-100'
                                        }`}>
                                          <div 
                                            className={`w-full rounded-lg ${
                                              porcentaje >= 90 && porcentaje <= 110 ? 'bg-green-500' : 
                                              porcentaje < 90 ? 'bg-blue-500' : 'bg-red-500'
                                            }`}
                                            style={{ height: `${Math.min(porcentaje, 100)}%` }}
                                          />
                                        </div>
                                        <div className="text-xs mt-1">{calorias}</div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
