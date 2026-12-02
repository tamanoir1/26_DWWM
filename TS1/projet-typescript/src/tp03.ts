type Apprenant = {
    nom : string
    age : number
    moyenne : number
}

const apprenants: Apprenant[] = [
  { nom: "Alice", age: 22, moyenne: 15 },
  { nom: "Bob", age: 17, moyenne: 9 },
  { nom: "Charlie", age: 25, moyenne: 12 },
  { nom: "Diana", age: 19, moyenne: 18 },
  { nom: "Eric", age: 16, moyenne: 14 }
];

const admis: Apprenant[] = apprenants.filter(
  (apprenant) => apprenant.moyenne >= 10
);

for (const apprenant of admis) {
  console.log(apprenant.nom);
}