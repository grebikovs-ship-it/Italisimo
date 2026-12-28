import type { Metadata } from "next";
import { ContactsView } from "@/components/ContactsView";

export const metadata: Metadata = {
  title: "Kontakti",
  description:
    "Italissimo kontakti Rīgā: Baznīcas iela 27-29, tālrunis +371 26 564 867.",
};

export default function ContactsPage() {
  return <ContactsView />;
}
