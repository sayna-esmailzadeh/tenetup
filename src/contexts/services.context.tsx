"use client";

import {
  servicesSchema,
  ServiceType,
} from "@/components/validation/services.schema";
import { createContext, useContext, useState } from "react";
import { z } from "zod";

type Service = z.infer<typeof servicesSchema>;

type ServiceContextType = {
  services: ServiceType[];
  createService: (data: Service) => void;
  deleteService: (id: number) => void;
};

const ServiceContext = createContext<ServiceContextType | null>(null);

export function ServiceProvider({ children }: { children: React.ReactNode }) {
  const [services, setServices] = useState<ServiceType[]>([]);

  const createService = (data: Service) => {
    setServices((prev) => [...prev, { ...data, _id: Date.now() }]);
  };

  const deleteService = (id: number) => {
    setServices((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <ServiceContext.Provider value={{ services, createService, deleteService }}>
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
