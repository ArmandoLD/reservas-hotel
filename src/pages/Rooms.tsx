import { useState } from "react";
import { RoomCard } from "@/components/RoomCard";
import { Button } from "@/components/ui/button";
import { Plus, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Room, RoomStatus } from "@/types/room";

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

export default function Rooms() {
  const [rooms] = useState<Room[]>(mockRooms);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterFloor, setFilterFloor] = useState<string>("all");

  const filteredRooms = rooms.filter((room) => {
    const statusMatch = filterStatus === "all" || room.status === filterStatus;
    const floorMatch = filterFloor === "all" || room.floor.toString() === filterFloor;
    return statusMatch && floorMatch;
  });

  const floors = Array.from(new Set(rooms.map((r) => r.floor))).sort();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Habitaciones</h1>
          <p className="text-muted-foreground mt-2">
            Gestión completa de todas las habitaciones del hotel
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Agregar Habitación
        </Button>
      </div>

      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Filtros:</span>
        </div>

        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los estados</SelectItem>
            <SelectItem value="available">Disponibles</SelectItem>
            <SelectItem value="occupied">Ocupadas</SelectItem>
            <SelectItem value="cleaning">En Limpieza</SelectItem>
            <SelectItem value="maintenance">Mantenimiento</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterFloor} onValueChange={setFilterFloor}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Piso" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los pisos</SelectItem>
            {floors.map((floor) => (
              <SelectItem key={floor} value={floor.toString()}>
                Piso {floor}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(filterStatus !== "all" || filterFloor !== "all") && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setFilterStatus("all");
              setFilterFloor("all");
            }}
          >
            Limpiar filtros
          </Button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <div className="text-center py-12 bg-card rounded-lg border-2 border-dashed border-border">
          <p className="text-muted-foreground text-lg">
            No hay habitaciones que coincidan con los filtros seleccionados.
          </p>
        </div>
      )}

      <div className="mt-8 p-6 bg-card rounded-lg border border-border shadow-soft">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Resumen de Habitaciones
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-2xl font-bold text-foreground">{rooms.length}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Disponibles</p>
            <p className="text-2xl font-bold text-success">
              {rooms.filter((r) => r.status === "available").length}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Ocupadas</p>
            <p className="text-2xl font-bold text-destructive">
              {rooms.filter((r) => r.status === "occupied").length}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">En proceso</p>
            <p className="text-2xl font-bold text-warning">
              {rooms.filter((r) => r.status === "cleaning" || r.status === "maintenance").length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
