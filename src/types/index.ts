import type { LucideIcon } from "lucide-react";

export type DashboardVariant =
  | "exchange" | "restaurant" | "pos" | "pharmacy" | "ecommerce"
  | "logistics" | "inventory" | "custom" | "hr" | "accounting";

export type Solution = {
  slug: string;
  /** Key under `solutions.items` in messages/*.json */
  key: string;
  icon: LucideIcon;
  dashboard: DashboardVariant;
  /** Keys under `features` in messages/*.json. Remove any your product does not offer. */
  features: string[];
  related: string[];
};

export type ProjectCategory = "web" | "mobile" | "business" | "ecommerce" | "custom";

export type Project = {
  slug: string;
  key: string;
  category: ProjectCategory;
  image: string;
  stack: string[];
};
