// Interface baseada nas operações mostradas no diagrama.
export interface Emprestimo {
  getData(): Date;
  setData(data: Date): void;

  verificarDisponibilidade(): boolean;
  marcarEmprestado(): void;
  devolver(): void;
  informarPrazo(): number;
  getDataEmprestimo(): Date;
  setDataEmprestimo(data: Date): void;
  getDataPrevista(): Date;
  setDataPrevista(data: Date): void;
}
