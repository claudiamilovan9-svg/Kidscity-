import Image from "next/image";
import type { ApprovedPlayVenue } from "@/lib/approved-play-venues";

export default function ApprovedVenueGallery({ venue, coverOnly = false }: { venue: ApprovedPlayVenue; coverOnly?: boolean }) {
  const photos = coverOnly ? venue.photos.slice(0, 1) : venue.photos;
  return <figure style={{margin:0,background:"#f7f3ff"}}>
    <div style={{display:"grid",gridTemplateColumns:coverOnly?"1fr":"repeat(auto-fit,minmax(min(100%,250px),1fr))",gap:8}}>
      {photos.map(photo=><a key={photo.file} href={`/images/playgrounds/${photo.file}`} target="_blank" rel="noopener noreferrer" aria-label={photo.alt}>
        <div style={{position:"relative",width:"100%",aspectRatio:"16 / 9",overflow:"hidden"}}>
          <Image src={`/images/playgrounds/${photo.file}`} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, 360px" style={{objectFit:"contain"}}/>
        </div>
      </a>)}
    </div>
    <figcaption style={{padding:"7px 12px",fontSize:12,lineHeight:1.4,color:"#59466d"}}>{venue.photoCredit}</figcaption>
  </figure>;
}
