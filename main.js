// dentro dos objetos eu posso ter quantas variaveis e quantas funcoes eu precisar
let gym = {
    //Chave:valor
    nome: "Gabriel Ganley",
    idade: 22,
    aniversario: "19/08/2003",
    falecimento: "23/05/2026",
    frase: "Isso que é treino filho, o resto é aquela velha firula",
    apresentacao: function (){
        // comando this -> ele é uma referencia a ele mesmo
        return `Informações \n Nome: ${this.nome} \n Idade: ${this.idade} \n Aniversario: ${this.aniversario} \n Falecimento ${this.falecimento} \n Frase: ${this.frase}`
    }
}

gym.frase = "O esforço vai vencer o talento" // atualiza qualquer informação

console.log(gym.apresentacao())