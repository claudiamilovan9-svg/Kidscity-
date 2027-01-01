import { pageSeo } from "@/lib/seo";
export const metadata = pageSeo("/activitati");
import { ThemeLinks } from "@/components/theme-guide";
import ActivityDirectory from "@/components/activity-directory";

export default function ActivitiesPage() {
  return (
    <main className="listing-page">
      <ActivityDirectory primary />
      <ThemeLinks parent="/activitati"/>
    </main>
  );
}
