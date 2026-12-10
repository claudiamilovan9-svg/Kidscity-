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
  }
];
export const mealTypes = ["Mic dejun", "Prânz", "Cină", "Gustare", "Pachețel"] as const;
export const declaredAllergens = ["Gluten", "Lapte", "Ouă", "Susan"] as const;
export const getRecipe = (slug: string) => recipes.find(r => r.slug === slug);
export const getRecipeGroup = (age: string) => recipeGroups.find(g => g.id === age);
