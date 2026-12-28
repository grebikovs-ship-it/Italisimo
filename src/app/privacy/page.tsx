import type { Metadata } from "next";
import { PrivacyView } from "@/components/PrivacyView";

export const metadata: Metadata = {
  title: "Privātuma politika",
  description: "Italissimo privātuma politika.",
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
