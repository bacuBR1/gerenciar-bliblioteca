import { Emprestimo } from "../interfaces/Emprestimo";
import { ItemIndisponivelException } from "../exceptions/BibliotecaException";

export abstract class Item implements Emprestimo {
  private codigo: string;
  private titulo: string;
  private estaDisponivel: boolean;
  private data: Date;
  private dataEmprestimo: Date;
  private dataPrevista: Date;

  constructor(codigo: string, titulo: string) {
    this.codigo = codigo;
    this.titulo = titulo;
    this.estaDisponivel = true;
    this.data = new Date();
    this.dataEmprestimo = new Date();
    this.dataPrevista = new Date();
  }

  // Getters e setters dos atributos de Item
  getCodigo(): string {
    return this.codigo;
  }

  setCodigo(codigo: string): void {
    this.codigo = codigo;
  }

  getTitulo(): string {
    return this.titulo;
  }

  setTitulo(titulo: string): void {
    this.titulo = titulo;
  }

  getEstaDisponivel(): boolean {
    return this.estaDisponivel;
  }

  setEstaDisponivel(disponivel: boolean): void {
    this.estaDisponivel = disponivel;
  }

  getData(): Date {
    return this.data;
  }

  setData(data: Date): void {
    this.data = data;
  }

  getDataEmprestimo(): Date {
    return this.dataEmprestimo;
  }

  setDataEmprestimo(data: Date): void {
    this.dataEmprestimo = data;
  }

  getDataPrevista(): Date {
    return this.dataPrevista;
  }

  setDataPrevista(data: Date): void {
    this.dataPrevista = data;
  }

  verificarDisponibilidade(): boolean {
    return this.estaDisponivel;
  }

  marcarEmprestado(): void {
    if (!this.estaDisponivel) {
      throw new ItemIndisponivelException();
    }

    this.estaDisponivel = false;
    this.dataEmprestimo = new Date();
    this.dataPrevista = new Date();
    this.dataPrevista.setDate(
      this.dataPrevista.getDate() + this.informarPrazo()
    );
  }

  devolver(): void {
    this.estaDisponivel = true;
  }

  abstract informarPrazo(): number;
}
