export type RecipeAge = "6-12-luni" | "1-3-ani" | "3-6-ani" | "6-12-ani";
export type Recipe = { age: RecipeAge; slug: string; title: string; meal: string; minutes: number; ingredients: string[]; steps: string[]; allergens: string[]; note?: string; icon: string };
export const recipeGroups = [
  {
    "id": "6-12-luni",
    "label": "6–12 luni",
    "name": "Idei pentru diversificare",
    "icon": "🥣",
    "intro": "Idei pentru perioada în care copilul începe să descopere alimentele, în jurul vârstei de 6 luni, dacă este pregătit. Textura și cantitatea se adaptează individual. Laptele matern sau formula rămân importante."
  },
  {
    "id": "1-3-ani",
    "label": "1–3 ani",
    "name": "Mese pentru cei mici",
    "icon": "🍐",
    "intro": "Mese simple și gustări pentru copii mici, cu ingrediente obișnuite și texturi adaptate abilităților de mestecare."
  },
  {
    "id": "3-6-ani",
    "label": "3–6 ani",
    "name": "Rețete pentru preșcolari",
    "icon": "🥕",
    "intro": "Idei variate de mic dejun, prânz, cină și gustări, pe care le poți pregăti împreună cu cei mici în familie."
  },
  {
    "id": "6-12-ani",
    "label": "6–12 ani",
    "name": "Școală și familie",
    "icon": "🎒",
    "intro": "Idei practice pentru diminețile aglomerate, pachețelul școlar și mesele în familie, cu ingrediente ușor de găsit."
  }
] as const;
export const recipes: Recipe[] = [
  {
    "age": "6-12-luni",
    "slug": "piure-morcov-cartof",
    "title": "Piure de morcov și cartof",
    "meal": "Prânz",
    "minutes": 25,
    "ingredients": [
      "1 morcov mic",
      "1 cartof mic",
      "apă"
    ],
    "steps": [
      "Curăță și taie legumele în cuburi.",
      "Fierbe-le până se strivesc ușor cu furculița.",
      "Pasează-le, adăugând treptat puțină apă de la gătit; lasă să se răcorească."
    ],
    "allergens": [],
    "note": "Potrivește textura etapei de diversificare; nu adăuga sare.",
    "icon": "🍲"
  },
  {
    "age": "6-12-luni",
    "slug": "piure-dovlecel-cartof",
    "title": "Piure de dovlecel și cartof",
    "meal": "Prânz",
    "minutes": 25,
    "ingredients": [
      "1 dovlecel mic",
      "1 cartof mic",
      "apă"
    ],
    "steps": [
      "Spală, curăță dacă este necesar și taie legumele.",
      "Fierbe cartoful, apoi adaugă dovlecelul până devin foarte moi.",
      "Scurge surplusul de apă și pasează la textura potrivită."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "6-12-luni",
    "slug": "piure-dovleac-linte",
    "title": "Piure de dovleac și linte roșie",
    "meal": "Prânz",
    "minutes": 30,
    "ingredients": [
      "100 g dovleac curățat",
      "30 g linte roșie",
      "apă"
    ],
    "steps": [
      "Clătește lintea și taie dovleacul în bucăți.",
      "Fierbe împreună în apă până când lintea este complet moale și dovleacul se destramă.",
      "Pasează bine; completează cu puțină apă dacă este necesar."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "6-12-luni",
    "slug": "mar-para-coapte",
    "title": "Măr și pară coapte, pasate",
    "meal": "Gustare",
    "minutes": 25,
    "ingredients": [
      "1 măr mic",
      "1 pară mică",
      "2 linguri apă"
    ],
    "steps": [
      "Curăță fructele și scoate cotoarele.",
      "Coace-le acoperite la 180°C cu apa, până sunt foarte moi.",
      "Pasează sau zdrobește bine, după textura potrivită copilului."
    ],
    "allergens": [],
    "icon": "🍎"
  },
  {
    "age": "6-12-luni",
    "slug": "terci-ovaz-mar",
    "title": "Terci fin de ovăz și măr",
    "meal": "Mic dejun",
    "minutes": 15,
    "ingredients": [
      "20 g fulgi fini de ovăz",
      "100 ml apă",
      "1/2 măr curățat"
    ],
    "steps": [
      "Rade fin mărul și pune-l cu ovăzul și apa într-o crăticioară.",
      "Fierbe la foc mic, amestecând până fulgii și mărul se înmoaie complet.",
      "Pasează dacă este necesar și lasă să se răcorească."
    ],
    "allergens": [
      "Gluten"
    ],
    "icon": "☀️"
  },
  {
    "age": "6-12-luni",
    "slug": "piure-pui-morcov",
    "title": "Piure de pui cu morcov",
    "meal": "Prânz",
    "minutes": 35,
    "ingredients": [
      "50 g piept de pui fără piele și os",
      "1 morcov mic",
      "1 cartof mic",
      "apă"
    ],
    "steps": [
      "Taie carnea și legumele separat.",
      "Fierbe carnea complet și legumele până sunt foarte moi.",
      "Pasează totul cu puțină apă de gătit și verifică să nu rămână bucăți tari."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "6-12-luni",
    "slug": "piure-broccoli-cartof",
    "title": "Piure de broccoli și cartof",
    "meal": "Cină",
    "minutes": 25,
    "ingredients": [
      "80 g buchețele de broccoli",
      "1 cartof mic",
      "apă"
    ],
    "steps": [
      "Spală broccoli și curăță cartoful.",
      "Fierbe cartoful și adaugă broccoli către final, până sunt moi.",
      "Pasează bine cu apă de gătit, până la textura adecvată."
    ],
    "allergens": [],
    "icon": "🍽️"
  },
  {
    "age": "6-12-luni",
    "slug": "piure-curcan-dovleac",
    "title": "Curcan cu dovleac, pasat",
    "meal": "Prânz",
    "minutes": 35,
    "ingredients": [
      "50 g carne de curcan fără os",
      "100 g dovleac",
      "1 cartof mic",
      "apă"
    ],
    "steps": [
      "Curăță și taie legumele.",
      "Fierbe curcanul până este complet gătit, apoi fierbe legumele până se înmoaie.",
      "Pasează carnea și legumele împreună cu puțină apă."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "6-12-luni",
    "slug": "piure-conopida-mazare",
    "title": "Piure fin de conopidă și mazăre",
    "meal": "Cină",
    "minutes": 25,
    "ingredients": [
      "80 g conopidă",
      "40 g mazăre",
      "1 cartof mic",
      "apă"
    ],
    "steps": [
      "Spală legumele și curăță cartoful.",
      "Fierbe toate ingredientele până sunt foarte moi.",
      "Pasează fin, verificând să nu rămână boabe întregi sau bucăți tari."
    ],
    "allergens": [],
    "icon": "🍽️"
  },
  {
    "age": "6-12-luni",
    "slug": "banana-iaurt-fin",
    "title": "Banană pasată cu iaurt simplu",
    "meal": "Gustare",
    "minutes": 5,
    "ingredients": [
      "1/2 banană coaptă",
      "2 linguri iaurt natural integral pasteurizat, fără zahăr"
    ],
    "steps": [
      "Curăță banana și zdrobește-o până devine moale.",
      "Amestecă cu iaurtul până obții o compoziție omogenă.",
      "Servește imediat, la o temperatură potrivită."
    ],
    "allergens": [
      "Lapte"
    ],
    "note": "Introdu lactatele separat dacă sunt noi pentru copil.",
    "icon": "🍎"
  },
  {
    "age": "6-12-luni",
    "slug": "terci-hrisca-para",
    "title": "Terci de hrișcă și pară",
    "meal": "Mic dejun",
    "minutes": 20,
    "ingredients": [
      "25 g fulgi fini de hrișcă",
      "1/2 pară coaptă",
      "120 ml apă"
    ],
    "steps": [
      "Curăță para și rade-o fin.",
      "Fierbe fulgii și para în apă la foc mic până totul devine foarte moale; amestecă des.",
      "Pasează sau zdrobește până la textura potrivită, apoi lasă să se răcorească."
    ],
    "allergens": [],
    "note": "Folosește ingrediente deja introduse; nu adăuga sare sau zahăr.",
    "icon": "☀️"
  },
  {
    "age": "6-12-luni",
    "slug": "terci-mei-dovleac",
    "title": "Terci de mei cu dovleac",
    "meal": "Mic dejun",
    "minutes": 25,
    "ingredients": [
      "25 g fulgi fini de mei",
      "80 g dovleac curățat",
      "150 ml apă",
      "1 linguriță ulei de rapiță"
    ],
    "steps": [
      "Taie dovleacul mărunt și fierbe-l până este foarte moale.",
      "Adaugă fulgii de mei și gătește până se înmoaie complet, amestecând și completând cu apă dacă este necesar.",
      "Adaugă uleiul, pasează la textura potrivită și lasă să se răcorească."
    ],
    "allergens": [],
    "icon": "☀️"
  },
  {
    "age": "6-12-luni",
    "slug": "piure-sfecla-cartof-linte",
    "title": "Piure de sfeclă, cartof și linte",
    "meal": "Cină",
    "minutes": 35,
    "ingredients": [
      "1/2 sfeclă mică",
      "1 cartof mic",
      "25 g linte roșie",
      "apă",
      "1 linguriță ulei de măsline"
    ],
    "steps": [
      "Curăță și taie sfecla și cartoful, apoi clătește lintea.",
      "Fierbe sfecla până începe să se înmoaie, apoi adaugă cartoful și lintea; continuă până toate sunt complet moi.",
      "Pasează cu uleiul și puțină apă, adaptează textura și lasă să se răcorească."
    ],
    "allergens": [],
    "note": "Folosește doar ingrediente deja introduse, fără sare adăugată.",
    "icon": "🍽️"
  },
  {
    "age": "6-12-luni",
    "slug": "avocado-para-moale",
    "title": "Avocado cu pară moale",
    "meal": "Gustare",
    "minutes": 15,
    "ingredients": [
      "1/4 avocado bine copt",
      "1/2 pară coaptă"
    ],
    "steps": [
      "Curăță para, scoate cotorul și gătește pulpa la abur până se zdrobește ușor.",
      "Scoate pulpa de avocado și paseaz-o împreună cu para răcorită.",
      "Verifică să nu rămână bucăți tari și servește imediat."
    ],
    "allergens": [],
    "icon": "🍎"
  },
  {
    "age": "1-3-ani",
    "slug": "clatite-banane-ovaz",
    "title": "Clătite moi cu banană și ovăz",
    "meal": "Mic dejun",
    "minutes": 20,
    "ingredients": [
      "1 banană coaptă",
      "1 ou",
      "40 g fulgi fini de ovăz",
      "1 linguriță ulei"
    ],
    "steps": [
      "Pasează banana și amestecă oul cu ovăzul.",
      "Coace clătite mici la foc redus, pe ambele părți, până oul este complet gătit.",
      "Lasă-le să se răcorească și taie-le în bucăți moi potrivite."
    ],
    "allergens": [
      "Ouă",
      "Gluten"
    ],
    "icon": "☀️"
  },
  {
    "age": "1-3-ani",
    "slug": "supa-crema-dovleac",
    "title": "Supă cremă de dovleac",
    "meal": "Prânz",
    "minutes": 35,
    "ingredients": [
      "200 g dovleac",
      "1 cartof",
      "1 morcov",
      "400 ml apă",
      "1 linguriță ulei de măsline"
    ],
    "steps": [
      "Curăță legumele și taie-le în cuburi.",
      "Fierbe-le în apă până sunt moi, apoi pasează-le cremă.",
      "Adaugă uleiul și servește supa călduță."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "1-3-ani",
    "slug": "paste-sos-dovlecel",
    "title": "Paste mici cu sos de dovlecel",
    "meal": "Cină",
    "minutes": 25,
    "ingredients": [
      "80 g paste mici",
      "1 dovlecel",
      "2 linguri iaurt natural pasteurizat",
      "1 linguriță ulei"
    ],
    "steps": [
      "Fierbe pastele până sunt moi și scurge-le.",
      "Gătește dovlecelul ras în puțină apă până se înmoaie.",
      "Amestecă sosul cu iaurtul și pastele; verifică dimensiunea bucăților."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "1-3-ani",
    "slug": "omleta-moale-dovlecel",
    "title": "Omletă moale cu dovlecel",
    "meal": "Mic dejun",
    "minutes": 15,
    "ingredients": [
      "2 ouă",
      "1/2 dovlecel ras",
      "1 linguriță ulei"
    ],
    "steps": [
      "Stoarce ușor dovlecelul ras.",
      "Bate ouăle și adaugă dovlecelul.",
      "Gătește complet omleta la foc mic, întorcând-o dacă este necesar; taie în bucăți potrivite."
    ],
    "allergens": [
      "Ouă"
    ],
    "icon": "☀️"
  },
  {
    "age": "1-3-ani",
    "slug": "orez-morcov-curcan",
    "title": "Orez moale cu morcov și curcan",
    "meal": "Prânz",
    "minutes": 35,
    "ingredients": [
      "80 g orez",
      "80 g curcan fără os",
      "1 morcov",
      "300 ml apă",
      "1 linguriță ulei"
    ],
    "steps": [
      "Taie carnea mărunt și gătește-o complet în apă.",
      "Adaugă orezul și morcovul ras; fierbe până totul este moale.",
      "Adaugă ulei și zdrobește orice bucăți mai mari."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "1-3-ani",
    "slug": "iaurt-cu-para",
    "title": "Iaurt cu pară moale și ovăz",
    "meal": "Gustare",
    "minutes": 10,
    "ingredients": [
      "120 g iaurt natural pasteurizat",
      "1 pară coaptă",
      "1 lingură fulgi fini de ovăz"
    ],
    "steps": [
      "Curăță și gătește para în puțină apă până este moale.",
      "Amestec-o pasată cu iaurtul și fulgii.",
      "Lasă fulgii să se înmoaie înainte de servire."
    ],
    "allergens": [
      "Lapte",
      "Gluten"
    ],
    "icon": "🍎"
  },
  {
    "age": "1-3-ani",
    "slug": "chiftelute-pui-cuptor",
    "title": "Chifteluțe fragede de pui la cuptor",
    "meal": "Prânz",
    "minutes": 35,
    "ingredients": [
      "150 g carne tocată de pui",
      "1 morcov ras",
      "1 ou",
      "2 linguri fulgi fini de ovăz"
    ],
    "steps": [
      "Amestecă puiul cu morcovul, oul și fulgii.",
      "Formează turtițe plate și coace la 190°C până carnea este complet gătită, aproximativ 20–25 minute, în funcție de grosime.",
      "Lasă să se răcorească, mărunțește sau taie turtițele pentru copil."
    ],
    "allergens": [
      "Ouă",
      "Gluten"
    ],
    "icon": "🍲"
  },
  {
    "age": "1-3-ani",
    "slug": "mamaliga-branza-iaurt",
    "title": "Mămăligă moale cu iaurt și brânză",
    "meal": "Cină",
    "minutes": 20,
    "ingredients": [
      "40 g mălai fin",
      "200 ml apă",
      "2 linguri iaurt pasteurizat",
      "30 g brânză proaspătă pasteurizată, cu puțină sare"
    ],
    "steps": [
      "Toarnă mălaiul treptat în apa fierbinte, amestecând.",
      "Fierbe până este moale și omogenă.",
      "Lasă să se răcorească și amestecă cu iaurtul și brânza mărunțită."
    ],
    "allergens": [
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "1-3-ani",
    "slug": "cartof-dulce-linte",
    "title": "Cartof dulce cu linte roșie",
    "meal": "Cină",
    "minutes": 30,
    "ingredients": [
      "150 g cartof dulce",
      "40 g linte roșie",
      "250 ml apă",
      "1 linguriță ulei"
    ],
    "steps": [
      "Curăță cartoful și clătește lintea.",
      "Fierbe împreună până se înmoaie complet.",
      "Zdrobește cu furculița și amestecă uleiul."
    ],
    "allergens": [],
    "icon": "🍽️"
  },
  {
    "age": "1-3-ani",
    "slug": "budinca-ovaz-mar",
    "title": "Budincă moale de ovăz și măr",
    "meal": "Gustare",
    "minutes": 30,
    "ingredients": [
      "1 măr ras fin",
      "40 g ovăz fin",
      "100 ml lapte pasteurizat",
      "1 ou"
    ],
    "steps": [
      "Amestecă mărul cu restul ingredientelor.",
      "Toarnă într-un vas mic și coace la 180°C până compoziția este complet închegată, aproximativ 20 minute.",
      "Lasă să se răcorească și servește bucăți moi de dimensiune potrivită."
    ],
    "allergens": [
      "Gluten",
      "Lapte",
      "Ouă"
    ],
    "icon": "🍎"
  },
  {
    "age": "1-3-ani",
    "slug": "terci-gris-banana",
    "title": "Griș cu lapte și banană",
    "meal": "Mic dejun",
    "minutes": 15,
    "ingredients": [
      "30 g griș de grâu",
      "200 ml lapte integral pasteurizat",
      "1/2 banană coaptă"
    ],
    "steps": [
      "Încălzește laptele și presară grișul treptat, amestecând continuu.",
      "Fierbe la foc mic până grișul devine moale și cremos.",
      "Lasă la răcorit, apoi amestecă banana pasată."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "☀️"
  },
  {
    "age": "1-3-ani",
    "slug": "supa-pui-taitei-morcov",
    "title": "Supă de pui cu tăiței și morcov",
    "meal": "Prânz",
    "minutes": 40,
    "ingredients": [
      "120 g piept de pui fără os",
      "1 morcov",
      "1 cartof mic",
      "40 g tăiței cu ou",
      "600 ml apă"
    ],
    "steps": [
      "Fierbe puiul complet în apă, apoi scoate-l și mărunțește-l fin.",
      "Fierbe legumele tăiate mărunt în aceeași apă până sunt moi; adaugă tăițeii și gătește-i complet.",
      "Pune puiul înapoi în supă, verifică dimensiunea bucăților și servește călduță."
    ],
    "allergens": [
      "Gluten",
      "Ouă"
    ],
    "icon": "🍲"
  },
  {
    "age": "1-3-ani",
    "slug": "cuscus-dovlecel-branza",
    "title": "Cușcuș moale cu dovlecel și brânză",
    "meal": "Cină",
    "minutes": 20,
    "ingredients": [
      "60 g cușcuș de grâu",
      "1/2 dovlecel",
      "120 ml apă",
      "40 g brânză proaspătă pasteurizată cu puțină sare",
      "1 linguriță ulei"
    ],
    "steps": [
      "Rade dovlecelul și gătește-l cu puțină apă până este moale.",
      "Prepară cușcușul conform ambalajului și lasă-l să se înmoaie complet.",
      "Amestecă dovlecelul, brânza mărunțită și uleiul; servește călduț."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "1-3-ani",
    "slug": "mar-copt-branza",
    "title": "Măr copt cu brânză proaspătă",
    "meal": "Gustare",
    "minutes": 25,
    "ingredients": [
      "1 măr",
      "50 g brânză proaspătă pasteurizată cu puțină sare",
      "2 linguri apă"
    ],
    "steps": [
      "Curăță mărul, scoate cotorul și taie-l felii.",
      "Coace-l acoperit la 180°C cu apa până este foarte moale.",
      "Zdrobește mărul răcorit și amestecă-l cu brânza mărunțită."
    ],
    "allergens": [
      "Lapte"
    ],
    "icon": "🍎"
  },
  {
    "age": "1-3-ani",
    "slug": "clatite-moi-para",
    "title": "Turtițe moi cu pară și iaurt",
    "meal": "Gustare",
    "minutes": 20,
    "ingredients": [
      "1 pară coaptă",
      "1 ou",
      "60 g făină de grâu",
      "2 linguri iaurt natural pasteurizat",
      "1 linguriță ulei"
    ],
    "steps": [
      "Curăță și rade fin para.",
      "Amestecă para, oul, iaurtul și făina până obții un aluat moale.",
      "Coace turtițe mici pe ambele părți până sunt complet gătite; servește răcorite, tăiate în bucăți moi."
    ],
    "allergens": [
      "Gluten",
      "Ouă",
      "Lapte"
    ],
    "icon": "🍎"
  },
  {
    "age": "3-6-ani",
    "slug": "briose-morcov-mar",
    "title": "Brioșe fragede cu morcov și măr",
    "meal": "Gustare",
    "minutes": 35,
    "ingredients": [
      "1 măr ras",
      "1 morcov ras",
      "2 ouă",
      "120 g făină",
      "80 g iaurt natural",
      "1 linguriță praf de copt",
      "1 lingură ulei"
    ],
    "steps": [
      "Amestecă ouăle, iaurtul, mărul și morcovul.",
      "Încorporează făina și praful de copt; distribuie în forme mici.",
      "Coace la 180°C circa 20–25 minute, până interiorul este copt."
    ],
    "allergens": [
      "Ouă",
      "Gluten",
      "Lapte"
    ],
    "icon": "🍎"
  },
  {
    "age": "3-6-ani",
    "slug": "supa-rosii-orez",
    "title": "Supă de roșii cu orez",
    "meal": "Prânz",
    "minutes": 30,
    "ingredients": [
      "300 g roșii pasate fără sare adăugată",
      "1 morcov",
      "50 g orez",
      "400 ml apă",
      "1 linguriță ulei"
    ],
    "steps": [
      "Gătește morcovul ras în apă cu roșiile pasate.",
      "Adaugă orezul și fierbe până se înmoaie.",
      "Adaugă uleiul, lasă supa la răcorit și servește."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "3-6-ani",
    "slug": "cartofi-cuptor-iaurt",
    "title": "Cartofi moi la cuptor cu sos de iaurt",
    "meal": "Cină",
    "minutes": 40,
    "ingredients": [
      "300 g cartofi",
      "1 lingură ulei",
      "100 g iaurt natural",
      "1 linguriță mărar tocat"
    ],
    "steps": [
      "Taie cartofii în felii și amestecă-i cu uleiul.",
      "Coace la 190°C până sunt moi, aproximativ 30 minute.",
      "Amestecă iaurtul cu mărarul și servește alături de cartofi răcoriți."
    ],
    "allergens": [
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "3-6-ani",
    "slug": "paste-sos-rosii-linte",
    "title": "Paste cu sos de roșii și linte",
    "meal": "Prânz",
    "minutes": 35,
    "ingredients": [
      "100 g paste",
      "60 g linte roșie",
      "200 g roșii pasate",
      "1 morcov ras",
      "apă",
      "1 linguriță ulei"
    ],
    "steps": [
      "Clătește lintea și fierbe-o cu roșiile și morcovul, adăugând apă treptat.",
      "Fierbe separat pastele până sunt moi.",
      "Amestecă sosul cu pastele și uleiul."
    ],
    "allergens": [
      "Gluten"
    ],
    "icon": "🍲"
  },
  {
    "age": "3-6-ani",
    "slug": "toast-ou-avocado",
    "title": "Toast moale cu ou și avocado",
    "meal": "Mic dejun",
    "minutes": 15,
    "ingredients": [
      "2 felii pâine",
      "1 ou",
      "1/2 avocado",
      "1 linguriță zeamă de lămâie"
    ],
    "steps": [
      "Fierbe oul până albușul și gălbenușul sunt tari.",
      "Pasează avocado și oul, adaugă lămâie.",
      "Întinde pe pâine ușor rumenită și taie în bucăți potrivite."
    ],
    "allergens": [
      "Gluten",
      "Ouă"
    ],
    "icon": "☀️"
  },
  {
    "age": "3-6-ani",
    "slug": "pilaf-legume-pui",
    "title": "Pilaf cu pui și legume",
    "meal": "Prânz",
    "minutes": 40,
    "ingredients": [
      "120 g orez",
      "150 g pui fără os",
      "1 morcov",
      "80 g dovlecel",
      "350 ml apă",
      "1 lingură ulei"
    ],
    "steps": [
      "Taie puiul mărunt și gătește-l complet într-o cratiță.",
      "Adaugă morcovul, dovlecelul și orezul, apoi apa.",
      "Fierbe sub capac până orezul și legumele sunt moi."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "3-6-ani",
    "slug": "clatite-iaurt-fructe",
    "title": "Clătite cu iaurt și fructe moi",
    "meal": "Mic dejun",
    "minutes": 20,
    "ingredients": [
      "1 ou",
      "120 g iaurt natural",
      "90 g făină",
      "1/2 banană pasată",
      "1 linguriță ulei"
    ],
    "steps": [
      "Amestecă oul, iaurtul și banana, apoi făina.",
      "Coace clătite mici pe ambele părți până sunt complet gătite.",
      "Servește răcorite, alături de fructe moi pregătite adecvat."
    ],
    "allergens": [
      "Ouă",
      "Lapte",
      "Gluten"
    ],
    "icon": "☀️"
  },
  {
    "age": "3-6-ani",
    "slug": "chiftelute-linte-morcov",
    "title": "Turtițe de linte și morcov",
    "meal": "Cină",
    "minutes": 35,
    "ingredients": [
      "100 g linte roșie",
      "1 morcov",
      "1 ou",
      "3 linguri pesmet",
      "1 lingură ulei"
    ],
    "steps": [
      "Fierbe lintea până se înmoaie și scurge-o.",
      "Pasează cu morcovul ras, oul și pesmetul.",
      "Formează turtițe plate; coace la 190°C până sunt complet gătite și fragede."
    ],
    "allergens": [
      "Ouă",
      "Gluten"
    ],
    "icon": "🍽️"
  },
  {
    "age": "3-6-ani",
    "slug": "crema-iaurt-fructe",
    "title": "Cremă de iaurt cu fructe de pădure",
    "meal": "Gustare",
    "minutes": 10,
    "ingredients": [
      "150 g iaurt natural",
      "60 g fructe de pădure proaspete spălate",
      "1/2 banană"
    ],
    "steps": [
      "Spală fructele și îndepărtează codițele.",
      "Zdrobește toate fructele, verificând să nu rămână fructe rotunde întregi.",
      "Amestecă-le cu iaurtul și servește."
    ],
    "allergens": [
      "Lapte"
    ],
    "icon": "🍎"
  },
  {
    "age": "3-6-ani",
    "slug": "omleta-legume-cuptor",
    "title": "Omletă cu legume la cuptor",
    "meal": "Cină",
    "minutes": 30,
    "ingredients": [
      "3 ouă",
      "1/2 dovlecel",
      "1 morcov mic",
      "2 linguri lapte pasteurizat",
      "1 linguriță ulei"
    ],
    "steps": [
      "Rade legumele și gătește-le câteva minute până se înmoaie.",
      "Amestecă ouăle cu laptele și legumele.",
      "Coace în vas uns la 180°C până centrul este complet închegat."
    ],
    "allergens": [
      "Ouă",
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "3-6-ani",
    "slug": "gris-lapte-mar-copt",
    "title": "Griș cu lapte și măr copt",
    "meal": "Mic dejun",
    "minutes": 20,
    "ingredients": [
      "40 g griș de grâu",
      "250 ml lapte pasteurizat",
      "1 măr curățat",
      "scorțișoară opțional"
    ],
    "steps": [
      "Taie mărul și gătește-l acoperit cu puțină apă până este moale.",
      "Fierbe grișul în lapte la foc mic, amestecând până se îngroașă.",
      "Adaugă mărul zdrobit și, opțional, puțină scorțișoară; servește călduț."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "☀️"
  },
  {
    "age": "3-6-ani",
    "slug": "somon-cartofi-broccoli",
    "title": "Somon la cuptor cu cartofi și broccoli",
    "meal": "Prânz",
    "minutes": 35,
    "ingredients": [
      "150 g file de somon fără oase",
      "250 g cartofi",
      "100 g broccoli",
      "1 lingură ulei de măsline",
      "zeamă de lămâie"
    ],
    "steps": [
      "Curăță și taie cartofii în cuburi, apoi pune-i în cuptor la 200°C cu ulei.",
      "Adaugă somonul după aproximativ 15 minute și continuă până peștele este complet gătit (63°C în centru), iar cartofii sunt moi.",
      "Fierbe broccoli până este fraged. Verifică din nou să nu existe oase în pește, mărunțește-l și servește alături de legume."
    ],
    "allergens": [
      "Pește"
    ],
    "icon": "🍲"
  },
  {
    "age": "3-6-ani",
    "slug": "paste-ricotta-spanac",
    "title": "Paste cu ricotta și spanac",
    "meal": "Cină",
    "minutes": 25,
    "ingredients": [
      "120 g paste de grâu",
      "100 g ricotta pasteurizată",
      "80 g spanac",
      "1 linguriță ulei",
      "2 linguri apă de la paste"
    ],
    "steps": [
      "Fierbe pastele până sunt moi.",
      "Spală și toacă spanacul, apoi gătește-l câteva minute cu puțină apă.",
      "Amestecă ricotta, spanacul și apa de la paste, apoi combină cu pastele și uleiul."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "3-6-ani",
    "slug": "crema-naut-morcov",
    "title": "Cremă de năut cu morcov copt",
    "meal": "Gustare",
    "minutes": 25,
    "ingredients": [
      "100 g năut fiert fără sare, scurs",
      "1 morcov",
      "1 linguriță ulei",
      "puțină apă",
      "1 felie pâine moale de grâu"
    ],
    "steps": [
      "Taie morcovul și gătește-l la abur sau la cuptor până este moale.",
      "Pasează complet năutul și morcovul cu ulei și apă până obții o cremă netedă, nu lipicioasă.",
      "Servește crema întinsă în strat subțire pe pâinea moale, tăiată în bucăți potrivite."
    ],
    "allergens": [
      "Gluten"
    ],
    "note": "Nu lăsa boabe întregi de năut; adaptează textura și servește sub supraveghere.",
    "icon": "🍎"
  },
  {
    "age": "3-6-ani",
    "slug": "briose-banane-iaurt",
    "title": "Brioșe moi cu banană și iaurt",
    "meal": "Gustare",
    "minutes": 30,
    "ingredients": [
      "1 banană coaptă",
      "1 ou",
      "100 g făină de grâu",
      "80 g iaurt natural pasteurizat",
      "1 linguriță praf de copt",
      "1 lingură ulei"
    ],
    "steps": [
      "Pasează banana și amestecă oul, iaurtul și uleiul.",
      "Adaugă făina și praful de copt, apoi distribuie în forme mici.",
      "Coace la 180°C până centrul este complet copt, aproximativ 20 de minute. Lasă la răcorit înainte de servire."
    ],
    "allergens": [
      "Gluten",
      "Ouă",
      "Lapte"
    ],
    "icon": "🍎"
  },
  {
    "age": "6-12-ani",
    "slug": "sandvis-pui-crema-branza",
    "title": "Sandviș cu pui și cremă de brânză",
    "meal": "Pachețel",
    "minutes": 15,
    "ingredients": [
      "2 felii pâine",
      "60 g pui deja gătit",
      "2 linguri brânză proaspătă pasteurizată",
      "1/4 castravete"
    ],
    "steps": [
      "Spală și feliază castravetele.",
      "Unge pâinea cu brânză, adaugă puiul și castravetele.",
      "Taie sandvișul și păstrează-l la rece într-o cutie termoizolantă cu element frigorific."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "wrap-hummus-legume",
    "title": "Wrap cu hummus și legume",
    "meal": "Pachețel",
    "minutes": 10,
    "ingredients": [
      "1 lipie integrală",
      "3 linguri hummus cu tahini",
      "1/2 morcov ras",
      "1/4 castravete",
      "frunze de salată"
    ],
    "steps": [
      "Spală și pregătește legumele.",
      "Întinde hummusul pe lipie și adaugă legumele.",
      "Rulează strâns și depozitează la rece."
    ],
    "allergens": [
      "Gluten",
      "Susan"
    ],
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "clatite-sarate-branza",
    "title": "Clătite sărate cu brânză și verdeață",
    "meal": "Pachețel",
    "minutes": 25,
    "ingredients": [
      "1 ou",
      "100 g făină",
      "180 ml lapte pasteurizat",
      "80 g brânză proaspătă",
      "1 linguriță mărar"
    ],
    "steps": [
      "Amestecă oul, laptele și făina până obții un aluat fluid.",
      "Coace clătitele pe ambele părți până sunt complet gătite.",
      "Umple cu brânză și mărar, rulează și păstrează la rece dacă sunt luate la școală."
    ],
    "allergens": [
      "Ouă",
      "Gluten",
      "Lapte"
    ],
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "ovaz-iaurt-mar",
    "title": "Ovăz cu iaurt și măr pregătit seara",
    "meal": "Mic dejun",
    "minutes": 10,
    "ingredients": [
      "40 g fulgi ovăz",
      "150 g iaurt natural",
      "1 măr ras",
      "scorțișoară opțional"
    ],
    "steps": [
      "Amestecă fulgii cu iaurtul într-un recipient curat.",
      "Adaugă mărul ras și puțină scorțișoară.",
      "Acoperă și păstrează în frigider peste noapte; servește dimineața."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "note": "Timpul afișat este pentru pregătire; mai sunt necesare câteva ore la frigider.",
    "icon": "☀️"
  },
  {
    "age": "6-12-ani",
    "slug": "pizza-lipie-legume",
    "title": "Pizza rapidă pe lipie cu legume",
    "meal": "Cină",
    "minutes": 20,
    "ingredients": [
      "1 lipie",
      "3 linguri roșii pasate",
      "60 g mozzarella pasteurizată",
      "1/2 ardei",
      "30 g porumb gătit"
    ],
    "steps": [
      "Întinde roșiile pe lipie.",
      "Adaugă mozzarella, ardeiul tăiat și porumbul.",
      "Coace la 200°C circa 8–12 minute, până brânza s-a topit."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "6-12-ani",
    "slug": "salata-paste-legume",
    "title": "Salată de paste cu legume și brânză",
    "meal": "Prânz",
    "minutes": 25,
    "ingredients": [
      "100 g paste",
      "1/2 castravete",
      "80 g roșii",
      "60 g brânză pasteurizată",
      "1 lingură ulei",
      "zeamă de lămâie"
    ],
    "steps": [
      "Fierbe pastele, scurge-le și răcește-le prompt.",
      "Spală și taie legumele; adaugă brânza tăiată.",
      "Amestecă cu ulei și lămâie; păstrează salata la frigider până la consum."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "🍲"
  },
  {
    "age": "6-12-ani",
    "slug": "muffins-omleta-legume",
    "title": "Mini omlete la cuptor cu legume",
    "meal": "Pachețel",
    "minutes": 30,
    "ingredients": [
      "3 ouă",
      "80 g dovlecel",
      "1/2 ardei",
      "40 g brânză pasteurizată",
      "1 linguriță ulei"
    ],
    "steps": [
      "Rade sau taie mărunt legumele și gătește-le scurt.",
      "Bate ouăle cu brânza și legumele; pune în forme mici unse.",
      "Coace la 180°C până centrul este complet închegat; răcește și păstrează la rece."
    ],
    "allergens": [
      "Ouă",
      "Lapte"
    ],
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "burger-curcan-casa",
    "title": "Burger de curcan făcut acasă",
    "meal": "Cină",
    "minutes": 35,
    "ingredients": [
      "200 g carne tocată de curcan",
      "2 chifle",
      "1 morcov ras",
      "2 linguri iaurt natural",
      "salată",
      "1 linguriță ulei"
    ],
    "steps": [
      "Amestecă carnea cu morcovul și formează turtițe plate.",
      "Gătește-le complet în tigaie sau la cuptor, verificând centrul.",
      "Servește în chifle cu salată și iaurt."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "6-12-ani",
    "slug": "orez-ou-legume",
    "title": "Orez cu ou și legume",
    "meal": "Prânz",
    "minutes": 30,
    "ingredients": [
      "120 g orez",
      "2 ouă",
      "1 morcov",
      "80 g mazăre",
      "1 lingură ulei"
    ],
    "steps": [
      "Fierbe orezul și legumele până sunt gătite.",
      "Gătește ouăle complet în tigaie, amestecând.",
      "Adaugă orezul și legumele, încălzește bine și servește imediat."
    ],
    "allergens": [
      "Ouă"
    ],
    "icon": "🍲"
  },
  {
    "age": "6-12-ani",
    "slug": "batoane-moi-ovaz-banana",
    "title": "Batoane moi cu ovăz și banană",
    "meal": "Gustare",
    "minutes": 30,
    "ingredients": [
      "2 banane coapte",
      "100 g fulgi ovăz",
      "1 măr ras",
      "1 lingură ulei"
    ],
    "steps": [
      "Pasează bananele și amestecă-le cu mărul, ovăzul și uleiul.",
      "Întinde compoziția într-o tavă mică pe hârtie de copt.",
      "Coace la 180°C aproximativ 20–25 minute, lasă să se răcească și taie în porții."
    ],
    "allergens": [
      "Gluten"
    ],
    "icon": "🍎"
  },
  {
    "age": "6-12-ani",
    "slug": "omleta-branza-rosii",
    "title": "Omletă cu brânză și roșii",
    "meal": "Mic dejun",
    "minutes": 15,
    "ingredients": [
      "2 ouă",
      "40 g brânză proaspătă pasteurizată",
      "1 roșie",
      "1 linguriță ulei",
      "2 felii pâine de grâu"
    ],
    "steps": [
      "Taie roșia și gătește-o scurt în tigaie cu ulei.",
      "Bate ouăle, adaugă brânza și toarnă peste roșii.",
      "Gătește omleta până este complet închegată, apoi servește cu pâine."
    ],
    "allergens": [
      "Ouă",
      "Lapte",
      "Gluten"
    ],
    "icon": "☀️"
  },
  {
    "age": "6-12-ani",
    "slug": "clatite-ovaz-banane-iaurt",
    "title": "Clătite cu ovăz, banană și iaurt",
    "meal": "Mic dejun",
    "minutes": 20,
    "ingredients": [
      "1 banană coaptă",
      "2 ouă",
      "60 g fulgi fini de ovăz",
      "100 g iaurt natural pasteurizat",
      "1 linguriță ulei"
    ],
    "steps": [
      "Pasează banana și amestecă ouăle, fulgii și jumătate din iaurt.",
      "Lasă compoziția 5 minute, apoi coace clătite în tigaie unsă, pe ambele părți, până sunt complet gătite.",
      "Servește cu restul iaurtului."
    ],
    "allergens": [
      "Gluten",
      "Ouă",
      "Lapte"
    ],
    "icon": "☀️"
  },
  {
    "age": "6-12-ani",
    "slug": "sandvis-cald-ou-cascaval",
    "title": "Sandviș cald cu ou și cașcaval",
    "meal": "Mic dejun",
    "minutes": 15,
    "ingredients": [
      "2 felii pâine de grâu",
      "1 ou",
      "30 g cașcaval pasteurizat",
      "1 roșie",
      "1 linguriță ulei"
    ],
    "steps": [
      "Gătește oul în tigaie până albușul și gălbenușul sunt tari.",
      "Pune oul, cașcavalul și felii de roșie între feliile de pâine.",
      "Rumenește sandvișul pe ambele părți până se topește cașcavalul."
    ],
    "allergens": [
      "Ouă",
      "Lapte",
      "Gluten"
    ],
    "icon": "☀️"
  },
  {
    "age": "6-12-ani",
    "slug": "terci-ovaz-para-scortisoara",
    "title": "Terci cremos de ovăz cu pară și scorțișoară",
    "meal": "Mic dejun",
    "minutes": 15,
    "ingredients": [
      "50 g fulgi fini de ovăz",
      "200 ml lapte pasteurizat",
      "1 pară coaptă",
      "scorțișoară opțional"
    ],
    "steps": [
      "Fierbe ovăzul în lapte la foc mic, amestecând des.",
      "Rade para sau taie-o cuburi mici și adaug-o spre final.",
      "Servește cald, cu puțină scorțișoară dacă dorești."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "☀️"
  },
  {
    "age": "6-12-ani",
    "slug": "paste-bolognese-curcan",
    "title": "Paste cu sos bolognese de curcan",
    "meal": "Prânz",
    "minutes": 35,
    "ingredients": [
      "150 g paste de grâu",
      "150 g carne tocată de curcan",
      "250 g roșii pasate",
      "1 morcov",
      "1 lingură ulei de măsline"
    ],
    "steps": [
      "Rade morcovul și gătește-l în ulei, apoi adaugă carnea și gătește-o complet (74°C în centru).",
      "Adaugă roșiile pasate și lasă sosul să fiarbă la foc mic 15 minute.",
      "Fierbe pastele conform ambalajului, scurge-le și amestecă-le cu sosul cald."
    ],
    "allergens": [
      "Gluten"
    ],
    "icon": "🍲"
  },
  {
    "age": "6-12-ani",
    "slug": "ciorba-legume-fasole-alba",
    "title": "Ciorbă de legume și fasole albă",
    "meal": "Prânz",
    "minutes": 35,
    "ingredients": [
      "150 g fasole albă deja fiartă",
      "1 morcov",
      "1 cartof",
      "1/2 ardei",
      "150 g roșii pasate",
      "600 ml apă",
      "1 lingură ulei"
    ],
    "steps": [
      "Curăță legumele și taie-le în cuburi.",
      "Fierbe legumele în apă până sunt moi, apoi adaugă fasolea scursă și roșiile.",
      "Lasă să fiarbă încă 10 minute, adaugă uleiul și servește călduță."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "6-12-ani",
    "slug": "quesadilla-pui-legume",
    "title": "Quesadilla cu pui și legume",
    "meal": "Cină",
    "minutes": 20,
    "ingredients": [
      "2 lipii de grâu",
      "100 g pui deja gătit",
      "60 g mozzarella pasteurizată",
      "1/2 ardei",
      "1 linguriță ulei"
    ],
    "steps": [
      "Taie ardeiul și încălzește-l câteva minute în tigaie.",
      "Pune pe lipii ardeiul, puiul mărunțit și mozzarella, apoi pliază fiecare lipie.",
      "Rumenește pe ambele părți până brânza se topește și umplutura este fierbinte (reîncălzește puiul la 74°C); taie în felii."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "6-12-ani",
    "slug": "cod-cuptor-cartofi-mazare",
    "title": "File de cod la cuptor cu cartofi și mazăre",
    "meal": "Cină",
    "minutes": 35,
    "ingredients": [
      "150 g file de cod fără oase",
      "250 g cartofi",
      "100 g mazăre",
      "1 lingură ulei de măsline",
      "zeamă de lămâie"
    ],
    "steps": [
      "Taie cartofii în cuburi și pune-i la cuptor cu ulei, la 200°C.",
      "După aproximativ 15 minute adaugă codul; coace până cartofii sunt moi, iar peștele este complet gătit (63°C în centru).",
      "Fierbe mazărea până este moale. Verifică fileul de oase înainte de servire și adaugă lămâie."
    ],
    "allergens": [
      "Pește"
    ],
    "icon": "🍽️"
  },
  {
    "age": "6-12-ani",
    "slug": "briose-sarate-dovlecel-branza",
    "title": "Brioșe sărate cu dovlecel și cașcaval",
    "meal": "Pachețel",
    "minutes": 35,
    "ingredients": [
      "2 ouă",
      "120 g făină de grâu",
      "100 g iaurt natural pasteurizat",
      "100 g dovlecel",
      "50 g cașcaval pasteurizat",
      "1 linguriță praf de copt",
      "1 lingură ulei"
    ],
    "steps": [
      "Rade dovlecelul și stoarce excesul de apă.",
      "Amestecă ouăle, iaurtul, uleiul, dovlecelul și cașcavalul ras, apoi făina cu praful de copt.",
      "Coace în forme la 180°C aproximativ 20–25 minute până centrul este complet copt. Răcește prompt și transportă la rece."
    ],
    "allergens": [
      "Gluten",
      "Ouă",
      "Lapte"
    ],
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "iaurt-fructe-cacao",
    "title": "Iaurt cu banană, fructe și cacao",
    "meal": "Gustare",
    "minutes": 10,
    "ingredients": [
      "150 g iaurt natural pasteurizat",
      "1/2 banană coaptă",
      "1 pară mică",
      "1 linguriță cacao neîndulcită"
    ],
    "steps": [
      "Spală para, îndepărtează cotorul și taie pulpa în bucăți.",
      "Pasează banana și amestecă iaurtul cu cacaua și banana.",
      "Adaugă para și servește imediat sau păstrează la frigider."
    ],
    "allergens": [
      "Lapte"
    ],
    "icon": "🍎"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-sandvis-mar-cascaval",
    "title": "Sandviș cu măr și cașcaval",
    "meal": "Pachețel",
    "minutes": 10,
    "ingredients": [
      "2 felii pâine integrală de grâu",
      "1/2 măr",
      "40 g cașcaval pasteurizat",
      "1 linguriță unt pasteurizat"
    ],
    "steps": [
      "Spală mărul, îndepărtează cotorul și taie-l în felii subțiri.",
      "Unge pâinea cu unt și așază feliile de cașcaval și măr.",
      "Taie sandvișul în două și pune-l într-o cutie curată, apoi păstrează-l la rece."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "note": "Alături poți pune felii de castravete și o sticlă cu apă. Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-lipie-linte-ardei",
    "title": "Lipie cu cremă de linte și ardei copt",
    "meal": "Pachețel",
    "minutes": 15,
    "ingredients": [
      "1 lipie de grâu",
      "100 g linte fiartă și răcită",
      "1/2 ardei copt curățat",
      "1 linguriță ulei de măsline",
      "zeamă de lămâie"
    ],
    "steps": [
      "Zdrobește lintea cu uleiul și puțină zeamă de lămâie.",
      "Întinde crema pe lipie și așază ardeiul copt tăiat felii.",
      "Rulează lipia, taie în bucăți și pune la frigider până la plecare."
    ],
    "allergens": [
      "Gluten"
    ],
    "note": "Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-pita-naut-morcov",
    "title": "Pită cu pastă de năut și morcov",
    "meal": "Pachețel",
    "minutes": 10,
    "ingredients": [
      "1 pită de grâu",
      "100 g năut fiert și scurs",
      "1 morcov mic",
      "1 linguriță ulei de măsline",
      "zeamă de lămâie"
    ],
    "steps": [
      "Pasează năutul cu ulei și puțină zeamă de lămâie.",
      "Spală, curăță și rade fin morcovul.",
      "Umple pita cu pasta și morcovul ras; ambalează și păstrează la rece."
    ],
    "allergens": [
      "Gluten"
    ],
    "note": "Pasta nu conține tahini în această variantă. Verifică și eticheta pitei. Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-tortilla-cartofi-ardei",
    "title": "Tortilla cu cartofi și ardei",
    "meal": "Pachețel",
    "minutes": 30,
    "ingredients": [
      "2 ouă",
      "1 cartof mediu",
      "1/2 ardei roșu",
      "1 linguriță ulei"
    ],
    "steps": [
      "Curăță cartoful, taie-l în cuburi mici și fierbe-l până se înmoaie.",
      "Gătește ardeiul mărunțit în ulei, adaugă cartofii și ouăle bătute.",
      "Gătește la foc mic, cu capac, până ouăle sunt complet închegate; răcește prompt și taie în felii."
    ],
    "allergens": [
      "Ouă"
    ],
    "note": "Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-turtite-morcov-ricotta",
    "title": "Turtițe cu morcov și ricotta",
    "meal": "Pachețel",
    "minutes": 25,
    "ingredients": [
      "1 morcov mic",
      "100 g ricotta pasteurizată",
      "1 ou",
      "70 g făină de grâu",
      "1 linguriță ulei"
    ],
    "steps": [
      "Rade fin morcovul și amestecă-l cu ricotta, oul și făina.",
      "Formează turtițe mici și coace-le în tigaie cu puțin ulei, la foc moderat, pe ambele părți.",
      "Verifică să fie complet gătite și răcește-le prompt înainte de a le pune în cutie."
    ],
    "allergens": [
      "Gluten",
      "Lapte",
      "Ouă"
    ],
    "note": "Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-sandvis-ton-fasole",
    "title": "Sandviș cu ton și pastă de fasole albă",
    "meal": "Pachețel",
    "minutes": 10,
    "ingredients": [
      "2 felii pâine de grâu",
      "50 g ton la conservă în apă, scurs",
      "60 g fasole albă fiartă și scursă",
      "zeamă de lămâie",
      "1/4 castravete"
    ],
    "steps": [
      "Pasează fasolea cu puțină zeamă de lămâie și încorporează tonul mărunțit, verificând să nu rămână oase.",
      "Spală castravetele și feliază-l subțire.",
      "Întinde pasta pe pâine, adaugă castravetele și păstrează sandvișul la rece."
    ],
    "allergens": [
      "Gluten",
      "Pește"
    ],
    "note": "Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-pita-legume-ricotta",
    "title": "Pită cu legume coapte și ricotta",
    "meal": "Pachețel",
    "minutes": 25,
    "ingredients": [
      "1 pită de grâu",
      "1/2 dovlecel",
      "1/2 ardei",
      "50 g ricotta pasteurizată",
      "1 linguriță ulei de măsline"
    ],
    "steps": [
      "Taie dovlecelul și ardeiul în bucăți subțiri și coace-le la 200°C până se înmoaie.",
      "Răcește prompt legumele la frigider.",
      "Întinde ricotta în pită, adaugă legumele reci și ambalează."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "note": "Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-cuscus-mazare-rosii",
    "title": "Cușcuș cu mazăre și roșii",
    "meal": "Pachețel",
    "minutes": 20,
    "ingredients": [
      "60 g cușcuș de grâu",
      "60 g mazăre congelată",
      "1 roșie",
      "1 linguriță ulei de măsline",
      "zeamă de lămâie"
    ],
    "steps": [
      "Prepară cușcușul conform ambalajului și fierbe mazărea până este moale.",
      "Răcește prompt cușcușul și mazărea la frigider; spală și taie roșia.",
      "Amestecă ingredientele cu ulei și lămâie. Pune-le într-o caserolă etanșă."
    ],
    "allergens": [
      "Gluten"
    ],
    "note": "Adaugă o furculiță și un fruct la alegere. Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-patratele-mar-ovaz",
    "title": "Pătrățele coapte cu măr și ovăz",
    "meal": "Pachețel",
    "minutes": 30,
    "ingredients": [
      "1 măr",
      "1 ou",
      "80 g fulgi fini de ovăz",
      "1/2 banană coaptă",
      "scorțișoară opțional"
    ],
    "steps": [
      "Rade mărul și pasează banana. Amestecă-le cu oul, ovăzul și scorțișoara.",
      "Întinde compoziția într-o formă mică tapetată și coace la 180°C aproximativ 20–25 de minute, până este complet gătită.",
      "Răcește prompt și taie în pătrățele."
    ],
    "allergens": [
      "Gluten",
      "Ouă"
    ],
    "note": "Poți servi cu un fruct și iaurt simplu păstrat la rece. Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-rulouri-lipie-spanac",
    "title": "Rulouri de lipie cu spanac și brânză",
    "meal": "Pachețel",
    "minutes": 15,
    "ingredients": [
      "1 lipie de grâu",
      "50 g brânză proaspătă pasteurizată",
      "1 mână spanac",
      "1 linguriță ulei de măsline"
    ],
    "steps": [
      "Spală spanacul și gătește-l în tigaie cu ulei până se înmoaie.",
      "Răcește prompt spanacul, apoi mărunțește-l și amestecă-l cu brânza.",
      "Întinde pe lipie, rulează strâns și taie în rondele late."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "note": "Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-sandvis-curcan-avocado",
    "title": "Sandviș cu curcan și avocado",
    "meal": "Pachețel",
    "minutes": 10,
    "ingredients": [
      "2 felii pâine de grâu",
      "70 g piept de curcan deja gătit și păstrat la frigider",
      "1/4 avocado copt",
      "zeamă de lămâie",
      "1/4 ardei"
    ],
    "steps": [
      "Pasează avocado cu zeama de lămâie și întinde-l pe pâine.",
      "Adaugă curcanul feliat și ardeiul spălat, tăiat în fâșii subțiri.",
      "Închide sandvișul și ambalează-l imediat la rece."
    ],
    "allergens": [
      "Gluten"
    ],
    "note": "Răcește preparatul la frigider și transportă-l într-o geantă termoizolantă cu două surse reci.",
    "icon": "🎒"
  },
  {
    "age": "6-12-ani",
    "slug": "pachetel-cutie-crackers-fructe",
    "title": "Cutie crocantă cu crackers și fructe",
    "meal": "Pachețel",
    "minutes": 5,
    "ingredients": [
      "crackers simpli din grâu",
      "1 măr mic întreg",
      "1 mandarină întreagă",
      "1 plic de piure de fructe stabil la temperatura camerei, nedeschis"
    ],
    "steps": [
      "Spală și usucă mărul și mandarina.",
      "Pune crackers într-un compartiment uscat, iar fructele în altul.",
      "Adaugă plicul de piure nedeschis și o sticlă cu apă."
    ],
    "allergens": [
      "Gluten"
    ],
    "note": "Alege produse etichetate pentru păstrare la temperatura ambiantă înainte de deschidere. Adaptează cantitatea și combinația la apetitul copilului.",
    "icon": "🎒"
  },
  {
    "age": "3-6-ani",
    "slug": "gratin-cartofi-broccoli-branza",
    "title": "Gratin de cartofi și broccoli cu brânză",
    "meal": "Cină",
    "minutes": 40,
    "ingredients": [
      "250 g cartofi",
      "150 g broccoli",
      "100 ml lapte pasteurizat",
      "60 g cașcaval pasteurizat",
      "1 linguriță ulei"
    ],
    "steps": [
      "Fierbe cartofii feliați și broccoli până încep să se înmoaie.",
      "Pune legumele într-o tavă unsă, adaugă laptele și cașcavalul ras.",
      "Coace la 190°C până cartofii sunt moi și stratul de brânză este rumenit."
    ],
    "allergens": [
      "Lapte"
    ],
    "icon": "🍽️"
  },
  {
    "age": "3-6-ani",
    "slug": "supa-crema-mazare-cartof",
    "title": "Supă cremă de mazăre cu cartof",
    "meal": "Prânz",
    "minutes": 30,
    "ingredients": [
      "200 g mazăre",
      "1 cartof",
      "1 morcov mic",
      "500 ml apă",
      "1 linguriță ulei de măsline"
    ],
    "steps": [
      "Curăță și taie cartoful și morcovul.",
      "Fierbe împreună cu mazărea până legumele se strivesc ușor.",
      "Pasează supa și adaugă uleiul; ajustează consistența cu apă caldă."
    ],
    "allergens": [],
    "icon": "🍲"
  },
  {
    "age": "3-6-ani",
    "slug": "wafe-moi-mar-iaurt",
    "title": "Vafe moi cu măr și iaurt",
    "meal": "Mic dejun",
    "minutes": 20,
    "ingredients": [
      "1 măr ras fin",
      "1 ou",
      "100 g iaurt natural pasteurizat",
      "90 g făină de grâu",
      "1 linguriță praf de copt",
      "1 linguriță ulei"
    ],
    "steps": [
      "Amestecă oul, iaurtul și mărul, apoi adaugă făina și praful de copt.",
      "Unge aparatul de vafe și coace porții mici până sunt complet gătite.",
      "Răcește puțin și taie în bucăți potrivite copilului."
    ],
    "allergens": [
      "Gluten",
      "Lapte",
      "Ouă"
    ],
    "icon": "☀️"
  },
  {
    "age": "3-6-ani",
    "slug": "budinca-orez-mar",
    "title": "Budincă de orez cu măr și vanilie",
    "meal": "Gustare",
    "minutes": 30,
    "ingredients": [
      "60 g orez",
      "300 ml lapte pasteurizat",
      "1 măr",
      "vanilie opțional"
    ],
    "steps": [
      "Spală orezul și fierbe-l în lapte la foc mic, amestecând des.",
      "Adaugă mărul curățat și ras spre final și gătește până orezul este moale.",
      "Servește călduț, cu vanilie dacă dorești."
    ],
    "allergens": [
      "Lapte"
    ],
    "icon": "🍎"
  },
  {
    "age": "6-12-ani",
    "slug": "paste-crema-broccoli-mazare",
    "title": "Paste cu cremă de broccoli și mazăre",
    "meal": "Prânz",
    "minutes": 25,
    "ingredients": [
      "150 g paste de grâu",
      "120 g broccoli",
      "70 g mazăre",
      "50 g ricotta pasteurizată",
      "1 linguriță ulei"
    ],
    "steps": [
      "Fierbe pastele și separat broccoli și mazărea până se înmoaie.",
      "Pasează legumele cu ricotta și puțină apă de la paste.",
      "Amestecă sosul cu pastele și uleiul; servește cald."
    ],
    "allergens": [
      "Gluten",
      "Lapte"
    ],
    "icon": "🍲"
  },
  {
    "age": "6-12-ani",
    "slug": "chiftelute-linte-cartof-cuptor",
    "title": "Chifteluțe de linte și cartof la cuptor",
    "meal": "Cină",
    "minutes": 35,
    "ingredients": [
      "150 g linte fiartă și scursă",
      "1 cartof fiert",
      "1 ou",
      "30 g pesmet de grâu",
      "1 linguriță ulei"
    ],
    "steps": [
      "Zdrobește lintea și cartoful, apoi amestecă-le cu oul și pesmetul.",
      "Formează chifteluțe plate și așază-le pe o tavă unsă.",
      "Coace la 190°C aproximativ 20 de minute, până sunt complet gătite, întorcându-le la jumătate."
    ],
    "allergens": [
      "Ouă",
      "Gluten"
    ],
    "note": "Servește cu salată și un sos de iaurt, dacă familia îl tolerează.",
    "icon": "🍽️"
  },
  {
    "age": "6-12-ani",
    "slug": "toast-frantuzesc-para",
    "title": "Toast franțuzesc cu pară",
    "meal": "Mic dejun",
    "minutes": 15,
    "ingredients": [
      "2 felii pâine de grâu",
      "1 ou",
      "50 ml lapte pasteurizat",
      "1 pară coaptă",
      "1 linguriță ulei"
    ],
    "steps": [
      "Bate oul cu laptele și trece feliile de pâine prin amestec.",
      "Gătește pâinea în tigaie pe ambele părți, până oul este complet gătit.",
      "Spală para, îndepărtează cotorul, feliaz-o și servește alături."
    ],
    "allergens": [
      "Gluten",
      "Ouă",
      "Lapte"
    ],
    "icon": "☀️"
  },
  {
    "age": "6-12-ani",
    "slug": "briose-cacao-para-iaurt",
    "title": "Brioșe cu cacao și pară",
    "meal": "Gustare",
    "minutes": 35,
    "ingredients": [
      "1 pară coaptă",
      "1 ou",
      "120 g iaurt natural pasteurizat",
      "120 g făină de grâu",
      "1 lingură cacao neîndulcită",
      "1 linguriță praf de copt",
      "1 lingură ulei"
    ],
    "steps": [
      "Rade para și amestec-o cu oul, iaurtul și uleiul.",
      "Încorporează făina, cacaua și praful de copt; împarte compoziția în forme.",
      "Coace la 180°C aproximativ 20–25 de minute, până centrul este complet copt."
    ],
    "allergens": [
      "Gluten",
      "Lapte",
      "Ouă"
    ],
    "icon": "🍎"
  }
];
export const mealTypes = ["Mic dejun", "Prânz", "Cină", "Gustare", "Pachețel"] as const;
export const declaredAllergens = ["Gluten", "Lapte", "Ouă", "Susan", "Pește"] as const;
export const getRecipe = (slug: string) => recipes.find(r => r.slug === slug);
export const getRecipeGroup = (age: string) => recipeGroups.find(g => g.id === age);
