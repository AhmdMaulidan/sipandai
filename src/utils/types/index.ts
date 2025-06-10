import type { Prisma } from '@prisma/client';
import { ReactNode } from 'react';

import 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: User
  }
}
export type Role = 'admin' | 'user' | 'auditor' | '';
export interface User {
  id: string;
  name: string | null;
  email: string;
  emailVerified: Date | null;
  image: string | null;
  accounts: Account[];
  role: Role;
  password?: string | null; // Optional to reflect it might not always be selected
  comment: VillageComment[];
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
 * Represents a comment made by a user.
 */
export interface VillageComment {
  id: string;
  text: string;
  userId: string;
  user: User;
  createdAt: Date;
}

/**
 * Corresponds to the `Village` model in your Prisma schema.
 * Represents a village (Desa).
 */
export interface Village {
  id: string;
  villageName: string;
  slug: string;
  subDistrict: string | null; // Kecamatan
  regency: string | null;     // Kabupaten
  province: string | null;    // Provinsi
  createdAt: Date;
  updatedAt: Date;
  budgetPeriods: BudgetPeriod[];
}

/**
 * Corresponds to the `BudgetPeriod` model in your Prisma schema.
 * Defines a specific budgeting period for a village (e.g., "APBD 2023").
 */
export interface BudgetPeriod {
  id: string;
  villageId: string;
  village: Village;
  periodName: string;
  year: number;
  month: number | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  budgetItems: BudgetItem[];
}

/**
 * Corresponds to the `BudgetCategory` model in your Prisma schema.
 * Defines hierarchical budget categories (e.g., "Pendapatan", "Belanja").
 */
export interface BudgetCategory {
  id: string;
  code: string;
  name: string;
  parentCode: string | null;
  level: number;
  isParent: boolean;
  createdAt: Date;
  updatedAt: Date;
  budgetItems: BudgetItem[];
}


export interface BudgetItem {
  id: string;
  budgetPeriodId: string;
  budgetPeriod: BudgetPeriod;
  categoryId: string;
  category: BudgetCategory;
  orderNumber: number;
  actionCode: string | null;
  itemCode: string | null;
  description: string;
  /**
   * Use Prisma.Decimal for precision. It's a string-based representation
   * of a decimal number to avoid floating-point errors.
   */
  budgetAmount: Prisma.Decimal;
  /**
   * Use Prisma.Decimal for precision.
   */
  realization: Prisma.Decimal;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface DropdownProps {
  dateValue: string;
  children: ReactNode;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}