import {
  AppWindow, BadgeDollarSign, Blocks, Cloud, Code2, Compass, FileSearch, GraduationCap,
  Headset, HeartHandshake, Languages, Layers, LifeBuoy, Lightbulb, MapPin,
  MessagesSquare, MousePointerClick, PenTool, Plug, Rocket, ShieldCheck,
  SlidersHorizontal, Smartphone, Sprout, TestTube2, TrendingUp, Users, Workflow, Wrench,
} from "lucide-react";
import type { DashboardVariant, Project } from "@/types";

export const services = [
  { key: "customSoftware", icon: Code2 },
  { key: "web", icon: AppWindow },
  { key: "mobile", icon: Smartphone },
  { key: "erp", icon: Blocks },
  { key: "automation", icon: Workflow },
  { key: "api", icon: Plug },
  { key: "cloud", icon: Cloud },
  { key: "consulting", icon: Compass },
  { key: "support", icon: Wrench },
] as const;

export const values = [
  { key: "innovation", icon: Lightbulb },
  { key: "reliability", icon: ShieldCheck },
  { key: "collaboration", icon: Users },
  { key: "commitment", icon: HeartHandshake },
  { key: "growing", icon: Sprout },
] as const;

export const reasons = [
  { key: "customized", icon: SlidersHorizontal },
  { key: "friendly", icon: MousePointerClick },
  { key: "secure", icon: ShieldCheck },
  { key: "scalable", icon: TrendingUp },
  { key: "local", icon: MapPin },
  { key: "support", icon: Headset },
  { key: "language", icon: Languages },
  { key: "currency", icon: BadgeDollarSign },
] as const;

export const processSteps = [
  { key: "consultation", icon: MessagesSquare },
  { key: "analysis", icon: FileSearch },
  { key: "design", icon: PenTool },
  { key: "development", icon: Layers },
  { key: "testing", icon: TestTube2 },
  { key: "deployment", icon: Rocket },
  { key: "training", icon: GraduationCap },
  { key: "maintenance", icon: LifeBuoy },
] as const;

// Commented-out tabs are hidden on the home page. Uncomment a line to show it again.
export const featuredTabs: { key: string; dashboard: DashboardVariant; solution: string }[] = [
  { key: "pos", dashboard: "pos", solution: "pos-retail" },
  // { key: "inventory", dashboard: "inventory", solution: "inventory-management" },
  // { key: "hr", dashboard: "hr", solution: "custom-software" },
  { key: "accounting", dashboard: "accounting", solution: "custom-software" },
  { key: "exchange", dashboard: "exchange", solution: "currency-exchange" },
  { key: "restaurant", dashboard: "restaurant", solution: "hotel-restaurant" },
  { key: "custom", dashboard: "custom", solution: "custom-software" },
];

export const faqKeys = ["cost", "timeline", "customization", "support", "security", "training", "hosting", "payment"] as const;

export const projectCategories = ["all", "web", "mobile", "business", "ecommerce", "custom"] as const;

/** SAMPLE projects. Replace with real work (and set isSample to false) when available. */
export const portfolioIsSample = true;
export const projects: Project[] = [
  { slug: "retail-pos", key: "retail", category: "business", image: "/images/portfolio/retail-pos.svg", stack: ["Next.js", "TypeScript", "PostgreSQL"] },
  { slug: "restaurant-ordering", key: "restaurant", category: "mobile", image: "/images/portfolio/restaurant-ordering.svg", stack: ["React Native", "Node.js", "PostgreSQL"] },
  { slug: "online-store", key: "store", category: "ecommerce", image: "/images/portfolio/online-store.svg", stack: ["Next.js", "Payment gateway", "Redis"] },
  { slug: "warehouse-portal", key: "warehouse", category: "web", image: "/images/portfolio/warehouse-portal.svg", stack: ["React", "NestJS", "MySQL"] },
  { slug: "school-admin", key: "school", category: "custom", image: "/images/portfolio/school-admin.svg", stack: ["Vue", "Laravel", "MySQL"] },
  { slug: "field-service", key: "field", category: "mobile", image: "/images/portfolio/field-service.svg", stack: ["Flutter", "Firebase"] },
];

export const articles = [
  { slug: "choosing-business-software", key: "choosing", date: "2026-12-01", minutes: 4 },
  { slug: "usd-and-khr-in-your-system", key: "currency", date: "2026-11-10", minutes: 3 },
  { slug: "moving-from-spreadsheets", key: "spreadsheets", date: "2026-10-15", minutes: 3 },
];
