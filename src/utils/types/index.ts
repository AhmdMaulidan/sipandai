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
// Define types for the budget data structure
interface BudgetItem {
  id: string;
  orderNumber: number;
  itemCode: string | null;
  description: string;
  budgetAmount: number;
  realization: number;
  mainCategory: {
    id: string;
    code: string;
    name: string;
  };
  subCategory?: {
    id: string;
    code: string;
    name: string;
  } | null;
}

interface BudgetPeriod {
  id: string;
  periodName: string;
  year: number;
  month: number | null;
  isActive: boolean;
  budgetItems: BudgetItem[];
}

interface BudgetSection {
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