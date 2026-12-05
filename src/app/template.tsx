"use client";
import { useEffect, useState } from "react";
import { Scenes } from "@/components/fx";

let visited = false;

export default function Template({ children }: { children: React.ReactNode }) {
  // Der Vorhang läuft nur bei Seitenwechseln, nie beim ersten Laden.
  const [curtain] = useState(() => typeof window !== "undefined" && visited);
  useEffect(() => { visited = true; }, []);
  return <>{curtain && <div className="curtain" aria-hidden />}{children}<Scenes /></>;
}
