import { Settings as SettingsIcon, Hotel, Bell, User, CreditCard } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function Settings() {
  const handleSave = () => {
    toast.success("Configuración guardada exitosamente");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground">Configuración</h1>
        <p className="text-muted-foreground mt-2">
          Administra la configuración general del sistema
        </p>
      </div>

      <div className="grid gap-6">
        {/* Información del Hotel */}
        <Card className="shadow-medium">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Hotel className="h-5 w-5 text-primary" />
              <CardTitle>Información del Hotel</CardTitle>
            </div>
            <CardDescription>
              Configura los datos generales de tu establecimiento
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="hotelName">Nombre del Hotel</Label>
                <Input
                  id="hotelName"
                  placeholder="Hotel Ejemplo"
                  defaultValue="Hotel Ejemplo"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hotelPhone">Teléfono</Label>
                <Input
                  id="hotelPhone"
                  type="tel"
                  placeholder="+52 123 456 7890"
                  defaultValue="+52 123 456 7890"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="hotelAddress">Dirección</Label>
              <Input
                id="hotelAddress"
                placeholder="Calle Principal #123, Ciudad"
                defaultValue="Calle Principal #123, Ciudad"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hotelEmail">Email</Label>
              <Input
                id="hotelEmail"
                type="email"
                placeholder="contacto@hotel.com"
                defaultValue="contacto@hotel.com"
              />
            </div>
          </CardContent>
        </Card>

        {/* Notificaciones */}
        <Card className="shadow-medium">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <CardTitle>Notificaciones</CardTitle>
            </div>
            <CardDescription>
              Gestiona las notificaciones del sistema
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="emailNotifications">Notificaciones por Email</Label>
                <p className="text-sm text-muted-foreground">
                  Recibe alertas de nuevas reservas por correo
                </p>
              </div>
              <Switch id="emailNotifications" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="checkInReminders">Recordatorios de Check-in</Label>
                <p className="text-sm text-muted-foreground">
                  Alertas para check-in del día siguiente
                </p>
              </div>
              <Switch id="checkInReminders" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="checkOutReminders">Recordatorios de Check-out</Label>
                <p className="text-sm text-muted-foreground">
                  Alertas para check-out del día
                </p>
              </div>
              <Switch id="checkOutReminders" defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Precios y Tarifas */}
        <Card className="shadow-medium">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              <CardTitle>Precios y Tarifas</CardTitle>
            </div>
            <CardDescription>
              Configura las tarifas base de las habitaciones
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="simplePrice">Habitación Simple</Label>
                <Input
                  id="simplePrice"
                  type="number"
                  placeholder="80"
                  defaultValue="80"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="doublePrice">Habitación Doble</Label>
                <Input
                  id="doublePrice"
                  type="number"
                  placeholder="120"
                  defaultValue="120"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="suitePrice">Suite</Label>
                <Input
                  id="suitePrice"
                  type="number"
                  placeholder="200"
                  defaultValue="200"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Moneda</Label>
              <Input
                id="currency"
                placeholder="MXN"
                defaultValue="MXN"
              />
            </div>
          </CardContent>
        </Card>

        {/* Usuario */}
        <Card className="shadow-medium">
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <CardTitle>Perfil de Usuario</CardTitle>
            </div>
            <CardDescription>
              Administra tu información personal
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="userName">Nombre</Label>
                <Input
                  id="userName"
                  placeholder="Juan Pérez"
                  defaultValue="Admin"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userEmail">Email</Label>
                <Input
                  id="userEmail"
                  type="email"
                  placeholder="admin@hotel.com"
                  defaultValue="admin@hotel.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Contraseña Actual</Label>
              <Input
                id="currentPassword"
                type="password"
                placeholder="••••••••"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="newPassword">Nueva Contraseña</Label>
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Botones de Acción */}
        <div className="flex justify-end gap-4">
          <Button variant="outline">Cancelar</Button>
          <Button onClick={handleSave}>Guardar Cambios</Button>
        </div>
      </div>
    </div>
  );
}
