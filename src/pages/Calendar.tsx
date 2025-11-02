import { useState } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Datos de ejemplo para el calendario
const mockReservations = [
  {
    id: "1",
    roomNumber: "101",
    guestName: "María García",
    checkIn: new Date(2025, 9, 25),
    checkOut: new Date(2025, 9, 28),
  },
  {
    id: "2",
    roomNumber: "102",
    guestName: "Carlos Rodríguez",
    checkIn: new Date(2025, 9, 23),
    checkOut: new Date(2025, 9, 30),
  },
  {
    id: "3",
    roomNumber: "203",
    guestName: "Ana Martínez",
    checkIn: new Date(2025, 9, 24),
    checkOut: new Date(2025, 9, 26),
  },
];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const previousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const hasReservation = (day: number) => {
    const checkDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    );
    return mockReservations.some(
      (res) => checkDate >= res.checkIn && checkDate <= res.checkOut
    );
  };

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(
      <div
        key={day}
        className={cn(
          "aspect-square flex flex-col items-center justify-center rounded-lg border-2 transition-all cursor-pointer",
          "hover:border-primary hover:shadow-soft",
          isToday(day) && "bg-primary text-primary-foreground border-primary font-bold",
          hasReservation(day) && !isToday(day) && "bg-success-light border-success/30",
          !isToday(day) && !hasReservation(day) && "border-border hover:bg-accent"
        )}
      >
        <span className="text-sm">{day}</span>
        {hasReservation(day) && (
          <div className="w-1 h-1 rounded-full bg-success mt-1" />
        )}
      </div>
    );
  }

  const upcomingReservations = mockReservations
    .filter((res) => res.checkIn >= new Date())
    .sort((a, b) => a.checkIn.getTime() - b.checkIn.getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground">Calendario</h1>
        <p className="text-muted-foreground mt-2">
          Vista de reservas y disponibilidad por fecha
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2 shadow-medium">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={previousMonth}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={nextMonth}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-semibold text-muted-foreground"
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">{days}</div>

            <div className="flex gap-6 mt-6 pt-6 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-primary" />
                <span className="text-sm text-muted-foreground">Hoy</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-success-light border-2 border-success/30" />
                <span className="text-sm text-muted-foreground">Con reservas</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle>Próximas Reservas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingReservations.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No hay reservas próximas
              </p>
            ) : (
              upcomingReservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="p-4 rounded-lg border border-border hover:shadow-soft transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-foreground">
                        {reservation.guestName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Habitación {reservation.roomNumber}
                      </p>
                    </div>
                    <Badge variant="outline">Confirmada</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <p>
                      Check-in: {reservation.checkIn.toLocaleDateString("es-ES")}
                    </p>
                    <p>
                      Check-out: {reservation.checkOut.toLocaleDateString("es-ES")}
                    </p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
