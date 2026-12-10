export type HomeActivityCategory = "arta" | "stiinta" | "miscare" | "invatare";
export type HomeActivityAge = "2-3-ani" | "4-6-ani" | "7-9-ani" | "10-12-ani";
export type HomeActivity = {category: HomeActivityCategory; age: HomeActivityAge; slug:string; title:string; minutes:number; tags:string[]; cost:number; materials:string[]; steps:string[]; benefit:string; safety?:string};
export const homeActivityCategories = [
  {
    "id": "arta",
    "label": "Artă și creativitate",
    "icon": "🎨",
    "intro": "Colaje, desen, pictură și proiecte simple cu materiale pe care le ai deja acasă."
  },
  {
    "id": "stiinta",
    "label": "Micii cercetători",
    "icon": "🔎",
    "intro": "Observații și experimente blânde cu hârtie, apă, lumină sau obiecte obișnuite — fără substanțe periculoase."
  },
  {
    "id": "miscare",
    "label": "Jocuri și mișcare",
    "icon": "🤸",
    "intro": "Jocuri de coordonare și mișcare adaptate spațiului disponibil, fără sărituri pe mobilier."
  },
  {
    "id": "invatare",
    "label": "Învățăm prin joacă",
    "icon": "🧩",
    "intro": "Idei de logică, limbaj, observație, matematică și imaginație, în ritmul copilului."
  }
] as const;
export const homeActivityAges = [
  {
    "id": "2-3-ani",
    "label": "2–3 ani",
    "icon": "🧸",
    "intro": "Activități scurte, cu obiecte mari și adultul aproape, adaptate atenției și motricității copilului."
  },
  {
    "id": "4-6-ani",
    "label": "4–6 ani",
    "icon": "🌈",
    "intro": "Jocuri, proiecte creative și mici descoperiri pentru preșcolari, cu sprijinul unui adult."
  },
  {
    "id": "7-9-ani",
    "label": "7–9 ani",
    "icon": "🎒",
    "intro": "Provocări creative, observații și jocuri de logică pentru școlari."
  },
  {
    "id": "10-12-ani",
    "label": "10–12 ani",
    "icon": "🚀",
    "intro": "Proiecte de construcție, design, strategie și explorare pentru copiii mai mari."
  }
] as const;
export const homeActivityMaterials = ["Apă","Culori și desen","Fără materiale","Hârtie și carton","Obiecte de acasă","Textile"] as const;
export const homeActivities: HomeActivity[] = [
  {
    "category": "arta",
    "age": "2-3-ani",
    "slug": "curcubeu-de-hartie",
    "title": "Curcubeu din hârtie",
    "minutes": 15,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 10,
    "materials": [
      "coli colorate",
      "coală mare albă",
      "lipici solid netoxic, folosit de adult"
    ],
    "steps": [
      "Adultul pregătește fâșii mari de hârtie colorată.",
      "Alegeți împreună câte o culoare și așezați fâșiile în arc de cerc.",
      "Adultul aplică lipiciul, iar copilul apasă fâșiile pe coală."
    ],
    "benefit": "Culori și coordonare",
    "safety": "Adultul manevrează lipiciul; nu lăsa bucăți mici la îndemână."
  },
  {
    "category": "arta",
    "age": "2-3-ani",
    "slug": "urme-de-creion",
    "title": "Urme și linii colorate",
    "minutes": 10,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 5,
    "materials": [
      "coală mare",
      "creioane cerate groase, lavabile, potrivite vârstei"
    ],
    "steps": [
      "Așază coala pe o masă stabilă.",
      "Arată cum se trasează o linie lungă, una scurtă și un cerc.",
      "Lasă copilul să aleagă culorile și să creeze liber."
    ],
    "benefit": "Coordonare și expresie",
    "safety": "Alege materiale etichetate pentru vârsta copilului; supraveghează."
  },
  {
    "category": "arta",
    "age": "2-3-ani",
    "slug": "pictura-cu-apa",
    "title": "Pictură cu apă",
    "minutes": 10,
    "tags": [
      "Apă",
      "Hârtie și carton"
    ],
    "cost": 0,
    "materials": [
      "pensulă mare potrivită vârstei",
      "puțină apă într-un recipient stabil",
      "carton închis la culoare"
    ],
    "steps": [
      "Umezește ușor pensula.",
      "Desenați linii pe carton și urmăriți cum se schimbă culoarea.",
      "Așteptați să se usuce și desenați din nou."
    ],
    "benefit": "Observație și creativitate",
    "safety": "Adultul ține recipientul și usucă imediat stropii de pe podea."
  },
  {
    "category": "arta",
    "age": "4-6-ani",
    "slug": "orasul-din-cutii",
    "title": "Orașul din cutii",
    "minutes": 30,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 10,
    "materials": [
      "cutii curate de carton, fără capse",
      "hârtie",
      "creioane",
      "bandă de hârtie"
    ],
    "steps": [
      "Alegeți ce cutie devine casă, școală sau magazin.",
      "Desenează ferestre, uși și acoperișuri; adultul pregătește tăieturile dacă sunt necesare.",
      "Așază clădirile și inventează o poveste despre oraș."
    ],
    "benefit": "Imaginație spațială"
  },
  {
    "category": "arta",
    "age": "4-6-ani",
    "slug": "colaj-anotimpuri",
    "title": "Colajul celor patru anotimpuri",
    "minutes": 25,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 10,
    "materials": [
      "4 coli",
      "hârtie colorată",
      "creioane",
      "lipici solid"
    ],
    "steps": [
      "Desenează câte un copac pe fiecare coală.",
      "Alege culori și forme pentru fiecare anotimp.",
      "Adaugă flori, frunze, fulgi sau soare și discută ce se schimbă."
    ],
    "benefit": "Creativitate și anotimpuri"
  },
  {
    "category": "arta",
    "age": "7-9-ani",
    "slug": "benzi-desenate",
    "title": "Banda desenată în șase cadre",
    "minutes": 30,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 0,
    "materials": [
      "coală",
      "creion",
      "creioane colorate"
    ],
    "steps": [
      "Împarte coala în șase dreptunghiuri.",
      "Alege un personaj, o întâmplare și un final.",
      "Desenează fiecare cadru și scrie replici scurte."
    ],
    "benefit": "Povestire vizuală"
  },
  {
    "category": "arta",
    "age": "7-9-ani",
    "slug": "origami-barca",
    "title": "Bărcuțe din hârtie",
    "minutes": 20,
    "tags": [
      "Hârtie și carton"
    ],
    "cost": 0,
    "materials": [
      "coli dreptunghiulare de hârtie"
    ],
    "steps": [
      "Îndoaie coala pe jumătate, apoi pliază colțurile de sus spre centru.",
      "Ridică fâșiile de jos pe ambele fețe și deschide forma într-un pătrat.",
      "Ridică colțurile de jos, deschide din nou și trage laturile pentru a forma barca."
    ],
    "benefit": "Motricitate fină"
  },
  {
    "category": "arta",
    "age": "7-9-ani",
    "slug": "posterul-planetei",
    "title": "Posterul planetei imaginare",
    "minutes": 35,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 5,
    "materials": [
      "carton mare",
      "creioane colorate",
      "riglă"
    ],
    "steps": [
      "Inventează o planetă și desenează-i harta.",
      "Adaugă trei locuri și câte un simbol în legendă.",
      "Scrie o scurtă prezentare pentru vizitatori."
    ],
    "benefit": "Design și imaginație"
  },
  {
    "category": "arta",
    "age": "10-12-ani",
    "slug": "revista-familiei",
    "title": "Revista familiei",
    "minutes": 45,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 5,
    "materials": [
      "coli",
      "creion",
      "riglă",
      "creioane colorate"
    ],
    "steps": [
      "Îndoaie câteva coli pentru a crea o revistă.",
      "Planifică o copertă, un interviu, o poveste și o pagină de recomandări.",
      "Scrie, ilustrează și prezintă revista familiei."
    ],
    "benefit": "Redactare și design"
  },
  {
    "category": "arta",
    "age": "10-12-ani",
    "slug": "design-camera",
    "title": "Designul unei camere imaginare",
    "minutes": 40,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 0,
    "materials": [
      "hârtie cu pătrățele",
      "riglă",
      "creion"
    ],
    "steps": [
      "Stabilește o dimensiune imaginară și desenează planul camerei.",
      "Așază mobilierul pe desen, păstrând spațiu de trecere.",
      "Alege culorile și explică alegerile tale."
    ],
    "benefit": "Planificare creativă"
  },
  {
    "category": "stiinta",
    "age": "2-3-ani",
    "slug": "pluteste-sau-se-scufunda",
    "title": "Plutește sau se scufundă?",
    "minutes": 15,
    "tags": [
      "Apă",
      "Obiecte de acasă"
    ],
    "cost": 0,
    "materials": [
      "recipient stabil cu puțină apă",
      "lingură mare de lemn",
      "cană mare de plastic",
      "obiect mare din plastic"
    ],
    "steps": [
      "Pune câte un obiect în apa din recipient, cu adultul lângă tine.",
      "Observați dacă rămâne la suprafață sau se scufundă.",
      "Repetați și spuneți ce ați observat."
    ],
    "benefit": "Observație",
    "safety": "Adultul supraveghează continuu; apă puțină, fără obiecte mici ori sticlă."
  },
  {
    "category": "stiinta",
    "age": "2-3-ani",
    "slug": "umbrele-pe-perete",
    "title": "Umbre pe perete",
    "minutes": 10,
    "tags": [
      "Obiecte de acasă"
    ],
    "cost": 0,
    "materials": [
      "lumină naturală",
      "perete",
      "obiect mare sau jucărie potrivită vârstei"
    ],
    "steps": [
      "Alege o zonă luminată natural.",
      "Adultul ține obiectul și arată umbra de pe perete.",
      "Mută obiectul mai aproape și mai departe și observați forma umbrei."
    ],
    "benefit": "Atenție și observație",
    "safety": "Nu priviți direct spre soare."
  },
  {
    "category": "stiinta",
    "age": "4-6-ani",
    "slug": "hartie-absoarbe-apa",
    "title": "Ce absoarbe apa?",
    "minutes": 20,
    "tags": [
      "Apă",
      "Hârtie și carton",
      "Textile"
    ],
    "cost": 0,
    "materials": [
      "două șervețele",
      "prosop mic",
      "carton",
      "apă",
      "farfurie de plastic"
    ],
    "steps": [
      "Pune materialele separat pe farfurie.",
      "Adultul adaugă aceeași cantitate mică de apă pe fiecare.",
      "Observați care material absoarbe apa mai repede și notați rezultatul prin desen."
    ],
    "benefit": "Comparație",
    "safety": "Șterge stropii și nu gusta materialele."
  },
  {
    "category": "stiinta",
    "age": "4-6-ani",
    "slug": "umbre-masurate",
    "title": "Cum se schimbă umbra?",
    "minutes": 15,
    "tags": [
      "Obiecte de acasă",
      "Hârtie și carton"
    ],
    "cost": 0,
    "materials": [
      "o jucărie mare",
      "lumină naturală",
      "coală",
      "creion"
    ],
    "steps": [
      "Așază jucăria într-o zonă luminată.",
      "Marchează conturul umbrei pe coală.",
      "Mută jucăria și compară noul contur."
    ],
    "benefit": "Observarea luminii",
    "safety": "Nu priviți direct spre soare."
  },
  {
    "category": "stiinta",
    "age": "4-6-ani",
    "slug": "gheata-se-topeste",
    "title": "Unde se topește gheața mai repede?",
    "minutes": 20,
    "tags": [
      "Apă",
      "Obiecte de acasă"
    ],
    "cost": 0,
    "materials": [
      "două recipiente de plastic",
      "două cuburi de gheață pregătite de adult",
      "un cronometru"
    ],
    "steps": [
      "Pune câte un cub într-un recipient.",
      "Lasă un recipient la temperatura camerei, celălalt în frigider.",
      "Verifică din când în când și compară cantitatea de apă."
    ],
    "benefit": "Stări ale apei",
    "safety": "Adultul manevrează gheața; nu o oferi copilului să o sugă."
  },
  {
    "category": "stiinta",
    "age": "7-9-ani",
    "slug": "pod-din-hartie",
    "title": "Pod din hârtie",
    "minutes": 25,
    "tags": [
      "Hârtie și carton",
      "Obiecte de acasă"
    ],
    "cost": 0,
    "materials": [
      "două cărți",
      "două coli",
      "obiecte ușoare și mari"
    ],
    "steps": [
      "Așază cărțile la mică distanță, pe masă.",
      "Pune o coală plată peste spațiu și creează apoi un pod dintr-o coală pliată în acordeon.",
      "Adaugă pe rând obiecte ușoare și compară rezistența podurilor."
    ],
    "benefit": "Inginerie simplă"
  },
  {
    "category": "stiinta",
    "age": "7-9-ani",
    "slug": "avion-hartie-distanta",
    "title": "Avionul de hârtie și distanța",
    "minutes": 25,
    "tags": [
      "Hârtie și carton"
    ],
    "cost": 0,
    "materials": [
      "două coli",
      "riglă sau ruletă",
      "spațiu liber"
    ],
    "steps": [
      "Pliază două avioane de hârtie cu forme diferite.",
      "Lansează-le pe rând, într-o direcție liberă, de la aceeași linie.",
      "Măsoară distanța și compară trei încercări pentru fiecare avion."
    ],
    "benefit": "Măsurare și testare",
    "safety": "Nu arunca spre persoane sau obiecte fragile."
  },
  {
    "category": "stiinta",
    "age": "7-9-ani",
    "slug": "materiale-retin-apa",
    "title": "Care material reține apa?",
    "minutes": 25,
    "tags": [
      "Apă",
      "Obiecte de acasă",
      "Textile"
    ],
    "cost": 0,
    "materials": [
      "trei căni de plastic",
      "prosop",
      "hârtie",
      "carton",
      "puțină apă"
    ],
    "steps": [
      "Taie sau pregătește bucăți similare de materiale, cu ajutorul adultului.",
      "Pune aceeași cantitate de apă peste fiecare, în recipiente separate.",
      "Compară câtă apă rămâne și formulează o explicație."
    ],
    "benefit": "Experiment comparativ"
  },
  {
    "category": "stiinta",
    "age": "10-12-ani",
    "slug": "turn-cel-mai-stabil",
    "title": "Turnul cel mai stabil",
    "minutes": 30,
    "tags": [
      "Hârtie și carton",
      "Obiecte de acasă"
    ],
    "cost": 5,
    "materials": [
      "hârtie",
      "bandă de hârtie",
      "riglă"
    ],
    "steps": [
      "Construiește trei turnuri din hârtie cu baze diferite, pe masă.",
      "Măsoară înălțimea fiecăruia.",
      "Aplică ușor aceeași atingere la bază și notează care rămâne cel mai stabil."
    ],
    "benefit": "Structuri și echilibru"
  },
  {
    "category": "stiinta",
    "age": "10-12-ani",
    "slug": "observator-vreme",
    "title": "Jurnalul vremii",
    "minutes": 15,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 0,
    "materials": [
      "caiet",
      "creion",
      "fereastră sigură"
    ],
    "steps": [
      "Desenează un tabel cu ziua, norii, precipitațiile și observații.",
      "Privește zilnic pe fereastră și înregistrează ce vezi.",
      "După o săptămână, compară observațiile și caută tipare."
    ],
    "benefit": "Observație pe termen lung",
    "safety": "Observația se face din interior, fără a deschide sau a te apleca pe fereastră."
  },
  {
    "category": "miscare",
    "age": "2-3-ani",
    "slug": "dans-inghetat",
    "title": "Dansul care se oprește",
    "minutes": 10,
    "tags": [
      "Fără materiale"
    ],
    "cost": 0,
    "materials": [
      "muzică opțională",
      "spațiu liber"
    ],
    "steps": [
      "Adultul pornește muzica sau lovește ritmic din palme.",
      "Mișcați-vă ușor, iar la pauză opriți-vă.",
      "Reluați și alternați ritmurile."
    ],
    "benefit": "Coordonare și ascultare",
    "safety": "Eliberează zona, evită alergarea și săriturile."
  },
  {
    "category": "miscare",
    "age": "2-3-ani",
    "slug": "mers-ca-animalele",
    "title": "Ne plimbăm ca animalele",
    "minutes": 10,
    "tags": [
      "Fără materiale"
    ],
    "cost": 0,
    "materials": [
      "spațiu liber"
    ],
    "steps": [
      "Adultul numește un animal.",
      "Imitați mersul lui lent, în picioare, fără mișcări riscante.",
      "Schimbați animalul și ritmul."
    ],
    "benefit": "Imaginație și mișcare",
    "safety": "Fără imitarea unor sărituri înalte sau mers pe mobilier."
  },
  {
    "category": "miscare",
    "age": "4-6-ani",
    "slug": "sosete-la-tinta",
    "title": "Șosete la țintă",
    "minutes": 15,
    "tags": [
      "Textile",
      "Obiecte de acasă"
    ],
    "cost": 0,
    "materials": [
      "șosete strânse în balot mare",
      "coș de rufe",
      "spațiu liber"
    ],
    "steps": [
      "Așază coșul pe podea, aproape de linia de aruncare.",
      "Aruncă pe rând șosetele spre coș, fără forță.",
      "Mută ținta puțin mai departe dacă este confortabil."
    ],
    "benefit": "Coordonare ochi-mână",
    "safety": "Folosește șosete mari și aruncă doar spre coș."
  },
  {
    "category": "miscare",
    "age": "4-6-ani",
    "slug": "calea-de-urme",
    "title": "Drumul cu urme",
    "minutes": 15,
    "tags": [
      "Hârtie și carton"
    ],
    "cost": 5,
    "materials": [
      "coli",
      "creioane",
      "bandă adezivă de hârtie"
    ],
    "steps": [
      "Desenează urme mari și adultul fixează bine colile pe podeaua uscată.",
      "Urmează traseul pas cu pas, fără alergare.",
      "Inventează o altă ordine pentru traseu."
    ],
    "benefit": "Echilibru și orientare",
    "safety": "Adultul verifică suprafața antiderapantă; nu sări peste obstacole."
  },
  {
    "category": "miscare",
    "age": "4-6-ani",
    "slug": "semaforul-culorilor",
    "title": "Semaforul culorilor",
    "minutes": 10,
    "tags": [
      "Fără materiale"
    ],
    "cost": 0,
    "materials": [
      "spațiu liber"
    ],
    "steps": [
      "Adultul spune verde, galben sau roșu.",
      "La verde mergi normal, la galben încetinești, la roșu te oprești.",
      "Schimbați rolurile."
    ],
    "benefit": "Atenție și coordonare"
  },
  {
    "category": "miscare",
    "age": "7-9-ani",
    "slug": "oglinda-miscarilor",
    "title": "Oglinda mișcărilor",
    "minutes": 15,
    "tags": [
      "Fără materiale"
    ],
    "cost": 0,
    "materials": [
      "spațiu liber",
      "un partener"
    ],
    "steps": [
      "Stați față în față cu suficient loc între voi.",
      "Un copil face mișcări lente ale brațelor, celălalt le copiază.",
      "Schimbați rolul după un minut."
    ],
    "benefit": "Atenție și sincronizare",
    "safety": "Păstrați mișcările confortabile, fără contact."
  },
  {
    "category": "miscare",
    "age": "7-9-ani",
    "slug": "stafeta-obiectelor",
    "title": "Ștafeta obiectelor",
    "minutes": 15,
    "tags": [
      "Obiecte de acasă"
    ],
    "cost": 0,
    "materials": [
      "două coșuri stabile",
      "câteva obiecte ușoare și mari"
    ],
    "steps": [
      "Așază coșurile la distanță mică, în zonă liberă.",
      "Transportă câte un obiect pe rând, mergând, nu alergând.",
      "Inventează reguli pentru ordinea obiectelor."
    ],
    "benefit": "Organizare și coordonare"
  },
  {
    "category": "miscare",
    "age": "10-12-ani",
    "slug": "coregrafie-familie",
    "title": "Coregrafia familiei",
    "minutes": 20,
    "tags": [
      "Fără materiale"
    ],
    "cost": 0,
    "materials": [
      "muzică opțională",
      "spațiu liber"
    ],
    "steps": [
      "Alege un cântec și patru mișcări simple.",
      "Construiește o secvență scurtă și repet-o fără grabă.",
      "Învață un membru al familiei secvența și schimbați-o împreună."
    ],
    "benefit": "Ritm și creativitate"
  },
  {
    "category": "miscare",
    "age": "10-12-ani",
    "slug": "circuit-miscari-usoare",
    "title": "Circuit de mișcări ușoare",
    "minutes": 15,
    "tags": [
      "Fără materiale"
    ],
    "cost": 0,
    "materials": [
      "spațiu liber"
    ],
    "steps": [
      "Alege patru mișcări simple, precum mers pe loc, ridicări ale brațelor, întoarceri lente și pași laterali.",
      "Așază-le în ordine și parcurge circuitul în ritm confortabil.",
      "Oprește-te pentru pauză și inventează o nouă secvență."
    ],
    "benefit": "Coordonare și planificare",
    "safety": "Evită efortul forțat; oprește-te dacă apare disconfort."
  },
  {
    "category": "miscare",
    "age": "10-12-ani",
    "slug": "ritm-cu-palmele",
    "title": "Provocarea ritmurilor",
    "minutes": 15,
    "tags": [
      "Fără materiale"
    ],
    "cost": 0,
    "materials": [
      "spațiu liber",
      "un partener"
    ],
    "steps": [
      "Un participant bate un ritm scurt din palme.",
      "Celălalt îl reproduce și adaugă o bătaie.",
      "Continuați până inventați împreună un ritm nou."
    ],
    "benefit": "Memorie și ritm"
  },
  {
    "category": "invatare",
    "age": "2-3-ani",
    "slug": "sortare-jucarii-culori",
    "title": "Sortăm jucării după culori",
    "minutes": 10,
    "tags": [
      "Obiecte de acasă"
    ],
    "cost": 0,
    "materials": [
      "jucării mari potrivite vârstei",
      "două coșuri"
    ],
    "steps": [
      "Alegeți două culori și pregătiți coșuri separate.",
      "Adultul arată cum se așază o jucărie în coșul potrivit.",
      "Lăsați copilul să sorteze în ritmul lui."
    ],
    "benefit": "Recunoașterea culorilor",
    "safety": "Nu utiliza obiecte mici, magneți sau baterii."
  },
  {
    "category": "invatare",
    "age": "2-3-ani",
    "slug": "perechi-sosete",
    "title": "Perechi de șosete",
    "minutes": 10,
    "tags": [
      "Textile"
    ],
    "cost": 0,
    "materials": [
      "câteva perechi de șosete curate"
    ],
    "steps": [
      "Amestecă șosetele pe o masă joasă și sigură.",
      "Arată o șosetă și caută împreună perechea.",
      "Comparați culorile și modelele."
    ],
    "benefit": "Asociere și atenție"
  },
  {
    "category": "invatare",
    "age": "4-6-ani",
    "slug": "povestea-din-trei-imagini",
    "title": "Povestea în trei imagini",
    "minutes": 15,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 0,
    "materials": [
      "3 coli",
      "creioane"
    ],
    "steps": [
      "Desenează trei scene: început, întâmplare, final.",
      "Amestecă desenele și pune-le în ordine.",
      "Povestește ce se întâmplă în fiecare scenă."
    ],
    "benefit": "Limbaj și succesiune"
  },
  {
    "category": "invatare",
    "age": "4-6-ani",
    "slug": "vanatoarea-formelor",
    "title": "Vânătoarea de forme",
    "minutes": 15,
    "tags": [
      "Obiecte de acasă"
    ],
    "cost": 0,
    "materials": [
      "spațiu sigur",
      "obiecte mari din cameră"
    ],
    "steps": [
      "Numiți o formă, de exemplu cerc.",
      "Căutați în cameră trei obiecte care seamănă cu forma, fără să urcați pe mobilier.",
      "Repetați cu pătrat și dreptunghi."
    ],
    "benefit": "Forme și observație"
  },
  {
    "category": "invatare",
    "age": "7-9-ani",
    "slug": "magazinul-imaginar",
    "title": "Magazinul imaginar",
    "minutes": 25,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 0,
    "materials": [
      "hârtie",
      "creioane",
      "obiecte de acasă",
      "etichete din hârtie"
    ],
    "steps": [
      "Alege cinci obiecte și scrie prețuri fictive pe etichete.",
      "Folosește monede desenate pe hârtie și simulează cumpărături.",
      "Calculează totalul și restul, apoi schimbați rolurile."
    ],
    "benefit": "Matematică practică"
  },
  {
    "category": "invatare",
    "age": "7-9-ani",
    "slug": "detectivul-cuvintelor",
    "title": "Detectivul cuvintelor",
    "minutes": 20,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 0,
    "materials": [
      "caiet",
      "creion",
      "carte potrivită vârstei"
    ],
    "steps": [
      "Alege o literă sau un sunet.",
      "Caută în text cuvinte care încep cu litera aleasă.",
      "Scrie trei propoziții folosind cuvintele găsite."
    ],
    "benefit": "Citire și vocabular"
  },
  {
    "category": "invatare",
    "age": "7-9-ani",
    "slug": "harta-comorii",
    "title": "Harta comorii",
    "minutes": 20,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 0,
    "materials": [
      "coală",
      "creion",
      "obiect mare ales ca premiu"
    ],
    "steps": [
      "Desenează planul unei camere și marchează câteva repere.",
      "Adultul așază obiectul într-un loc sigur, accesibil.",
      "Urmărește harta și creează o variantă pentru un alt membru al familiei."
    ],
    "benefit": "Orientare spațială"
  },
  {
    "category": "invatare",
    "age": "10-12-ani",
    "slug": "cod-secret",
    "title": "Mesajul în cod secret",
    "minutes": 25,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 0,
    "materials": [
      "două coli",
      "creion"
    ],
    "steps": [
      "Stabiliți o cheie simplă, de exemplu fiecare literă primește următoarea literă din alfabet.",
      "Scrie un mesaj scurt cu cheia aleasă.",
      "Un partener descifrează mesajul folosind cheia; apoi inventați alt cod."
    ],
    "benefit": "Logică și limbaj"
  },
  {
    "category": "invatare",
    "age": "10-12-ani",
    "slug": "joc-de-societate-propriu",
    "title": "Inventăm un joc de societate",
    "minutes": 45,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 5,
    "materials": [
      "carton",
      "creioane",
      "hârtie pentru cărți mari"
    ],
    "steps": [
      "Desenează tabla de joc și stabilește un obiectiv.",
      "Scrie reguli simple și pregătește cărți mari cu provocări.",
      "Joacă o rundă de probă și ajustează regulile."
    ],
    "benefit": "Strategie și design"
  },
  {
    "category": "invatare",
    "age": "10-12-ani",
    "slug": "planificam-excursie-imaginara",
    "title": "Planificăm o excursie imaginară",
    "minutes": 30,
    "tags": [
      "Hârtie și carton",
      "Culori și desen"
    ],
    "cost": 0,
    "materials": [
      "coală",
      "creion",
      "hartă sau atlas opțional"
    ],
    "steps": [
      "Alege o destinație imaginară sau cunoscută.",
      "Notează trei obiective, un program și un buget fictiv.",
      "Prezintă traseul și explică de ce ai ales fiecare oprire."
    ],
    "benefit": "Planificare și estimare"
  }
];
export const getHomeActivity = (slug:string)=>homeActivities.find(a=>a.slug===slug);
export const getHomeCategory = (category:string)=>homeActivityCategories.find(c=>c.id===category);
export const getHomeAge = (age:string)=>homeActivityAges.find(a=>a.id===age);
