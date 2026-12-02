import { Livro } from "./models/Livro";
import { DVD } from "./models/DVD";
import { Periodico } from "./models/Periodico";
import { Equipamento } from "./models/Equipamento";
import { Usuario } from "./models/Usuario";

const livro1 = new Livro("L01", "Dom Casmurro");
const livro2 = new Livro("L02", "O Pequeno Príncipe");

const dvd1 = new DVD("D01", "Documentário da Natureza");
const dvd2 = new DVD("D02", "Filme Educativo");

const periodico1 = new Periodico("P01", "Revista de Tecnologia");
const periodico2 = new Periodico("P02", "Revista de Ciências");

const equipamento1 = new Equipamento("E01", "Calculadora");
const equipamento2 = new Equipamento("E02", "Projetor");

const usuario1 = new Usuario("2024001", "Ana");
const usuario2 = new Usuario("2024002", "Carlos");
const usuario3 = new Usuario("2024003", "Marina", true);

console.log("--- USUÁRIOS ---");
console.log(usuario1.getMatricula(), usuario1.getNome(), usuario1.getBloqueado());
console.log(usuario2.getMatricula(), usuario2.getNome(), usuario2.getBloqueado());
console.log(usuario3.getMatricula(), usuario3.getNome(), usuario3.getBloqueado());

console.log("\\n--- PRAZOS DOS ITENS ---");
console.log(livro1.getTitulo(), "-", livro1.informarPrazo(), "dias");
console.log(dvd1.getTitulo(), "-", dvd1.informarPrazo(), "dias");
console.log(periodico1.getTitulo(), "-", periodico1.informarPrazo(), "dias");
console.log(equipamento1.getTitulo(), "-", equipamento1.informarPrazo(), "dia");

console.log("\\n--- EMPRÉSTIMOS DE EXEMPLO ---");
livro1.marcarEmprestado();
dvd1.marcarEmprestado();
equipamento1.marcarEmprestado();

console.log(livro1.getTitulo(), "disponível?", livro1.verificarDisponibilidade());
console.log(dvd1.getTitulo(), "disponível?", dvd1.verificarDisponibilidade());
console.log(equipamento1.getTitulo(), "disponível?", equipamento1.verificarDisponibilidade());

console.log("\\n--- DATAS ---");
console.log("Livro emprestado em:", livro1.getDataEmprestimo().toLocaleDateString("pt-BR"));
console.log("Previsão de devolução:", livro1.getDataPrevista().toLocaleDateString("pt-BR"));

console.log("\\n--- DEVOLUÇÕES ---");
livro1.devolver();
dvd1.devolver();

console.log("Livro disponível após devolução?", livro1.verificarDisponibilidade());
console.log("DVD disponível após devolução?", dvd1.verificarDisponibilidade());

console.log("\\n--- OUTROS ITENS CADASTRADOS ---");
console.log(livro2.getCodigo(), livro2.getTitulo());
console.log(dvd2.getCodigo(), dvd2.getTitulo());
console.log(periodico2.getCodigo(), periodico2.getTitulo());
console.log(equipamento2.getCodigo(), equipamento2.getTitulo());
