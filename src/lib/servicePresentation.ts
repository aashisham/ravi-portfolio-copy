/**
 * Shared presentation logic for service cards — kept out of the DB so the
 * homepage and the Services page render identical icons + tint rotation.
 */
import {
  Brain,
  Smile,
  CloudRain,
  Shield,
  Activity,
  HeartPulse,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

/** Map the `icon` column (a lucide icon name) to a component. */
export const SERVICE_ICONS: Record<string, LucideIcon> = {
  Brain,
  Smile,
  CloudRain,
  Shield,
  Activity,
  HeartPulse,
};

/** Fallback icon when a service has no (or an unknown) icon name. */
export const SERVICE_FALLBACK_ICON = Sparkles;

/** Resolve a service's icon component, falling back gracefully. */
export function serviceIcon(name: string | null | undefined): LucideIcon {
  return (name && SERVICE_ICONS[name]) || SERVICE_FALLBACK_ICON;
}

/**
 * Rotating watercolor palette (green / blue / pink) — applied by card index
 * so cards keep their variety without storing presentation in the DB.
 * These are the exact tints used on the homepage Clinical Services cards.
 */
export const SERVICE_TINTS = [
  { bg: 'bg-[#E8EFE8]', iconColor: 'text-[#5A8A5E]' },
  { bg: 'bg-[#DEEAF1]', iconColor: 'text-[#4A7A8F]' },
  { bg: 'bg-[#F5E2E8]', iconColor: 'text-[#A0607A]' },
];

/** Tint for the card at a given index (wraps every 3 cards). */
export function serviceTint(index: number) {
  return SERVICE_TINTS[index % SERVICE_TINTS.length];
}
