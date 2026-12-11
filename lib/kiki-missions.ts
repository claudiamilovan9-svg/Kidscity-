export type Mission={id:number;title:string;age:string;icon:string;story:string;question:string;options:string[];answer:number;hint:string;solution:string};
export const missions:Mission[]=[
  {
    "id": 1,
    "title": "Ursulețul călător",
    "age": "5–7",
    "icon": "🧸",
    "story": "Kiki a găsit trei bilețele: «Nu sunt unde se gătește», «Nu sunt lângă apă», «Stau unde se citesc povești».",
    "question": "Unde trebuie să caute ursulețul?",
    "options": [
      "Bucătărie",
      "Baie",
      "Bibliotecă"
    ],
    "answer": 2,
    "hint": "Cărțile sunt indiciul cel mai important.",
    "solution": "Biblioteca este singurul loc care se potrivește tuturor celor trei indicii."
  },
  {
    "id": 2,
    "title": "Cine a mutat morcovul?",
    "age": "5–7",
    "icon": "🥕",
    "story": "Trei animale au trecut prin grădină: iepurele a lăsat urme lungi, pisica urme rotunde, rața urme cu degete unite. Lângă morcov sunt urme lungi.",
    "question": "Cine a trecut pe lângă morcov?",
    "options": [
      "Iepurele",
      "Pisica",
      "Rața"
    ],
    "answer": 0,
    "hint": "Compară forma urmelor.",
    "solution": "Urmele lungi corespund iepurelui; nu dovedesc însă cine a luat morcovul."
  },
  {
    "id": 3,
    "title": "Cutia cu stele",
    "age": "5–7",
    "icon": "⭐",
    "story": "Pe trei cutii sunt desenate simboluri: prima are un cerc, a doua două stele, a treia un triunghi. Mesajul spune: «Deschide cutia cu două simboluri identice».",
    "question": "Care este cutia corectă?",
    "options": [
      "Prima",
      "A doua",
      "A treia"
    ],
    "answer": 1,
    "hint": "Numără simbolurile de pe fiecare cutie.",
    "solution": "A doua cutie are două stele identice."
  },
  {
    "id": 4,
    "title": "Șiragul magic",
    "age": "5–7",
    "icon": "📿",
    "story": "Kiki a așezat mărgelele astfel: roșu, albastru, verde, roșu, albastru, verde, roșu, ...",
    "question": "Ce culoare urmează?",
    "options": [
      "Verde",
      "Roșu",
      "Albastru"
    ],
    "answer": 2,
    "hint": "Modelul se repetă din trei în trei.",
    "solution": "După roșu vine albastru."
  },
  {
    "id": 5,
    "title": "Umbrela uitată",
    "age": "5–7",
    "icon": "☂️",
    "story": "Mara are o umbrelă galbenă, Dinu are una verde, iar Lia are una mov. Umbrela găsită nu este galbenă și nu este verde.",
    "question": "A cui este umbrela?",
    "options": [
      "Mara",
      "Lia",
      "Dinu"
    ],
    "answer": 1,
    "hint": "Elimină cele două culori excluse.",
    "solution": "Rămâne umbrela mov a Liei."
  },
  {
    "id": 6,
    "title": "Drumul către castel",
    "age": "5–7",
    "icon": "🏰",
    "story": "Imaginează-ți trei cărări. Cea din stânga ajunge la lac, cea din mijloc la castel, iar cea din dreapta la pădure. Kiki vrea să ajungă la castel.",
    "question": "Pe unde merge?",
    "options": [
      "La mijloc",
      "La stânga",
      "La dreapta"
    ],
    "answer": 0,
    "hint": "Citește din nou destinațiile.",
    "solution": "Cărarea din mijloc duce la castel."
  },
  {
    "id": 7,
    "title": "Calendarul cu surprize",
    "age": "5–7",
    "icon": "📅",
    "story": "Kiki pregătește o surpriză în ziua care vine după marți și înainte de joi.",
    "question": "În ce zi se pregătește surpriza?",
    "options": [
      "Luni",
      "Vineri",
      "Miercuri"
    ],
    "answer": 2,
    "hint": "Spune zilele săptămânii în ordine.",
    "solution": "Miercuri se află între marți și joi."
  },
  {
    "id": 8,
    "title": "Mesajul din simboluri",
    "age": "7–10",
    "icon": "🔐",
    "story": "Codul este: ★ = C, ● = A, ▲ = S, ■ = E. Mesajul secret este ★ ● ▲ ■.",
    "question": "Ce cuvânt ascunde mesajul?",
    "options": [
      "CASE",
      "SACE",
      "CĂSU"
    ],
    "answer": 0,
    "hint": "Înlocuiește fiecare simbol cu litera lui.",
    "solution": "★ C, ● A, ▲ S, ■ E formează CASE."
  },
  {
    "id": 9,
    "title": "Busola de hârtie",
    "age": "7–10",
    "icon": "🧭",
    "story": "Kiki pornește din centrul unei hărți, merge două pătrate spre nord și unul spre est. Comoara A este la nord-vest, B la nord-est, C la sud-est.",
    "question": "La ce comoară ajunge?",
    "options": [
      "A",
      "B",
      "C"
    ],
    "answer": 1,
    "hint": "Nord înseamnă sus, est înseamnă dreapta.",
    "solution": "Două pătrate în sus și unul la dreapta duc în nord-est."
  },
  {
    "id": 10,
    "title": "Ceasul atelierului",
    "age": "7–10",
    "icon": "⏰",
    "story": "Un atelier începe la 14:15 și durează 45 de minute. Kiki trebuie să ajungă la final.",
    "question": "La ce oră se termină?",
    "options": [
      "14:45",
      "15:15",
      "15:00"
    ],
    "answer": 2,
    "hint": "Mai sunt 45 de minute până la ora următoare.",
    "solution": "14:15 + 45 de minute = 15:00."
  },
  {
    "id": 11,
    "title": "Bilețelul inversat",
    "age": "7–10",
    "icon": "✉️",
    "story": "Un bilețel spune «ETRAC». Kiki știe că toate literele au fost scrise în ordine inversă.",
    "question": "Ce obiect trebuie căutat?",
    "options": [
      "Carte",
      "Creion",
      "Caiet"
    ],
    "answer": 0,
    "hint": "Citește literele de la dreapta la stânga.",
    "solution": "E T R A C invers devine C A R T E."
  },
  {
    "id": 12,
    "title": "Atelierul celor trei culori",
    "age": "7–10",
    "icon": "🎨",
    "story": "Ana a ales roșu. Paul nu a ales roșu sau verde. Fiecare dintre Ana, Paul și Ioana a ales o culoare diferită dintre roșu, verde și albastru.",
    "question": "Ce culoare a ales Ioana?",
    "options": [
      "Albastru",
      "Verde",
      "Roșu"
    ],
    "answer": 1,
    "hint": "Află mai întâi culoarea lui Paul.",
    "solution": "Paul a ales albastru, deci Ioanei îi rămâne verde."
  },
  {
    "id": 13,
    "title": "Pachetul lipsă",
    "age": "7–10",
    "icon": "📦",
    "story": "La raft erau 12 pachete. Kiki a mutat 4 la masa de lucru și 3 în dulap. Nu a venit niciun pachet nou.",
    "question": "Câte pachete rămân pe raft?",
    "options": [
      "7",
      "8",
      "5"
    ],
    "answer": 2,
    "hint": "Scade pe rând 4 și 3 din 12.",
    "solution": "12 − 4 − 3 = 5."
  },
  {
    "id": 14,
    "title": "Indiciul din poveste",
    "age": "7–10",
    "icon": "📖",
    "story": "Pe masă sunt o carte, un creion și o cană. Indiciul spune: «Are pagini, dar nu desenează; spune povești, dar nu vorbește».",
    "question": "Care este obiectul?",
    "options": [
      "Cartea",
      "Cana",
      "Creionul"
    ],
    "answer": 0,
    "hint": "Ce obiect are pagini?",
    "solution": "Cartea are pagini și transmite povești."
  },
  {
    "id": 15,
    "title": "Laboratorul ordinii",
    "age": "10–12",
    "icon": "🧪",
    "story": "Patru echipe intră pe rând: Alba înaintea echipei Verzi; Verde înaintea echipei Mov; Portocaliu după Mov.",
    "question": "Care echipă intră a treia?",
    "options": [
      "Alba",
      "Mov",
      "Portocaliu"
    ],
    "answer": 1,
    "hint": "Așază echipele într-un șir.",
    "solution": "Ordinea este Alba, Verde, Mov, Portocaliu."
  },
  {
    "id": 16,
    "title": "Codul observației",
    "age": "10–12",
    "icon": "🔢",
    "story": "Un lacăt de carton are codul cu trei cifre. Prima cifră este 2, a doua este dublul primei, iar a treia este suma primelor două.",
    "question": "Care este codul?",
    "options": [
      "246",
      "248",
      "264"
    ],
    "answer": 0,
    "hint": "Dublul lui 2 este 4.",
    "solution": "Cifrele sunt 2, 4 și 2 + 4 = 6."
  },
  {
    "id": 17,
    "title": "Traseul celor patru chei",
    "age": "10–12",
    "icon": "🗝️",
    "story": "Kiki găsește cheile A, B, C și D. A este înainte de C, B este după D, D este înainte de A, iar C este înainte de B.",
    "question": "Care este ordinea corectă?",
    "options": [
      "A, D, C, B",
      "D, A, B, C",
      "D, A, C, B"
    ],
    "answer": 2,
    "hint": "D este prima; B este ultima.",
    "solution": "D < A < C < B stabilește ordinea unică."
  },
  {
    "id": 18,
    "title": "Misterul numerelor",
    "age": "10–12",
    "icon": "🧩",
    "story": "Pe un perete apare șirul: 3, 6, 12, 24, ... Kiki observă că fiecare număr se obține în același fel.",
    "question": "Ce număr urmează?",
    "options": [
      "27",
      "48",
      "36"
    ],
    "answer": 1,
    "hint": "Nu aduni aceeași valoare, ci înmulțești.",
    "solution": "Fiecare termen se dublează: 24 × 2 = 48."
  },
  {
    "id": 19,
    "title": "Harta cu coordonate",
    "age": "10–12",
    "icon": "🗺️",
    "story": "Pe o hartă cu litere pe coloane și cifre pe rânduri, indiciul spune: «Pleacă din B2, mergi două coloane spre dreapta și un rând în jos». Rândurile cresc în jos.",
    "question": "Unde ajungi?",
    "options": [
      "D3",
      "C4",
      "D1"
    ],
    "answer": 0,
    "hint": "De la B treci prin C și ajungi la D.",
    "solution": "B2 → C2 → D2 → D3."
  },
  {
    "id": 20,
    "title": "Marele puzzle al lui Kiki",
    "age": "10–12",
    "icon": "🏆",
    "story": "Trei cutii conțin câte un obiect diferit: creion, cheie și stea. Cutia roșie nu conține cheia. Cutia verde conține steaua. Cutia albastră nu conține creionul.",
    "question": "În ce cutie se află cheia?",
    "options": [
      "Roșie",
      "Verde",
      "Albastră"
    ],
    "answer": 2,
    "hint": "Verde are deja steaua.",
    "solution": "Roșie nu poate avea cheia, verde are steaua, deci cheia este în albastră."
  }
];
