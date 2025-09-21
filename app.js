const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("CALCULADORA");

rl.question("¿Quieres el modo básico (2 operandos) o avanzado (n operandos)? (b/a): ", (modo) => {
  if (modo.toLowerCase() === "b") {
    modoBasico();
  } else {
    modoAvanzado();
  }
});

// --- Modo básico: 2 operandos y 1 operador ---
function modoBasico() {
  rl.question("Ingresa la operación (ejemplo: 2 + 3): ", (input) => {
    try {
      const partes = input.split(" ");
      if (partes.length !== 3) throw new Error("Formato inválido. Usa: numero operador numero");

      const num1 = Number(partes[0]);
      const operador = partes[1];
      const num2 = Number(partes[2]);

      if (isNaN(num1) || isNaN(num2)) throw new Error("Debes ingresar números válidos");

      let resultado;
      switch (operador) {
        case "+":
          resultado = num1 + num2;
          break;
        case "-":
          resultado = num1 - num2;
          break;
        case "*":
          resultado = num1 * num2;
          break;
        case "/":
          if (num2 === 0) throw new Error("No se puede dividir por 0");
          resultado = num1 / num2;
          break;
        default:
          throw new Error("Operador no válido (usa +, -, *, /)");
      }

      console.log(`Resultado: ${resultado}`);
    } catch (err) {
      console.log("Error:", err.message);
    } finally {
      rl.close();
    }
  });
}

// --- Modo avanzado: n operandos ---
function modoAvanzado() {
  rl.question("Ingresa la operación (ejemplo: 2 + 3 + 4 + 10): ", (input) => {
    try {
      const partes = input.split(" ").filter(Boolean);
      const operandos = [];
      const operadores = [];

      partes.forEach((p) => {
        if (!isNaN(p)) {
          operandos.push(Number(p));
        } else if (["+", "-", "*", "/"].includes(p)) {
          operadores.push(p);
        }
      });

      if (operandos.length < 2 || operadores.length < 1) {
        throw new Error("Debes ingresar al menos dos números y un operador");
      }

      // 🟡 Usaremos el primer operador para toda la operación (ej: 2 + 3 + 4)
      const operador = operadores[0];
      let resultado = operandos[0];

      for (let i = 1; i < operandos.length; i++) {
        switch (operador) {
          case "+":
            resultado += operandos[i];
            break;
          case "-":
            resultado -= operandos[i];
            break;
          case "*":
            resultado *= operandos[i];
            break;
          case "/":
            if (operandos[i] === 0) throw new Error("No se puede dividir por 0");
            resultado /= operandos[i];
            break;
        }
      }

      console.log(`Resultado: ${resultado}`);
    } catch (err) {
      console.log("Error:", err.message);
    } finally {
      rl.close();
    }
  });
}

