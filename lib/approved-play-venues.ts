// Explicit written publication consent from the venues. Consent is not a
// guarantee of current opening hours, prices, age limits or availability.
export type ApprovedVenuePhoto = { file: string; alt: string; width: number; height: number };
export type ApprovedPlayVenue = {
  rank: number;
  date: string;
  photos: ApprovedVenuePhoto[];
  photoCredit: string;
};
const venues: Record<string, ApprovedPlayVenue> = {
  "animus-arena": {
    rank: 2, date: "11.12.2026",
    photos: [
      { file: "animus-led-arena.webp", alt: "Arena de jocuri interactive pe podea LED ANIMUS Arena", width: 884, height: 1200 },
      { file: "animus-led-floor.webp", alt: "Podeaua LED interactivă ANIMUS Arena", width: 1200, height: 800 },
      { file: "animus-lounge-5.webp", alt: "Canapele și fotolii în zona de relaxare ANIMUS Arena", width: 1080, height: 811 },
      { file: "animus-lounge-4.webp", alt: "Masă și perne în zona de socializare ANIMUS Arena", width: 1080, height: 811 },
    ],
    photoCredit: "Fotografii furnizate de ANIMUS Arena",
  },
  "roller-dreams-dumbravita": {
    rank: 1, date: "14.12.2026",
    photos: [
      { file: "roller-dreams-neon.webp", alt: "Decorul luminos cu neon din Roller Dreams Dumbrăvița", width: 1100, height: 620 },
      { file: "roller-dreams-discoteca.webp", alt: "Globul disco și luminile din Roller Dreams Dumbrăvița", width: 1100, height: 561 },
      { file: "roller-dreams-pardoseala.webp", alt: "Detaliu al pardoselii pistei de patinaj Roller Dreams Dumbrăvița", width: 1100, height: 539 },
    ],
    photoCredit: "Fotografii furnizate de Roller Dreams · detalii decupate pentru a exclude persoanele",
  },
};
export const getApprovedPlayVenue = (providerSlug: string): ApprovedPlayVenue | undefined => venues[providerSlug];
export const approvedPlayRank = (providerSlug: string) => getApprovedPlayVenue(providerSlug)?.rank ?? 0;
// Indoor family leisure alternative, not a conventional playground; include only
// the main recreational activity, not its separate birthday listing.
export const isRelatedIndoorPlay = (activitySlug: string) => activitySlug === "roller-dreams-dumbravita";
