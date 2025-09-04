import pessoa from "./Pessoa.js"

class Professor extends pessoa {
private numldFuncionario: number;
constructor(
    _nome: string,
    _cpf: number,
    _email: string,
    _numldFuncionario: number
) {
super(_nome, _cpf, _email);
this.numldFuncionario = _numldFuncionario;
}
public getNumldFuncionario(): number {
    return this.numldFuncionario;
}
public setNumldFuncionario(numldFuncionario: number): void {
    this.numldFuncionario = numldFuncionario;
}

public darAula(): void {
    console.log(`o professor ${this.getNome()} está dando aula`);

}
}
export default Professor;