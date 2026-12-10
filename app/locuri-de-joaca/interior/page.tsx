import ThemeGuide from "@/components/theme-guide";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo("/locuri-de-joaca/interior");
export const dynamic = "force-dynamic";
export default function Page() { return <ThemeGuide theme="interior"/>; }
