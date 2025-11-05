function calcular() {
    const peso = parseFloat(document.getElementById("pesoInput").value);
    const altura = parseFloat(document.getElementById("alturaInput").value);
    const resultado = document.getElementById("resultado");
  
    if (!peso || !altura) {
      resultado.textContent = "Preencha os dois campos!";
      return;
    }
  
    const valor = peso / (altura * altura);
        if (valor < 18.5) {
      resultado.textContent = "IMC: " + valor.toFixed(2) + " - Abaixo do peso";
    } else if (valor >= 18.5 && valor < 24.9) {
      resultado.textContent = "IMC: " + valor.toFixed(2) + " - Peso normal";
    } else if (valor >= 25.0 && valor < 29.9) {
      resultado.textContent = "IMC: " + valor.toFixed(2) + " - Sobrepeso";
    } else if (valor >= 30.0 && valor < 34.9) {
      resultado.textContent = "IMC: " + valor.toFixed(2) + " - Obesidade grau I";
    } else if (valor >= 35.0 && valor < 39.9) {
      resultado.textContent = "IMC: " + valor.toFixed(2) + " - Obesidade grau II";
    } else {
      resultado.textContent = "IMC: " + valor.toFixed(2) + " - Obesidade grau III";
    }

    document.getElementById("pesoInput").value = "";
    document.getElementById("alturaInput").value = "";
  }
  