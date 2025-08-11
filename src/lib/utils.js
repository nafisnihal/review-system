import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Format date to a readable string
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  const timeString = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  if (isToday) return `Today, ${timeString}`;
  if (isYesterday) return `Yesterday, ${timeString}`;
  return (
    date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }) + `, ${timeString}`
  );
};

// Get rating color and text
export const getRatingInfo = (rating) => {
  if (rating >= 4)
    return {
      color: "bg-emerald-500",
      text: "Excellent",
      textColor: "text-emerald-700",
    };
  if (rating >= 3)
    return {
      color: "bg-amber-500",
      text: "Good",
      textColor: "text-amber-700",
    };
  return { color: "bg-red-500", text: "Poor", textColor: "text-red-700" };
};

// Generate initials from shop name
export const getInitials = (name) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};
