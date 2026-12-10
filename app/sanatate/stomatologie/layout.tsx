import { pageSeo } from "@/lib/seo";
import type { ReactNode } from "react";

export const metadata = pageSeo("/sanatate/stomatologie");

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
