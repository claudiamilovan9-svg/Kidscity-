import ThemeGuide from "@/components/theme-guide";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo("/activitati/arta");
export const dynamic = "force-dynamic";
export default function Page() { return <ThemeGuide theme="arta"/>; }
