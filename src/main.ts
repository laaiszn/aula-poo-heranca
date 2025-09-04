import Aluno from "./Aluno.js";
import Professor from "./Professor.js";

//instaciando  professor
let prof: Professor = new Professor("Renato Oliveira", 99782947, "renato@email.com", 223344);

//instaciando aluno
let aluno1: Aluno = new Aluno(
    "Laís Zanqueta", 
    49201291943, 
    "lais@email.com", 
    43532452
);
let aluno2: Aluno = new Aluno("Felis berto",
     49201291944,
      "felis@email.com", 
      43532453
    );

    prof.apresentar();
    prof.darAula();

    aluno1.apresentar();
    aluno1.estudar();

    aluno2.apresentar();
    aluno2.estudar();