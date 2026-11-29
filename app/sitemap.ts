import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["","/activitati","/evenimente","/cinema-pentru-copii","/gratuit","/aniversari","/harta","/weekend","/evenimente-speciale","/pentru-furnizori"].map(path=>({url:"https://kidscityapp.ro"+path}));
}
