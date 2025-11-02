import { useState } from "react";
import { BedDouble, CheckCircle, Sparkles, DoorOpen } from "lucide-react";
import { RoomCard } from "@/components/RoomCard";
import { NewReservationDialog } from "@/components/NewReservationDialog";
import { StatsCard } from "@/components/StatsCard";
import { Room } from "@/types/room";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Datos de ejemplo
const mockRooms: Room[] = [
  {
    id: "1",
    number: "101",
    type: "Habitación Simple",
    capacity: 2,
    status: "available",
    floor: 1,
    price: 80,
  },
  {
    id: "2",
    number: "102",
    type: "Habitación Doble",
    capacity: 4,
    status: "occupied",
    floor: 1,
    price: 120,
  },
  {
    id: "3",
    number: "103",
    type: "Suite",
    capacity: 4,
    status: "available",
    floor: 1,
    price: 200,
  },
  {
    id: "4",
    number: "201",
    type: "Habitación Simple",
    capacity: 2,
    status: "cleaning",
    floor: 2,
    price: 85,
  },
  {
    id: "5",
    number: "202",
    type: "Habitación Doble",
    capacity: 4,
    status: "available",
    floor: 2,
    price: 125,
  },
  {
    id: "6",
    number: "203",
    type: "Suite Deluxe",
    capacity: 6,
    status: "occupied",
    floor: 2,
    price: 250,
  },
  {
    id: "7",
    number: "301",
    type: "Habitación Simple",
    capacity: 2,
    status: "maintenance",
    floor: 3,
    price: 90,
  },
  {
    id: "8",
    number: "302",
    type: "Suite",
    capacity: 4,
    status: "available",
    floor: 3,
    price: 210,
  },
];

export default function Dashboard() {
  const [rooms] = useState<Room[]>(mockRooms);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredRooms =
    filterStatus === "all"
      ? rooms
      : rooms.filter((room) => room.status === filterStatus);

  const stats = {
    total: rooms.length,
    available: rooms.filter((r) => r.status === "available").length,
    occupied: rooms.filter((r) => r.status === "occupied").length,
    cleaning: rooms.filter((r) => r.status === "cleaning").length,
  };

  const occupancyRate = Math.round((stats.occupied / stats.total) * 100);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Gestión general de habitaciones del hotel
          </p>
        </div>
        <NewReservationDialog
          rooms={rooms}
          onReservationCreated={() => {
            // Aquí se actualizarían las habitaciones
          }}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Habitaciones"
          value={stats.total}
          icon={BedDouble}
          description="Capacidad total"
        />
        <StatsCard
          title="Disponibles"
          value={stats.available}
          icon={CheckCircle}
          variant="success"
          description="Listas para reservar"
        />
        <StatsCard
          title="Ocupadas"
          value={stats.occupied}
          icon={DoorOpen}
          variant="destructive"
          description={`${occupancyRate}% ocupación`}
        />
        <StatsCard
          title="En Limpieza"
          value={stats.cleaning}
          icon={Sparkles}
          variant="warning"
          description="Próximamente disponibles"
        />
      </div>

      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-foreground">
          Filtrar por estado:
        </label>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="available">Disponibles</SelectItem>
            <SelectItem value="occupied">Ocupadas</SelectItem>
            <SelectItem value="cleaning">En Limpieza</SelectItem>
            <SelectItem value="maintenance">Mantenimiento</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No hay habitaciones que coincidan con el filtro seleccionado.
          </p>
        </div>
      )}
    </div>
  );
}
