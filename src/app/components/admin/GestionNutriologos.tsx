import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/app/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/app/components/ui/alert-dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/app/components/ui/table';
import { UserPlus, Edit, Trash2, Eye, EyeOff, Save, X, AlertTriangle } from 'lucide-react';
import { mockNutriologos, agregarNutriologo, actualizarNutriologo, eliminarNutriologo, Nutriologo as MockNutriologo } from '@/app/data/mockData';
import { toast } from 'sonner';

// Ya no necesitamos definir la interfaz aquí porque la importamos

export function GestionNutriologos() {
  const [nutriologos, setNutriologos] = useState<MockNutriologo[]>(mockNutriologos);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    nombreUsuario: '',
    email: '',
    celular: '',
    contrasena: '',
    tarifa: ''
  });

  const handleInputChange = (field: string, value: string) => {
    // Validación para campos numéricos
    if (field === 'celular') {
      // Solo permite números
      const numericValue = value.replace(/\D/g, '');
      setFormData(prev => ({ ...prev, [field]: numericValue }));
    } else if (field === 'tarifa') {
      // Permite números y un punto decimal
      const numericValue = value.replace(/[^\d.]/g, '');
      // Evita múltiples puntos decimales
      const parts = numericValue.split('.');
      if (parts.length <= 2) {
        setFormData(prev => ({ ...prev, [field]: numericValue }));
      }
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación de contraseña
    if (formData.contrasena.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    // Validación de celular (10 dígitos para México)
    if (formData.celular.length !== 10) {
      toast.error('El número celular debe tener 10 dígitos');
      return;
    }

    // Validación de tarifa
    const tarifaNum = parseFloat(formData.tarifa);
    if (isNaN(tarifaNum) || tarifaNum <= 0) {
      toast.error('La tarifa debe ser un número mayor a 0');
      return;
    }

    const nuevoNutriologo: MockNutriologo = {
      id: String(Date.now()),
      nombre: formData.nombre,
      apellido: formData.apellido,
      nombreUsuario: formData.nombreUsuario,
      email: formData.email,
      celular: formData.celular,
      contrasena: formData.contrasena,
      tarifa: Number(tarifaNum.toFixed(2)),
      fechaRegistro: new Date().toISOString()
    };

    agregarNutriologo(nuevoNutriologo);
    setNutriologos([...mockNutriologos]); // Usar la referencia actualizada
    
    toast.success('Nutriólogo registrado exitosamente');
    setIsDialogOpen(false);
    resetForm();
  };

  const handleEdit = (nutriologo: MockNutriologo) => {
    setEditingId(nutriologo.id);
    setFormData({
      nombre: nutriologo.nombre,
      apellido: nutriologo.apellido,
      nombreUsuario: nutriologo.nombreUsuario,
      email: nutriologo.email,
      celular: nutriologo.celular,
      contrasena: '', // Contraseña en blanco para edición
      tarifa: nutriologo.tarifa.toString()
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!editingId) return;

    // Validación de celular (10 dígitos para México)
    if (formData.celular.length !== 10) {
      toast.error('El número celular debe tener 10 dígitos');
      return;
    }

    // Validación de tarifa
    const tarifaNum = parseFloat(formData.tarifa);
    if (isNaN(tarifaNum) || tarifaNum <= 0) {
      toast.error('La tarifa debe ser un número mayor a 0');
      return;
    }

    // Validación de contraseña si se proporcionó una nueva
    if (formData.contrasena && formData.contrasena.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    const nutriologoActualizado: MockNutriologo = {
      id: editingId,
      nombre: formData.nombre,
      apellido: formData.apellido,
      nombreUsuario: formData.nombreUsuario,
      email: formData.email,
      celular: formData.celular,
      tarifa: Number(tarifaNum.toFixed(2)),
      // Solo actualizar contraseña si se proporcionó una nueva
      ...(formData.contrasena && formData.contrasena.length >= 6 && { contrasena: formData.contrasena })
    };

    actualizarNutriologo(nutriologoActualizado);
    setNutriologos([...mockNutriologos]); // Usar la referencia actualizada
    
    toast.success('Nutriólogo actualizado exitosamente');
    setIsEditDialogOpen(false);
    resetForm();
    setEditingId(null);
  };

  const handleDelete = (id: string, nombre: string, apellido: string) => {
    eliminarNutriologo(id);
    setNutriologos([...mockNutriologos]); // Usar la referencia actualizada
    
    toast.success(`Nutriólogo ${nombre} ${apellido} eliminado exitosamente`);
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      nombreUsuario: '',
      email: '',
      celular: '',
      contrasena: '',
      tarifa: ''
    });
    setShowPassword(false);
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Gestión de Nutriólogos</h1>
          <p className="text-gray-600 mt-1">Administra los nutriólogos del consultorio</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <UserPlus className="h-4 w-4 mr-2" />
              Registrar Nutriólogo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Registrar Nuevo Nutriólogo</DialogTitle>
              <DialogDescription>
                Complete todos los campos para registrar un nuevo nutriólogo
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">
                    Nombre <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) => handleInputChange('nombre', e.target.value)}
                    placeholder="Ej: Juan"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apellido">
                    Apellido <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="apellido"
                    value={formData.apellido}
                    onChange={(e) => handleInputChange('apellido', e.target.value)}
                    placeholder="Ej: Pérez"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="nombreUsuario">
                  Nombre de Usuario <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nombreUsuario"
                  value={formData.nombreUsuario}
                  onChange={(e) => handleInputChange('nombreUsuario', e.target.value)}
                  placeholder="Ej: juan.perez"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">
                  Correo Electrónico <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Ej: juan@consultorio.com"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="celular">
                    Número Celular <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="celular"
                    value={formData.celular}
                    onChange={(e) => handleInputChange('celular', e.target.value)}
                    placeholder="Ej: 5551234567"
                    maxLength={10}
                    required
                  />
                  <p className="text-xs text-gray-500">
                    10 dígitos (solo números)
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tarifa">
                    Tarifa por Consulta ($) <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="tarifa"
                    value={formData.tarifa}
                    onChange={(e) => handleInputChange('tarifa', e.target.value)}
                    placeholder="Ej: 500.00"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contrasena">
                  Contraseña <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="contrasena"
                    type={showPassword ? "text" : "password"}
                    value={formData.contrasena}
                    onChange={(e) => handleInputChange('contrasena', e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    minLength={6}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-gray-500">
                  La contraseña debe tener al menos 6 caracteres
                </p>
              </div>

              <DialogFooter className="pt-4">
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </Button>
                <Button type="submit" className="bg-green-600 hover:bg-green-700">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Registrar Nutriólogo
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Nutriólogos Registrados</CardTitle>
          <p className="text-sm text-gray-500">
            Total: {nutriologos.length} nutriólogo{nutriologos.length !== 1 ? 's' : ''}
          </p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre Completo</TableHead>
                <TableHead>Usuario</TableHead>
                <TableHead>Correo</TableHead>
                <TableHead>Celular</TableHead>
                <TableHead>Tarifa</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {nutriologos.map((nutriologo) => (
                <TableRow key={nutriologo.id}>
                  <TableCell className="font-medium">
                    {nutriologo.nombre} {nutriologo.apellido}
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-sm">
                      {nutriologo.nombreUsuario}
                    </span>
                  </TableCell>
                  <TableCell>{nutriologo.email}</TableCell>
                  <TableCell>{nutriologo.celular}</TableCell>
                  <TableCell>
                    <span className="font-semibold">${nutriologo.tarifa.toFixed(2)}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Dialog open={isEditDialogOpen && editingId === nutriologo.id} onOpenChange={(open) => {
                        setIsEditDialogOpen(open);
                        if (!open) {
                          resetForm();
                          setEditingId(null);
                        }
                      }}>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => handleEdit(nutriologo)}
                            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Editar Nutriólogo</DialogTitle>
                            <DialogDescription>
                              Modifique los campos que desee actualizar
                            </DialogDescription>
                          </DialogHeader>
                          <form className="space-y-4 mt-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="edit-nombre">
                                  Nombre
                                </Label>
                                <Input
                                  id="edit-nombre"
                                  value={formData.nombre}
                                  onChange={(e) => handleInputChange('nombre', e.target.value)}
                                  required
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-apellido">
                                  Apellido
                                </Label>
                                <Input
                                  id="edit-apellido"
                                  value={formData.apellido}
                                  onChange={(e) => handleInputChange('apellido', e.target.value)}
                                  required
                                />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="edit-nombreUsuario">
                                Nombre de Usuario
                              </Label>
                              <Input
                                id="edit-nombreUsuario"
                                value={formData.nombreUsuario}
                                onChange={(e) => handleInputChange('nombreUsuario', e.target.value)}
                                required
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="edit-email">
                                Correo Electrónico
                              </Label>
                              <Input
                                id="edit-email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                required
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="edit-celular">
                                  Número Celular
                                </Label>
                                <Input
                                  id="edit-celular"
                                  value={formData.celular}
                                  onChange={(e) => handleInputChange('celular', e.target.value)}
                                  maxLength={10}
                                  required
                                />
                                <p className="text-xs text-gray-500">
                                  10 dígitos (solo números)
                                </p>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-tarifa">
                                  Tarifa por Consulta ($)
                                </Label>
                                <Input
                                  id="edit-tarifa"
                                  value={formData.tarifa}
                                  onChange={(e) => handleInputChange('tarifa', e.target.value)}
                                  required
                                />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="edit-contrasena">
                                Nueva Contraseña (opcional)
                              </Label>
                              <div className="relative">
                                <Input
                                  id="edit-contrasena"
                                  type={showPassword ? "text" : "password"}
                                  value={formData.contrasena}
                                  onChange={(e) => handleInputChange('contrasena', e.target.value)}
                                  placeholder="Dejar en blanco para mantener actual"
                                  minLength={6}
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                                  onClick={() => setShowPassword(!showPassword)}
                                >
                                  {showPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                  ) : (
                                    <Eye className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>
                              <p className="text-xs text-gray-500">
                                Solo complete si desea cambiar la contraseña (mínimo 6 caracteres)
                              </p>
                            </div>

                            <DialogFooter className="pt-4">
                              <Button 
                                type="button" 
                                variant="outline"
                                onClick={() => {
                                  setIsEditDialogOpen(false);
                                  resetForm();
                                  setEditingId(null);
                                }}
                              >
                                <X className="h-4 w-4 mr-2" />
                                Cancelar
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button 
                                    type="button"
                                    className="bg-blue-600 hover:bg-blue-700"
                                  >
                                    <Save className="h-4 w-4 mr-2" />
                                    Guardar Cambios
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="max-w-md">
                                  <AlertDialogHeader>
                                    <div className="flex items-center gap-3 mb-2">
                                      <div className="p-2 bg-blue-100 rounded-full">
                                        <Save className="h-5 w-5 text-blue-600" />
                                      </div>
                                      <AlertDialogTitle className="text-lg">
                                        Confirmar Cambios
                                      </AlertDialogTitle>
                                    </div>
                                    <AlertDialogDescription className="text-gray-600">
                                      ¿Está seguro de que desea guardar los cambios realizados en este nutriólogo?
                                      <br />
                                      <span className="font-medium">Esta acción actualizará la información permanentemente.</span>
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter className="mt-4">
                                    <AlertDialogCancel className="border-gray-300 hover:bg-gray-50">
                                      Cancelar
                                    </AlertDialogCancel>
                                    <AlertDialogAction 
                                      onClick={(e) => {
                                        e.preventDefault();
                                        handleUpdate();
                                      }}
                                      className="bg-blue-600 hover:bg-blue-700 text-white"
                                    >
                                      Sí, Guardar Cambios
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </DialogFooter>
                          </form>
                        </DialogContent>
                      </Dialog>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="max-w-md">
                          <AlertDialogHeader>
                            <div className="flex items-center gap-3 mb-2">
                              <div className="p-2 bg-red-100 rounded-full">
                                <AlertTriangle className="h-5 w-5 text-red-600" />
                              </div>
                              <AlertDialogTitle className="text-lg">
                                Confirmar Eliminación
                              </AlertDialogTitle>
                            </div>
                            <AlertDialogDescription className="text-gray-600">
                              ¿Está seguro de que desea eliminar a 
                              <span className="font-semibold text-gray-900"> {nutriologo.nombre} {nutriologo.apellido}</span>?
                              <br />
                              <span className="text-red-600 font-medium">
                                Esta acción no se puede deshacer y eliminará permanentemente al nutriólogo del sistema.
                              </span>
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter className="mt-4">
                            <AlertDialogCancel className="border-gray-300 hover:bg-gray-50">
                              Cancelar
                            </AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={() => handleDelete(nutriologo.id, nutriologo.nombre, nutriologo.apellido)}
                              className="bg-red-600 hover:bg-red-700 text-white"
                            >
                              Sí, Eliminar
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}