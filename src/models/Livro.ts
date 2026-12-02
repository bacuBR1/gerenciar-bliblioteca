import { Item } from "./Item";

export class Livro extends Item {
  private tempoEmprestimo: number;

  constructor(codigo: string, titulo: string) {
    super(codigo, titulo);
    this.tempoEmprestimo = 14;
  }

  getTempoEmprestimo(): number {
    return this.tempoEmprestimo;
  }

  setTempoEmprestimo(tempo: number): void {
    this.tempoEmprestimo = tempo;
  }

  informarPrazo(): number {
    return this.tempoEmprestimo;
  }
}
