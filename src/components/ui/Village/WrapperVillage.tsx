// src/components/ui/Village/WrapperVillage.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type WrapperVillageContextType = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const WrapperVillageContext = createContext<WrapperVillageContextType | null>(
  null,
);

export function WrapperVillageProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState("anggaran");

  return (
    <WrapperVillageContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </WrapperVillageContext.Provider>
  );
}

export function useWrapperVillage() {
  const context = useContext(WrapperVillageContext);
  if (!context) {
    throw new Error(
      "useWrapperVillage must be used within WrapperVillageProvider",
    );
  }
  return context;
}
