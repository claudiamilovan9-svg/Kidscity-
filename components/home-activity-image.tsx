import type { HomeActivityCategory } from "@/lib/home-activities";
import {getHomeCategory} from "@/lib/home-activities";
const positions:Record<HomeActivityCategory,string>={arta:"0% 0%",stiinta:"100% 0%",miscare:"0% 100%",invatare:"100% 100%"};
export default function HomeActivityImage({category}:{category:HomeActivityCategory}){
  return <div role="img" aria-label={`Imagine ilustrativă pentru categoria ${getHomeCategory(category)?.label}`} className="home-activity-image" style={{backgroundPosition:positions[category]}}/>;
}
