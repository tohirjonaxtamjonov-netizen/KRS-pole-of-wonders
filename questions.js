// Each question has 3 versions: uz (Uzbek), ru (Russian), en (English).
// Each version has: question (shown) and answer (hidden word; spaces are allowed and must be typed).
// To add a question, copy a whole block, separate blocks with a comma.
const QUESTIONS = [
  {
    uz: { question: "Tish emali va dentinning asosiy mineral tarkibini tashkil etuvchi, kalsiy, fosfat va gidroksil guruhlaridan tuzilgan kristall modda qanday ataladi?", answer: "GIDROKSIAPATIT" },
    ru: { question: "Как называется кристаллическое вещество, состоящее из кальция, фосфата и гидроксильных групп, составляющее основной минеральный состав эмали и дентина зуба?", answer: "ГИДРОКСИАПАТИТ" },
    en: { question: "What is the crystalline substance, made of calcium, phosphate and hydroxyl groups, that forms the main mineral composition of tooth enamel and dentin?", answer: "HYDROXYAPATITE" }
  },
  {
    uz: { question: "Issiqlikka chidamsiz tibbiy asboblarni yuqori darajada dezinfeksiya qilish uchun ishlatiladigan, OPA qisqartmasi bilan ma’lum bo‘lgan kimyoviy vosita qanday ataladi?", answer: "ORTOFTALALDEGID" },
    ru: { question: "Как называется химическое средство, известное под аббревиатурой OPA, применяемое для дезинфекции высокого уровня термолабильных медицинских инструментов?", answer: "ОРТОФТАЛЕВЫЙ АЛЬДЕГИД" },
    en: { question: "What is the chemical agent known by the abbreviation OPA, used for high-level disinfection of heat-sensitive medical instruments?", answer: "ORTHOPHTHALALDEHYDE" }
  },
  {
    uz: { question: "Yorug‘lik ta’sirida faol zarrachalar hosil qilib, kompozit materialning polimerizatsiya reaksiyasini boshlashga xizmat qiluvchi kimyoviy moddalar qanday ataladi?", answer: "FOTOINITSIATORLAR" },
    ru: { question: "Как называются химические вещества, которые под действием света образуют активные частицы и запускают реакцию полимеризации композитного материала?", answer: "ФОТОИНИЦИАТОРЫ" },
    en: { question: "What are the chemical substances called that form active particles under light and start the polymerization reaction of a composite material?", answer: "PHOTOINITIATORS" }
  },
  {
    uz: { question: "Kompozit plombalash materiallari tarkibida organik matritsani hosil qiluvchi monomerlar qanday ataladi?", answer: "DIMETAKRILAT" },
    ru: { question: "Как называются мономеры, образующие органическую матрицу в составе композитных пломбировочных материалов?", answer: "ДИМЕТАКРИЛАТ" },
    en: { question: "What are the monomers that form the organic matrix in composite filling materials called?", answer: "DIMETHACRYLATE" }
  },
  {
    uz: { question: "Davolanmagan tish kariyesi natijasida yuzaga kelishi mumkin bo‘lgan, og‘ir holatlarda hatto o‘limga olib keluvchi asorat qanday kasallik hisoblanadi?", answer: "OSTEOMIYELIT" },
    ru: { question: "Какое заболевание является осложнением нелеченого кариеса зуба, способным в тяжёлых случаях привести даже к смерти?", answer: "ОСТЕОМИЕЛИТ" },
    en: { question: "Which disease is the complication of untreated tooth caries that can, in severe cases, even lead to death?", answer: "OSTEOMYELITIS" }
  },
  {
    uz: { question: "Emal a’zosida ichki emal epiteliysi bilan yulduzsimon retikulum orasida joylashgan hujayralar qavati qanday nomlanadi?", answer: "STRATUM INTERMEDIUM" },
    ru: { question: "Как называется слой клеток, расположенный в эмалевом органе между внутренним эмалевым эпителием и звёздчатым ретикулумом?", answer: "ПРОМЕЖУТОЧНЫЙ СЛОЙ" },
    en: { question: "What is the layer of cells located in the enamel organ between the inner enamel epithelium and the stellate reticulum called?", answer: "STRATUM INTERMEDIUM" }
  },
  {
    uz: { question: "Kompozit plombalash materiallari tarkibidagi noorganik to‘ldiruvchi zarrachalarning o‘lchami bo‘yicha taqsimlanishini aniqlash usuli qanday ataladi?", answer: "GRANULOMETRIYA" },
    ru: { question: "Как называется метод определения распределения по размерам частиц неорганического наполнителя в составе композитных пломбировочных материалов?", answer: "ГРАНУЛОМЕТРИЯ" },
    en: { question: "What is the method for determining the size distribution of the inorganic filler particles in composite filling materials called?", answer: "GRANULOMETRY" }
  },
  {
    uz: { question: "Yuqori va pastki jag‘lar, barcha tishlar hamda ularning atrofidagi anatomik tuzilmalarni bitta umumiy rentgen tasvirida aks ettiruvchi tekshirish usuli qanday ataladi?", answer: "ORTOPANTOMOGRAFIYA" },
    ru: { question: "Как называется метод обследования, отражающий верхнюю и нижнюю челюсти, все зубы и окружающие их анатомические структуры на одном общем рентгеновском снимке?", answer: "ОРТОПАНТОМОГРАФИЯ" },
    en: { question: "What is the examination method that shows the upper and lower jaws, all teeth and the surrounding anatomical structures in a single overall X-ray image called?", answer: "ORTHOPANTOMOGRAPHY" }
  },
  {
    uz: { question: "Kompozit restavratsiyada tish bo‘shlig‘ining adgeziv bilan birikkan devorlari yuzasining erkin (birikmagan) yuzasiga nisbati qanday ataladi?", answer: "KONFIGURATSION FAKTOR" },
    ru: { question: "Как называется в композитной реставрации отношение площади поверхности стенок полости зуба, связанных с адгезивом, к площади свободной (несвязанной) поверхности?", answer: "КОНФИГУРАЦИОННЫЙ ФАКТОР" },
    en: { question: "In composite restoration, what is the ratio of the surface area of the cavity walls bonded with adhesive to the free (unbonded) surface area called?", answer: "CONFIGURATION FACTOR" }
  },
  {
    uz: { question: "Shishaionomer sementning suyuq komponenti tarkibiga kiruvchi asosiy polimer kislota qanday ataladi?", answer: "POLIAKRIL KISLOTASI" },
    ru: { question: "Как называется основная полимерная кислота, входящая в состав жидкого компонента стеклоиономерного цемента?", answer: "ПОЛИАКРИЛОВАЯ КИСЛОТА" },
    en: { question: "What is the main polymer acid in the liquid component of glass ionomer cement called?", answer: "POLYACRYLIC ACID" }
  }
];
