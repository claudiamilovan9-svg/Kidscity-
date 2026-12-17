// Publication permission from the venues, confirmed by email or by the KidsCity owner. Consent is not a
// guarantee of current opening hours, prices, age limits or availability.
export type ApprovedVenuePhoto = { file: string; alt: string; width: number; height: number; sourceUrl?: string };
export type ApprovedPlayVenue = {
  date?: string;
  photos: ApprovedVenuePhoto[];
  photoCredit: string;
};
const venues: Record<string, ApprovedPlayVenue> = {
  // 17.12.2026: the KidsCity owner confirmed that authorization was received
  // outside email. The venue's actual authorization date was not provided.
  "magic-town": {
    photos: [
      { file: "IMG_0698-scaled.jpg", alt: "Căsuța de turtă dulce din spațiul de joacă Magic Town", width: 1200, height: 900, sourceUrl: "https://www.magic-town.ro/wp-content/uploads/2022/05/IMG_0698-scaled.jpg" },
      { file: "IMG_0692-scaled.jpg", alt: "Zona Block House de la Magic Town", width: 1200, height: 900, sourceUrl: "https://www.magic-town.ro/wp-content/uploads/2022/05/IMG_0692-scaled.jpg" },
      { file: "IMG_0689-scaled.jpg", alt: "Zona de luat masa la Magic Town", width: 1200, height: 900, sourceUrl: "https://www.magic-town.ro/wp-content/uploads/2022/05/IMG_0689-scaled.jpg" },
    ],
    photoCredit: "Fotografii reale · sursa: site-ul oficial Magic Town",
  },
  "animus-arena": {
    date: "11.12.2026",
    photos: [
      { file: "animus-led-arena.webp", alt: "Arena de jocuri interactive pe podea LED ANIMUS Arena", width: 884, height: 1200 },
      { file: "animus-led-floor.webp", alt: "Podeaua LED interactivă ANIMUS Arena", width: 1200, height: 800 },
      { file: "animus-lounge-5.webp", alt: "Canapele și fotolii în zona de relaxare ANIMUS Arena", width: 1080, height: 811 },
      { file: "animus-lounge-4.webp", alt: "Masă și perne în zona de socializare ANIMUS Arena", width: 1080, height: 811 },
    ],
    photoCredit: "Fotografii furnizate de ANIMUS Arena",
  },
  "roller-dreams-dumbravita": {
    date: "14.12.2026",
    photos: [
      { file: "roller-dreams-neon.webp", alt: "Decorul luminos cu neon din Roller Dreams Dumbrăvița", width: 1100, height: 620 },
      { file: "roller-dreams-discoteca.webp", alt: "Globul disco și luminile din Roller Dreams Dumbrăvița", width: 1100, height: 561 },
      { file: "roller-dreams-pardoseala.webp", alt: "Detaliu al pardoselii pistei de patinaj Roller Dreams Dumbrăvița", width: 1100, height: 539 },
    ],
    photoCredit: "Fotografii furnizate de Roller Dreams · detalii decupate pentru a exclude persoanele",
  },
};
export const venuePhotoSrc = (photo: ApprovedVenuePhoto) => photo.sourceUrl ?? `/images/playgrounds/${photo.file}`;
export const getApprovedPlayVenue = (providerSlug: string): ApprovedPlayVenue | undefined => venues[providerSlug];
// Editorial priority is independent of permission to republish photos.
const listingRanks: Record<string, number> = {
  "magic-town": 3,
  "roller-dreams-dumbravita": 2,
  "animus-arena": 1,
};
export const playListingRank = (providerSlug: string) => listingRanks[providerSlug] ?? 0;
// Original source links retained for attribution and full-size viewing.
export const magicTownOfficialPhotos = {
  gallery: "https://www.magic-town.ro/galerie/",
  photos: [
    { label: "Căsuța de turtă dulce", url: "https://www.magic-town.ro/wp-content/uploads/2022/05/IMG_0698-scaled.jpg" },
    { label: "Zona de luat masa", url: "https://www.magic-town.ro/wp-content/uploads/2022/05/IMG_0689-scaled.jpg" },
    { label: "Block House", url: "https://www.magic-town.ro/wp-content/uploads/2022/05/IMG_0692-scaled.jpg" },
  ],
};
export const getOfficialPlayGallery = (providerSlug: string) => providerSlug === "magic-town" ? magicTownOfficialPhotos : undefined;
// Indoor family leisure alternative, not a conventional playground; include only
// the main recreational activity, not its separate birthday listing.
export const isRelatedIndoorPlay = (activitySlug: string) => activitySlug === "roller-dreams-dumbravita";
