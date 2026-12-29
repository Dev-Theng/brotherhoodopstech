import {
  Banknote, Boxes, Code2, Pill, ShoppingBag, ShoppingCart, Truck, UtensilsCrossed,
} from "lucide-react";
import type { Solution } from "@/types";

export const solutions: Solution[] = [
  {
    slug: "currency-exchange", key: "exchange", icon: Banknote, dashboard: "exchange",
    features: ["dashboard", "exchangeRates", "exchangeTransactions", "customers", "multiCurrency", "cashDrawer", "multiBranch", "roles", "receipts", "export", "reports", "audit", "telegram"],
    related: ["pos-retail", "custom-software", "inventory-management"],
  },
  {
    slug: "hotel-restaurant", key: "restaurant", icon: UtensilsCrossed, dashboard: "restaurant",
    features: ["dashboard", "tables", "kitchen", "roomBooking", "sales", "inventory", "suppliers", "multiCurrency", "multiBranch", "roles", "receipts", "reports", "telegram"],
    related: ["pos-retail", "inventory-management", "currency-exchange"],
  },
  {
    slug: "pos-retail", key: "pos", icon: ShoppingCart, dashboard: "pos",
    features: ["dashboard", "sales", "purchases", "customers", "suppliers", "inventory", "barcode", "receipts", "multiCurrency", "multiBranch", "roles", "export", "reports", "audit", "telegram"],
    related: ["inventory-management", "ecommerce", "hotel-restaurant"],
  },
  {
    slug: "pharmacy-medical", key: "pharmacy", icon: Pill, dashboard: "pharmacy",
    features: ["dashboard", "expiry", "sales", "purchases", "suppliers", "customers", "inventory", "barcode", "receipts", "multiCurrency", "roles", "export", "reports", "audit", "telegram"],
    related: ["pos-retail", "inventory-management", "logistics-warehouse"],
  },
  {
    slug: "ecommerce", key: "ecommerce", icon: ShoppingBag, dashboard: "ecommerce",
    features: ["dashboard", "catalog", "onlineOrders", "payments", "delivery", "customers", "inventory", "multiCurrency", "roles", "export", "reports", "telegram"],
    related: ["pos-retail", "logistics-warehouse", "custom-software"],
  },
  {
    slug: "logistics-warehouse", key: "logistics", icon: Truck, dashboard: "logistics",
    features: ["dashboard", "shipments", "warehouseLocations", "purchases", "suppliers", "inventory", "barcode", "multiBranch", "roles", "export", "reports", "audit", "telegram"],
    related: ["inventory-management", "ecommerce", "custom-software"],
  },
  {
    slug: "inventory-management", key: "inventory", icon: Boxes, dashboard: "inventory",
    features: ["dashboard", "inventory", "stockAlerts", "purchases", "suppliers", "barcode", "multiBranch", "roles", "export", "reports", "audit", "telegram"],
    related: ["pos-retail", "logistics-warehouse", "pharmacy-medical"],
  },
  {
    slug: "custom-software", key: "custom", icon: Code2, dashboard: "custom",
    features: ["discovery", "workflows", "integrations", "dashboard", "roles", "multiCurrency", "multiBranch", "export", "reports", "audit", "telegram"],
    related: ["pos-retail", "inventory-management", "logistics-warehouse"],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
export const solutionSlugs = solutions.map((s) => s.slug);
