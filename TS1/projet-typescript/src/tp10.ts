abstract class Operation {
    constructor(
        public date: string,
        public montant: number
    ) {}

    abstract getType(): string;
}

class Credit extends Operation {
    getType(): string {
        return "CREDIT";
    }
}

class Debit extends Operation {
    getType(): string {
        return "DEBIT";
    }
}

const operations: Operation[] = [
    new Credit("2026-12-01", 100),
    new Debit("2026-12-02", 25),
    new Credit("2026-12-03", 50),
    new Debit("2026-12-04", 10)
];

for (const operation of operations) {
    console.log(operation.date, operation.montant, operation.getType());
}

const montantGlobal = operations.reduce(
    (total, operation) =>
        total + (operation instanceof Credit ? operation.montant : -operation.montant),
    0
);

console.log("Montant global :", montantGlobal);