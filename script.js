//1 Suma de dos numeros 
function sumar(a, b){
    return a + b; 
}

num1 = 17;
num2 = 32;

console.log(sumar(num1, num2)); 

//2 Numero par o impar
function esPar(n){
    return n % 2 === 0;    
}

esPar(4);
esPar(9);
console.log(esPar(4));
console.log(esPar(9));

//3 Máximo de tres números
function maxTres(a, b, c){
    return Math.max(31, 45, 17);
}

console.log(maxTres(31,45,17)); 

//4 Reverso de una Cadena 
function reversoCadena(texto){
    return texto.split("").reverse().join("");
}

console.log(reversoCadena("EstoyUsandoJavaScrpit"));

//5 Contar vocales en una cadena 
function contarVocales(texto){
    const vocales = "aeiouAEIOU";
    let contador = 0;

    for(let letra of texto){
        if (vocales.includes(letra)) {
            contador++;
        }
    }

    return contador;
}

console.log(contarVocales("Palabra"));

//6 Eliminar duplicados de un arreglo
function sinDuplicados(arr){
    return [...new Set(arr)];
}

console.log(sinDuplicados([1, 2, 2, 3, 3, 4, 5, 6, 6, 7, 8]));