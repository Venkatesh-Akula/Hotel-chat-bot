"use client";

import type { FC } from "react";
import { Button } from "@/components/ui/button";
import {
  CombIcon,
  DentalKitIcon,
  HairDryerIcon,
  IronIcon,
  ShavingKitIcon,
  SlippersIcon,
  ToiletRollIcon,
  TowelIcon,
} from "@/components/icons";
import { GlassWater, Wifi } from "lucide-react";

interface QuickRequestsProps {
  onQuickRequest: (request: string) => void;
  isLoading: boolean;
}

const requests = [
  { label: "Wi-Fi", icon: Wifi },
  { label: "Towels", icon: TowelIcon },
  { label: "Dental Kit", icon: DentalKitIcon },
  { label: "Slippers", icon: SlippersIcon },
  { label: "Comb", icon: CombIcon },
  { label: "Shaving Kit", icon: ShavingKitIcon },
  { label: "Toilet Roll", icon: ToiletRollIcon },
  { label: "Hair Dryer", icon: HairDryerIcon },
  { label: "Water Bottle", icon: GlassWater },
  { label: "Iron & Board", icon: IronIcon },
];

const QuickRequests: FC<QuickRequestsProps> = ({ onQuickRequest, isLoading }) => {
  return (
    <div className="p-4 border-t">
      <p className="text-sm font-medium text-center text-muted-foreground mb-4">
        Or make a quick request
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {requests.map(({ label, icon: Icon }) => (
          <Button
            key={label}
            variant="outline"
            className="h-auto flex-col gap-2 py-3 bg-white hover:bg-secondary/80 shadow-sm border rounded-lg"
            onClick={() => onQuickRequest(label)}
            disabled={isLoading}
          >
            <Icon className="h-6 w-6 text-accent" />
            <span className="text-xs text-center font-medium">{label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickRequests;
