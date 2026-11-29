export const metadata = {"title":"Activități și cursuri pentru copii în Timișoara | KidsCity","description":"Explorează cursuri, sport, artă, muzică și activități pentru copii în Timișoara și împrejurimi.","alternates":{"canonical":"https://kidscityapp.ro/activitati"}};
import ActivityDirectory from "@/components/activity-directory";

export default function ActivitiesPage() {
  return (
    <main className="listing-page">
      <ActivityDirectory />
    </main>
  );
}
