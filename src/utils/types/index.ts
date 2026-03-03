import type { Prisma } from "@prisma/client";
import { ReactNode } from "react";

import "next-auth";

declare module "next-auth" {
  interface Session {
    user: User;
  }
}

export type Role = "admin" | "user" | "auditor" | "";

export interface User {
  id: string;
  name: string | null;
  email: string;
  emailVerified: Date | null;
  image: string | null;
  accounts: Account[];
  role: Role;
  password?: string | null;
  comment: VillageComment[];
  village: string[]; // Added to match schema
  createdAt: Date;
  updatedAt: Date;
}

export interface Account {
  userId: string;
  type: string;
  provider: string;
  providerAccountId: string;
  refresh_token: string | null;
  access_token: string | null;
  expires_at: number | null;
  token_type: string | null;
  scope: string | null;
  id_token: string | null;
  session_state: string | null;
  createdAt: Date;
  updatedAt: Date;
  user: User;
}

/**
 * Corresponds to the `VillageComment` model in your Prisma schema.
 */
export interface VillageComment {
  id: string;
  text: string;
  userId: string;
  user: User;
  VillageSlug: string; // Added to match schema
  Village: Village; // Added to match schema
  createdAt: Date;
}

/**
 * Corresponds to the `Village` model in your Prisma schema.
 */
export interface Village {
  id: string;
  villageName: string;
  slug: string;
  subDistrict: string | null;
  regency: string | null;
  province: string | null;
  comment: VillageComment[]; // Added to match schema
  budgetPeriods: BudgetPeriod[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Corresponds to the `BudgetPeriod` model in your Prisma schema.
 */
export interface BudgetPeriod {
  id: string;
  villageId: string; // Added to match schema
  village: Village; // Added to match schema
  periodName: string;
  year: number;
  semester: number | null;
  isActive: boolean;
  budgetItems: BudgetItem[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Corresponds to the `MainCategory` model in your Prisma schema.
 */
export interface MainCategory {
  id: string;
  code: string;
  name: string;
  description: string | null;
  orderNumber: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  subCategories: SubCategory[];
  budgetItems: BudgetItem[];
}

/**
 * Corresponds to the `SubCategory` model in your Prisma schema.
 */
export interface SubCategory {
  id: string;
  code: string;
  name: string;
  description: string | null;
  mainCategoryId: string;
  mainCategory: MainCategory;
  orderNumber: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  budgetItems: BudgetItem[];
}

/**
 * Corresponds to the `BudgetItem` model in your Prisma schema.
 */
export interface BudgetItem {
  id: string;
  budgetPeriodId: string; // Added to match schema
  budgetPeriod: BudgetPeriod; // Added to match schema
  mainCategoryId: string; // Added to match schema
  mainCategory: MainCategory; // Updated to use MainCategory interface
  subCategoryId: string | null; // Added to match schema
  subCategory: SubCategory | null; // Updated to use SubCategory interface
  orderNumber: number;
  actionCode: string | null; // Added to match schema
  itemCode: string | null;
  description: string;
  budgetAmount: number; // Prisma's Decimal is represented as number in JS/TS
  realization: number; // Prisma's Decimal is represented as number in JS/TS
  notes: string | null; // Added to match schema
  createdAt: Date;
  updatedAt: Date;
}
export interface BudgetSection {
  no: string;
  title: string;
  data?: {
    kode: string;
    uraian: string;
    anggaran: string;
    realisasi: string;
    persen: string;
  }[];
  total?: {
    summary: string;
    anggaran: string;
    realisasi: string;
    persen: string;
  };
}

export interface DropdownProps {
  dateValue: string;
  children: ReactNode;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}
