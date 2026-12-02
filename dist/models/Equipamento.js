"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Equipamento = void 0;
const Item_1 = require("./Item");
class Equipamento extends Item_1.Item {
    constructor(codigo, titulo) {
        super(codigo, titulo);
        this.tempoEmprestimo = 1;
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
exports.Equipamento = Equipamento;
