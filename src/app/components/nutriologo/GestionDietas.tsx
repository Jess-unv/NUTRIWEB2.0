import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Textarea } from '@/app/components/ui/textarea';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog';
import { mockPacientes, mockDietas } from '@/app/data/mockData';
import { useAuth } from '@/app/context/AuthContext';
import { FileText, Download, Plus } from 'lucide-react';
import { toast } from 'sonner';

export function GestionDietas() {
  const { user } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPaciente, setSelectedPaciente] = useState('');
  const [dietaData, setDietaData] = useState({
    desayuno: '',
    comidaMediaManana: '',
    comida: '',
    merienda: '',
    cena: '',
    calorias: ''
  });

  const misPacientes = mockPacientes.filter(p => p.nutriologoId === user?.id);
  const misDietas = mockDietas.filter(d => d.nutriologoId === user?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Dieta asignada exitosamente');
    setIsDialogOpen(false);
    setDietaData({
      desayuno: '',
      comidaMediaManana: '',
      comida: '',
      merienda: '',
      cena: '',
      calorias: ''
    });
    setSelectedPaciente('');
  };

  const exportarDieta = (dieta: any) => {
    toast.success('Dieta exportada como PDF (simulado)');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Gestión de Dietas</h1>
          <p className="text-gray-600 mt-1">Crea y administra dietas para tus pacientes</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="h-4 w-4 mr-2" />
              Nueva Dieta
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Asignar Dieta Semanal</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Seleccionar Paciente</Label>
                <Select value={selectedPaciente} onValueChange={setSelectedPaciente}>
                  <SelectTrigger>
                    <SelectValue placeholder="Elige un paciente" />
                  </SelectTrigger>
                  <SelectContent>
                    {misPacientes.map((paciente) => (
                      <SelectItem key={paciente.id} value={paciente.id}>
                        {paciente.nombre} {paciente.apellido}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="desayuno">Desayuno</Label>
                <Textarea
                  id="desayuno"
                  placeholder="Ej: 2 claras de huevo, 1 taza de avena, 1 manzana"
                  value={dietaData.desayuno}
                  onChange={(e) => setDietaData({...dietaData, desayuno: e.target.value})}
                  rows={2}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="comidaMediaManana">Colación Media Mañana</Label>
                <Textarea
                  id="comidaMediaManana"
                  placeholder="Ej: 1 yogurt griego, almendras (10 piezas)"
                  value={dietaData.comidaMediaManana}
                  onChange={(e) => setDietaData({...dietaData, comidaMediaManana: e.target.value})}
                  rows={2}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="comida">Comida</Label>
                <Textarea
                  id="comida"
                  placeholder="Ej: 150g pechuga de pollo, 1 taza de arroz integral, ensalada"
                  value={dietaData.comida}
                  onChange={(e) => setDietaData({...dietaData, comida: e.target.value})}
                  rows={2}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="merienda">Merienda</Label>
                <Textarea
                  id="merienda"
                  placeholder="Ej: 1 plátano, 1 cucharada de crema de cacahuate"
                  value={dietaData.merienda}
                  onChange={(e) => setDietaData({...dietaData, merienda: e.target.value})}
                  rows={2}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cena">Cena</Label>
                <Textarea
                  id="cena"
                  placeholder="Ej: 150g pescado a la plancha, verduras al vapor"
                  value={dietaData.cena}
                  onChange={(e) => setDietaData({...dietaData, cena: e.target.value})}
                  rows={2}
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
                  Asignar Dieta
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Historial de dietas */}
      <div className="space-y-4">
        {misDietas.map((dieta) => {
          const paciente = mockPacientes.find(p => p.id === dieta.pacienteId);
          return (
            <Card key={dieta.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>
                      Dieta para {paciente?.nombre} {paciente?.apellido}
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      Fecha: {dieta.fecha} • Total: {dieta.calorias} kcal
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => exportarDieta(dieta)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Exportar
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="h-6 w-6 bg-orange-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-xs">🌅</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Desayuno</p>
                        <p className="text-sm text-gray-600">{dieta.comidas.desayuno}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="h-6 w-6 bg-green-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-xs">🥤</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Media Mañana</p>
                        <p className="text-sm text-gray-600">{dieta.comidas.comidaMediaManana}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="h-6 w-6 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-xs">🍽️</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Comida</p>
                        <p className="text-sm text-gray-600">{dieta.comidas.comida}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="h-6 w-6 bg-yellow-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-xs">🍎</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Merienda</p>
                        <p className="text-sm text-gray-600">{dieta.comidas.merienda}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="h-6 w-6 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-xs">🌙</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Cena</p>
                        <p className="text-sm text-gray-600">{dieta.comidas.cena}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {misDietas.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-500 text-center">
              No hay dietas registradas aún.<br />
              Comienza asignando una dieta a tus pacientes.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
