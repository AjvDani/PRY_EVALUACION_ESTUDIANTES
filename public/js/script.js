let notas = [8, 4, 10, 6, 3, 9, 5, 7, 2];

let aprobados = 0;
let supletorio = 0;
let reprobados = 0;
let suma = 0;


for (let i = 0; i < notas.length; i++) {
    let nota = notas[i];
    suma += nota;

    if (nota >= 7 && nota <= 10) {
        aprobados++;
    } else if (nota >= 5 && nota <= 6) {
        supletorio++;
    } else {
        reprobados++;
    }
}

let promedio = suma / notas.length;


let estadoCurso = "";
if (promedio >= 7) {
    estadoCurso = "APROBADO";
} else {
    estadoCurso = "EN RIESGO";
}


document.getElementById("aprobados").textContent = aprobados;
document.getElementById("supletorio").textContent = supletorio;
document.getElementById("reprobados").textContent = reprobados;
document.getElementById("promedio").textContent = promedio.toFixed(2);
document.getElementById("estado").textContent = estadoCurso;
