import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getBatteryLevel(battery: number): 'high' | 'medium' | 'low' {
  if (battery >= 70) return 'high';
  if (battery >= 30) return 'medium';
  return 'low';
}

export function getBatteryColor(battery: number): string {
  if (battery >= 70) return 'bg-green-500';
  if (battery >= 30) return 'bg-yellow-500';
  return 'bg-red-500';
}

export function formatCoordinates(lat: number, lng: number): string {
  return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
}