"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class departements {
    nom;
    code;
    constructor(nom, code) {
        this.nom = nom;
        this.code = code;
    }
}
class villes {
    nom;
    pop;
    departement;
    constructor(nom, pop, departement) {
        this.nom = nom;
        this.pop = pop;
        this.departement = departement;
    }
}
let h = new departements('Hérault', '34000');
let m = new villes('montpellier', 300000, h);
// test
//console.log(m.nom,m.pop,m.departement.nom,m.departement.code)
//# sourceMappingURL=tp05.js.map