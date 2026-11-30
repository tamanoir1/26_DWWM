"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isVille(param) {
    return typeof param === "object"
        && param !== null
        && "nom" in param
        && typeof param.nom === "string"
        && "population" in param
        && typeof param.population === "number";
}
const v = {
    nom: "Marseille",
    population: 10000
};
if (isVille(v) === true) {
    console.log(v.nom, v.population);
}
else {
    console.log("pas une ville");
}
//# sourceMappingURL=tp02.js.map