import { pageSeo } from "@/lib/seo";
import type { ReactNode } from "react";

export const metadata = pageSeo("/scoala/pregatitoare");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
