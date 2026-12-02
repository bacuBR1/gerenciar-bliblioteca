"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Periodico = void 0;
const Item_1 = require("./Item");
class Periodico extends Item_1.Item {
    constructor(codigo, titulo) {
        super(codigo, titulo);
        this.tempoEmprestimo = 3;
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
exports.Periodico = Periodico;
