const readline = require("readline");

class Calculadora {
  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  iniciar() {
    console.log("CALCULADORA");

    this.rl.question("¿Quieres el modo básico (2 operandos) o avanzado (n operandos)? (b/a): ", (modo) => {
      if (modo.toLowerCase() === "b") {
        const basica = new CalculadoraBasica(this.rl);
        basica.ejecutar();
      } else {
        const avanzada = new CalculadoraAvanzada(this.rl);
        avanzada.ejecutar();
      }
    });
  }
}

// Clase base con operaciones comunes
class Operaciones {
  static calcular(num1, num2, operador) {
    switch (operador) {
      case "+":
        return num1 + num2;
      case "-":
        return num1 - num2;
      case "*":
        return num1 * num2;
      case "/":
        if (num2 === 0) throw new Error("No se puede dividir por 0");
        return num1 / num2;
      default:
        throw new Error("Operador no válido (usa +, -, *, /)");
    }
  }
}

// 🟢 Modo básico
class CalculadoraBasica extends Operaciones {
  constructor(rl) {
    super();
    this.rl = rl;
  }

  ejecutar() {
    this.rl.question("Ingresa la operación (ejemplo: 2 + 3): ", (input) => {
      try {
        const partes = input.split(" ");
        if (partes.length !== 3) throw new Error("Formato inválido. Usa: numero operador numero");

        const num1 = Number(partes[0]);
        const operador = partes[1];
        const num2 = Number(partes[2]);

        if (isNaN(num1) || isNaN(num2)) throw new Error("Debes ingresar números válidos");

        const resultado = Operaciones.calcular(num1, num2, operador);
        console.log(`Resultado: ${resultado}`);
      } catch (err) {
        console.log("Error:", err.message);
      } finally {
        this.rl.close();
      }
    });
  }
}

// 🔵 Modo avanzado
class CalculadoraAvanzada extends Operaciones {
  constructor(rl) {
    super();
    this.rl = rl;
  }

  ejecutar() {
    this.rl.question("Ingresa la operación (ejemplo: 2 + 3 + 4 + 10): ", (input) => {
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

        const operador = operadores[0];
        let resultado = operandos[0];

        for (let i = 1; i < operandos.length; i++) {
          resultado = Operaciones.calcular(resultado, operandos[i], operador);
        }

        console.log(`Resultado: ${resultado}`);
      } catch (err) {
        console.log("Error:", err.message);
      } finally {
        this.rl.close();
      }
    });
  }
}

// 🚀 Ejecutar
const app = new Calculadora();
app.iniciar();
