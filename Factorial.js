const numeroUsuario = +prompt("Ingrese un número para calcular su Factorial:");


function calcularFactorial(numero) {
    if (numero < 0) {
        return "El factorial no está definido para números negativos.";
    }   

    let factorial = 1;
    for (let i = 2; i <= numero; i++) {
        factorial *= i;
    }   
    return factorial;
}


const resultado = calcularFactorial(numeroUsuario);
alert(`El factorial de ${numeroUsuario} es: ${resultado}`);