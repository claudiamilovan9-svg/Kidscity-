import { pageSeo } from "@/lib/seo";
export const metadata = pageSeo("/harta");
import KidsCityMap from "@/components/kidscity-map";
export default function MapPage(){return <main className="listing-page"><KidsCityMap/></main>}
