"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DVD = void 0;
const Item_1 = require("./Item");
class DVD extends Item_1.Item {
    constructor(codigo, titulo) {
        super(codigo, titulo);
        this.tempoEmprestimo = 7;
    }
    getTempoEmprestimo() {
        return this.tempoEmprestimo;
    }
    setTempoEmprestimo(tempo) {
        this.tempoEmprestimo = tempo;
    }
    informarPrazo() {
        return this.tempoEmprestimo;
    }
}
exports.DVD = DVD;
