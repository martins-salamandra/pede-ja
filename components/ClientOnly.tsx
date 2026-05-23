"use client";

import { useState, useEffect } from "react";

export default function ClientOnly({ children }: { children: React.ReactNode }) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    // Você pode colocar um "Carregando..." aqui se quiser
    return null; 
  }

  return <>{children}</>;
}