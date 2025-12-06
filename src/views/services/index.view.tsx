"use client";

import { ServicesList } from "./_components/list";
import { ServiceProvider } from "./contexts/services.context";

export function ServicesListView() {
  return (
    <div className="container mx-auto px-4 my-10">
      <ServiceProvider>
        <ServicesList />
      </ServiceProvider>
    </div>
  );
}
