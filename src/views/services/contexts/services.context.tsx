"use client";

import {
  ServiceType,
  ServiceCreateType,
} from "@/components/validation/services.schema";
import { createContext, useContext, useState } from "react";

type ServiceContextType = {
  services: ServiceType[];
  createService: (data: ServiceCreateType) => void;
  deleteService: (id: number) => void;
  updateService: (data: ServiceType) => void;
};

const ServiceContext = createContext<ServiceContextType | null>(null);

export function ServiceProvider({ children }: { children: React.ReactNode }) {
  const [services, setServices] = useState<ServiceType[]>([]);

  const createService = (data: ServiceCreateType) => {
    setServices((prev) => [...prev, { ...data, _id: Date.now() }]);
  };

  const deleteService = (id: number) => {
    setServices((prev) => prev.filter((item) => item._id !== id));
  };

  const updateService = (data: ServiceType) => {
    setServices((prev) =>
      prev.map((item) => (item._id === data._id ? { ...item, ...data } : item))
    );
  };

  return (
    <ServiceContext.Provider
      value={{ services, createService, deleteService, updateService }}
    >
      {children}
    </ServiceContext.Provider>
  );
}

export function useServiceContext() {
  const ctx = useContext(ServiceContext);
  if (!ctx)
    throw new Error("useServiceContext must be used inside ServiceProvider");
  return ctx;
}
