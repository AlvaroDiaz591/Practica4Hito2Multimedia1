
const inputLimite = document.getElementById("limite");
const inputParrafo = document.getElementById("parrafo");
const inputPalabra = document.getElementById("palabra");
const botonGenerar = document.getElementById("generar");
const salida = document.getElementById("salida");

function crearWorker(fn) {
  const blob = new Blob(["onmessage = " + fn.toString()], { type: "application/javascript" });
  const url = URL.createObjectURL(blob);
  return new Worker(url);
}

function workerPares(e) {
  const limite = e.data;
  let pares = [];
  let paresNum = 2;
  for (let i = 0; i < limite; i++) {
     pares.push(paresNum);
     paresNum +=2;
  }
  postMessage(pares.join(", "));
}

function workerImpares(e) {
  const limite = e.data;
  let impares = [];
  let imparesNum = 1;
  for (let i = 0; i < limite; i++) {
     impares.push(imparesNum);
     imparesNum += 2;
  }
  postMessage(impares.join(", "));
}



botonGenerar.addEventListener("click", () => {
  salida.textContent = "Calculando...\n";

  const limite = parseInt(inputLimite.value);
  const parrafo = inputParrafo.value || "";
  const palabra = (inputPalabra.value || "").trim();

  const wPares = crearWorker(workerPares);
  const wImpares = crearWorker(workerImpares);

  wPares.onmessage = (e) => salida.textContent += `Pares: ${e.data}\n`;
  wImpares.onmessage = (e) => salida.textContent += `Impares: ${e.data}\n`;

  wPares.postMessage(limite);
  wImpares.postMessage(limite);

    if (palabra.length > 0) {
      let palabrasArr = parrafo
        .split(/\W+/)
        .filter(Boolean)
        .map(w => w.toLowerCase())
        .sort();
      const palabraBuscar = palabra.toLowerCase();
      function busquedaBinaria(arr, target) {
        let izquierda = 0;
        let derecha = arr.length - 1;
        while (izquierda <= derecha) {
          let medio = Math.floor((izquierda + derecha) / 2);
          if (arr[medio] === target) {
            return true;
          } else if (arr[medio] < target) {
            izquierda = medio + 1;
          } else {
            derecha = medio - 1;
          }
        }
        return false;
      }

      if (busquedaBinaria(palabrasArr, palabraBuscar)) {
        salida.textContent += `La palabra "${palabra}" SÍ está en el párrafo.\n`;
      } else {
        salida.textContent += `La palabra "${palabra}" NO está en el párrafo.\n`;
      }
    } else {
      salida.textContent += "No se ingresó ninguna palabra para buscar.\n";
    }
});
