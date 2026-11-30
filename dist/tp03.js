"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apprenants = [
    { nom: "Alice", age: 22, moyenne: 15 },
    { nom: "Bob", age: 17, moyenne: 9 },
    { nom: "Charlie", age: 25, moyenne: 12 },
    { nom: "Diana", age: 19, moyenne: 18 },
    { nom: "Eric", age: 16, moyenne: 14 }
];
const admis = apprenants.filter((apprenant) => apprenant.moyenne >= 10);
for (const apprenant of admis) {
    console.log(apprenant.nom);
}
//# sourceMappingURL=tp03.js.map