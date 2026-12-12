export default function RecipeSafety({ infant = false }: { infant?: boolean }) {
  return <aside className="recipe-safety" aria-label="Informații de siguranță">
    <strong>{infant ? "Important pentru diversificare" : "Informații pentru părinți"}</strong>
    {infant && <ul>
      <li>Diversificarea începe în jurul vârstei de 6 luni, când copilul este pregătit; laptele matern sau formula rămân băutura principală în primul an.</li>
      <li>Alege textura în funcție de abilitățile copilului. Nu adăuga sare sau zahăr în mâncarea bebelușului; nu oferi miere înainte de 12 luni. Evită zahărul adăugat și la copiii mici. Încearcă alimentele alergene noi separat, în cantități mici, și discută cu pediatrul dacă există alergii, eczemă sau dificultăți de alimentație.</li>
    </ul>}
    <p>Vârsta este orientativă, iar cantitățile sunt pentru preparat, nu o porție obligatorie. Supraveghează copilul când mănâncă, adaptează consistența și dimensiunea bucăților și evită alimentele cu risc de înec. Gătește complet ouăle și carnea; folosește produse lactate pasteurizate și păstrează la rece alimentele perisabile.</p>
    <p>Alergenii afișați provin din ingredientele enumerate; verifică etichetele produselor și contaminarea încrucișată. Rețetele sunt idei culinare editoriale, nu un plan alimentar medical și nu au fost validate individual de un pediatru.</p>
    <p className="recipe-sources">Surse pentru recomandările generale: <a href="https://www.nhs.uk/baby/weaning-and-feeding/babys-first-solid-foods/" target="_blank" rel="noopener noreferrer">NHS – primele alimente</a> · <a href="https://www.nhs.uk/baby/weaning-and-feeding/foods-to-avoid-giving-babies-and-young-children/" target="_blank" rel="noopener noreferrer">NHS – alimente de evitat</a> · <a href="https://www.nhs.uk/baby/weaning-and-feeding/food-allergies-in-babies-and-young-children/" target="_blank" rel="noopener noreferrer">NHS – alergii</a> · <a href="https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html" target="_blank" rel="noopener noreferrer">CDC – risc de înec</a> · <a href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures" target="_blank" rel="noopener noreferrer">FoodSafety.gov – temperaturi de gătire</a>.</p>
  </aside>;
}
