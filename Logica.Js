// Digite 2 numeros e irei te devolver o maior.
function exercicio1(){
    const form = document.querySelector('#form');
    const resultado = document.querySelector('#resultado');
    
    function recebeEventoForm (evento){
        evento.preventDefault();

        const number1 = Number(form.querySelector('#number1').value);
        const number2 = Number(form.querySelector('#number2').value);
        const max = (x, y) => x > y ? x : y;
        const maxNumber = max(number1, number2);
        resultado.innerHTML = `<div class='valid'>O maior numero é ${maxNumber}</div>`;
        
    }
    document.getElementById("form").addEventListener('submit', recebeEventoForm);
}

exercicio1();


/*
// Digite a altura e a largura da imagem e te direi se ela está no modo paisagem ou retrato.

const imageOrientation = (x, y) => x > y ? "Portrait (retrato)" : "Landscape (paisagem)";
console.log(imageOrientation(1920, 1080));

/* FizzBuzz - Numero divisivel por 3 = fizz, numero divisivel por 5 = buzz,
numero divisivel por 3 e 5 = fizzbuzz, numero não divisivel por 3 ou 5 =
retorna o proprio numero, checar se o numero é um numero, se não for = retorna o valor
usar a função com numeros de 0 a 100. */

function buzzfizz(){
    const form = document.querySelector('#fizzbuzz');
    const resultado = document.querySelector('#resultado2');

    function recebeEventoForm (evento){
        evento.preventDefault();

        let numeroRecebido = Number(form.querySelector('#number').value);

        if (numeroRecebido%3 === 0 && numeroRecebido%5 === 0){
            numeroRecebido = "fizzbuzz";
        } else if (numeroRecebido%3 === 0){
            numeroRecebido = "fizz";
        } else if (numeroRecebido%5 === 0){
            numeroRecebido = "buzz";
        } else {
            numeroRecebido;
        }

        resultado.innerHTML = `<div class='valid'>O numero é ${numeroRecebido}</div>`;
        
        
    }
    document.getElementById("fizzbuzz").addEventListener('submit', recebeEventoForm);
}

    /*let numeroRecebido = numero;
    
    if (numero%3 === 0 && numero%5 === 0){
        return numeroRecebido = "fizzbuzz";
    } else if (numero%3 === 0){
        return numeroRecebido = "fizz";
    } else if (numero%5 === 0){
        return numeroRecebido = "buzz";
    } else {
        return numeroRecebido;
    }
}

for(let i = 0; i<=100; i++){
    console.log(i, buzzfizz(i));
}
*/

buzzfizz();

function tabela(){
    const form = document.querySelector('#table');
    const resultado = document.querySelector('#resultado3');

    function recebeEventoForm (evento){
        evento.preventDefault();
        let conteudoTabela = `<table class="tabelaFizzBuzz"><thead><tr><th>Numero</th><th>Resposta</th></tr></thead><tbody>`;

        for(let i = 1; i<=100; i++){

            let fizzBuzz;

            if (i%3 === 0 && i%5 === 0){
                fizzBuzz = "fizzbuzz";
            } else if (i%3 === 0){
                fizzBuzz = "fizz";
            } else if (i%5 === 0){
                fizzBuzz = "buzz";
            } else {
                fizzBuzz = i;
            }
            conteudoTabela += `<tr><td>${i}</td><td>${fizzBuzz}</td></tr>`;
        }  
        conteudoTabela += `</tbody></table>`;
        resultado.innerHTML = conteudoTabela;
        
    }
    document.getElementById("table").addEventListener('submit', recebeEventoForm);
}

tabela();