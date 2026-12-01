import {
  Briefcase,
  Clock,
  CloudSun,
  GraduationCap,
  Hand,
  Hash,
  HeartPulse,
  MapPin,
  Plane,
  ShoppingBag,
  Sunrise,
  UserRound,
  Users,
  UtensilsCrossed,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Hand,
  Hash,
  UserRound,
  Users,
  UtensilsCrossed,
  ShoppingBag,
  MapPin,
  Clock,
  Sunrise,
  CloudSun,
  HeartPulse,
  Plane,
  Briefcase,
  GraduationCap,
};

interface LessonIconProps {
  name: string;
  className?: string;
}

export function LessonIcon({ name, className }: LessonIconProps) {
  const Icon = icons[name] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}
