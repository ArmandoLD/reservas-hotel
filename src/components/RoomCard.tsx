import { BedDouble, Users, Wrench, Sparkles, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Room } from "@/types/room";
import { cn } from "@/lib/utils";

interface RoomCardProps {
  room: Room;
  onClick?: () => void;
}

const statusConfig = {
  available: {
    label: "Disponible",
    color: "bg-success text-success-foreground",
    icon: CheckCircle,
    gradient: "bg-gradient-success",
  },
  occupied: {
    label: "Ocupada",
    color: "bg-destructive text-destructive-foreground",
    icon: BedDouble,
    gradient: "bg-destructive",
  },
  cleaning: {
    label: "En Limpieza",
    color: "bg-warning text-warning-foreground",
    icon: Sparkles,
    gradient: "bg-gradient-warning",
  },
  maintenance: {
    label: "Mantenimiento",
    color: "bg-muted-foreground text-card",
    icon: Wrench,
    gradient: "bg-muted-foreground",
  },
};

export function RoomCard({ room, onClick }: RoomCardProps) {
  const config = statusConfig[room.status];
  const StatusIcon = config.icon;

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-300 hover:shadow-medium hover:-translate-y-1",
        "border-2 hover:border-primary/50"
      )}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-card-foreground">
              {room.number}
            </h3>
            <p className="text-sm text-muted-foreground">{room.type}</p>
          </div>
          <Badge className={cn(config.color, "flex items-center gap-1")}>
            <StatusIcon className="h-3 w-3" />
            {config.label}
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{room.capacity} personas</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium">Piso {room.floor}</span>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-lg font-semibold text-primary">
              ${room.price} / noche
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
