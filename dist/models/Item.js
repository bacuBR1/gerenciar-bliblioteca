"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Item = void 0;
const BibliotecaException_1 = require("../exceptions/BibliotecaException");
class Item {
    constructor(codigo, titulo) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.estaDisponivel = true;
        this.data = new Date();
        this.dataEmprestimo = new Date();
        this.dataPrevista = new Date();
    }
    // Getters e setters dos atributos de Item
    getCodigo() {
        return this.codigo;
    }
    setCodigo(codigo) {
        this.codigo = codigo;
    }
    getTitulo() {
        return this.titulo;
    }
    setTitulo(titulo) {
        this.titulo = titulo;
    }
    getEstaDisponivel() {
        return this.estaDisponivel;
    }
    setEstaDisponivel(disponivel) {
        this.estaDisponivel = disponivel;
    }
    getData() {
        return this.data;
    }
    setData(data) {
        this.data = data;
    }
    getDataEmprestimo() {
        return this.dataEmprestimo;
    }
    setDataEmprestimo(data) {
        this.dataEmprestimo = data;
    }
    getDataPrevista() {
        return this.dataPrevista;
    }
    setDataPrevista(data) {
        this.dataPrevista = data;
    }
    verificarDisponibilidade() {
        return this.estaDisponivel;
    }
    marcarEmprestado() {
        if (!this.estaDisponivel) {
            throw new BibliotecaException_1.ItemIndisponivelException();
        }
        this.estaDisponivel = false;
        this.dataEmprestimo = new Date();
        this.dataPrevista = new Date();
        this.dataPrevista.setDate(this.dataPrevista.getDate() + this.informarPrazo());
    }
    devolver() {
        this.estaDisponivel = true;
    }
}
exports.Item = Item;
