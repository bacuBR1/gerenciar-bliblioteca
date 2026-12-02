"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Livro = void 0;
const Item_1 = require("./Item");
class Livro extends Item_1.Item {
    constructor(codigo, titulo) {
        super(codigo, titulo);
        this.tempoEmprestimo = 14;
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
exports.Livro = Livro;
