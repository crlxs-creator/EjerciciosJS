# Ejercicios de JavaScript (Sin DOM)

## 1. Suma de dos números 
**Código**
```javascript
function sumar(a, b){
    return a + b; 
}

num1 = 17;
num2 = 32;

console.log(sumar(num1, num2));
```

**Salida**
![Ejercicio 1](Images/Ejercicio1.png)

## 2. Número Par o Impar
**Código**
```javascript
function esPar(n){
    return n % 2 === 0;    
}

esPar(4);
esPar(9);
console.log(esPar(4));
console.log(esPar(9));
```
**Salida**
![Ejercicio 2](Images/Ejercicio2.png)

## 3. Máximo de tres números
**Código**
```javascript
function maxTres(a, b, c){
    return Math.max(31, 45, 17)
}

console.log(maxTres(31,45,17)); 
```
**Salida**
![Ejercicio 3](Images/Ejercicio3.png)

## 4. Reverso de una Cadena
**Código**
```javascript
function reversoCadena(texto){
    return texto.split("").reverse().join("");
}

console.log(reversoCadena("EstoyUsandoJavaScrpit"));
```
**Salida**
![Ejercicio 4](Images/Ejercicio4.png)

## 5. Contar vocales en una cadena 
**Código**
```javascript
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
```
**Salida**
![Ejercicio 5](Images/Ejercicio5.png)

## 6. Eliminar duplicados de un arreglo
**Código**
```javascript
function sinDuplicados(arr){
    return [...new Set(arr)];
}

console.log(sinDuplicados([1, 2, 2, 3, 3, 4, 5, 6, 6, 7, 8]));
```
**Arreglo Original**
![Ejercicio 6](Images/ArregloOriginal.png)

**Salida**
![Ejercicio 6](Images/Ejercicio6.png)

