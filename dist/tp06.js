"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class departements {
    nom;
    code;
    constructor(nom, code) {
        this.nom = nom;
        this.code = code;
    }
    upper() {
        console.log(this.nom.toUpperCase());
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
//h.upper();
//# sourceMappingURL=tp06.js.map