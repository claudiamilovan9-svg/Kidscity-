import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["","/activitati","/locuri-de-joaca","/evenimente","/cinema-pentru-copii","/gratuit","/aniversari","/harta","/weekend","/evenimente-speciale","/pentru-furnizori"].map(path=>({url:"https://kidscityapp.ro"+path}));
}
