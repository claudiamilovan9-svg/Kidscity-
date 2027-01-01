import type { Metadata } from "next";
import type { ReactNode } from "react";

// Utility/account pages are accessible but not intended for public search results.
export const metadata: Metadata = { title: "Înscriere furnizor | KidsCity", robots: { index: false, follow: true } };
export default function Layout({ children }: { children: ReactNode }) { return children; }
