export type HeroCardIconName =
  | "Layers"
  | "Smartphone"
  | "CalendarCheck"
  | "ChartColumn"
  | "MousePointerClick"
  | "BedDouble"
  | "Laptop";

export interface HeroCardConfig {
  id: string;
  label: string;
  icon: HeroCardIconName;
  /** Percentage centre X on the 74:61 stage */
  x: number;
  /** Percentage centre Y on the 74:61 stage */
  y: number;
  /** Subtle tilt angle toward the centre (degrees) */
  angle: number;
}

export const HERO_CENTER = {
  x: 49,
  y: 54,
} as const;

/**
 * Ordered clockwise starting at 12 o'clock.
 */
export const HERO_CARDS: HeroCardConfig[] = [
  {
    id: "channel-manager",
    label: "Channel Manager",
    icon: "Layers",
    x: 51,
    y: 11,
    angle: 0,
  },
  {
    id: "mobile-app",
    label: "Mobile App",
    icon: "Smartphone",
    x: 85,
    y: 25,
    angle: 3,
  },
  {
    id: "reservation-management",
    label: "Reservation Management",
    icon: "CalendarCheck",
    x: 90,
    y: 58,
    angle: 2,
  },
  {
    id: "reporting-analytics",
    label: "Reporting & Analytics",
    icon: "ChartColumn",
    x: 70,
    y: 89,
    angle: -2,
  },
  {
    id: "booking-engine",
    label: "Booking Engine",
    icon: "MousePointerClick",
    x: 18,
    y: 87,
    angle: 2,
  },
  {
    id: "inventory-management",
    label: "Inventory Management",
    icon: "BedDouble",
    x: 10,
    y: 57,
    angle: -2,
  },
  {
    id: "website",
    label: "Website",
    icon: "Laptop",
    x: 15,
    y: 26,
    angle: -3,
  },
];
