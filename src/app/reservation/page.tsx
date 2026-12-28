import type { Metadata } from "next";
import { ReservationView } from "@/components/ReservationView";

export const metadata: Metadata = {
  title: "Rezervācija",
  description: "Rezervējiet galdu restorānā Italissimo Rīgā.",
};

export default function ReservationPage() {
  return <ReservationView />;
}
