import type { Metadata } from "next";
import { TarotExperience } from "@/components/TarotExperience";

export const metadata: Metadata = {
  title: "Das stille Orakel",
  description: "Ein Augenblick für dich: Ziehe eine Tarotkarte und entdecke ihre Bedeutung.",
  robots: { index: false, follow: false },
};

export default function TarotPage() {
  return <TarotExperience />;
}
