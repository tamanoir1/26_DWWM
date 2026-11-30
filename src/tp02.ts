type Ville = {
    nom: string
    population: number
}

function isVille(param: unknown): param is Ville {
  return typeof param === "object"
    && param !== null
    && "nom" in param
    && typeof param.nom === "string"
    && "population" in param
    && typeof param.population === "number";
}

const v: unknown = {
  nom: "Marseille",
  population: 10000
};

if (isVille(v)===true) {
    console.log(v.nom,v.population)
}
else {
    console.log("pas une ville")
}