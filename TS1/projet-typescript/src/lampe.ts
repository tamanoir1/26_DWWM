class Lampe {
    private allumee: boolean = false;

    allumer(): void {
        this.allumee = true;
    }

    eteindre(): void {
        this.allumee = false;
    }

    estAllumee(): boolean {
        return this.allumee;
    }
}

const lampe = new Lampe();
console.log(lampe.estAllumee()); // false
lampe.allumer();
console.log(lampe.estAllumee()); // true
lampe.eteindre();
console.log(lampe.estAllumee()); // false