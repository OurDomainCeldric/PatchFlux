import type { ReactNode } from "react";
import "./tarot.css";

export default function TarotLayout({ children }: { children: ReactNode }) {
  return <html lang="de"><body>{children}</body></html>;
}
