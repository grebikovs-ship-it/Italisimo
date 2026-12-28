import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuView } from "@/components/MenuView";

export const metadata: Metadata = {
  title: "Ēdienkarte",
  description: "Italissimo ēdienkarte Rīgā: kategorijas, ēdieni un cenas.",
};

export default function MenuPage() {
  return (
    <Suspense>
      <MenuView />
    </Suspense>
  );
}
