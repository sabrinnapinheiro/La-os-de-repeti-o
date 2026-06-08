let nota1 = Number (prompt("Qual sua nota em html ?"))
let nota2 = Number (prompt("Qual sua nota em css ?"))
let nota3 = Number (prompt("Qual sua nota em JavaScript ?"))
let nota4 = Number (prompt("Qual sua nota em GitHub ?"))

let soma = (nota1 + nota2 + nota3 + nota4) /4
alert(soma)

if(soma >= 7){
    alert("APROVADO")
}else if (soma >= 6){
    alert("APROVADO PELO CONSELHO")
}else{
    alert("REPROVADO")
}






