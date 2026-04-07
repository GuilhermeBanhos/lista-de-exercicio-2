//  Idade
function exercicio1() {
    let nascimento = prompt("Digite seu ano de nascimento:");
    let atual = prompt("Digite o ano atual:");

    let idade = atual - nascimento;
    let idade2050 = 2050 - nascimento;

    alert("Idade atual: " + idade);
    alert("Idade em 2050: " + idade2050);
}

//  Salário
function exercicio2() {
    let salario = prompt("Digite seu salário:");

    let novo = salario * 1.25;

    alert("Novo salário: " + novo);
}

//  Temperatura
function exercicio3() {
    let c = prompt("Digite a temperatura em Celsius:");

    let f = (c * 1.8) + 32;

    alert("Fahrenheit: " + f);
}

//  Média
function exercicio4() {
    let n1 = prompt("Nota 1:");
    let n2 = prompt("Nota 2:");
    let n3 = prompt("Nota 3:");

    let media = (Number(n1) + Number(n2) + Number(n3)) / 3;

    alert("Média: " + media);
}

// Hipotenusa
function exercicio5() {
    let b = prompt("Cateto 1:");
    let c = prompt("Cateto 2:");

    let a = Math.sqrt(Math.pow(b, 2) + Math.pow(c, 2));

    alert("Hipotenusa: " + a);
}

//  Esfera
function exercicio6() {
    let r = prompt("Raio:");

    let C = 2 * Math.PI * r;
    let A = 4 * Math.PI * Math.pow(r, 2);
    let V = (4/3) * Math.PI * Math.pow(r, 3);

    alert("Comprimento: " + C);
    alert("Área: " + A);
    alert("Volume: " + V);
}