function calcularIRPFTabela(salario) {
  let irpf = 0;
  let aliquota = 0;

  if (salario <= 2112.0) {
    irpf = 0;
    aliquota = 0;
  } else if (salario <= 2826.65) {
    aliquota = 7.5;
    irpf = salario * 0.075 - 158.4;
  } else if (salario <= 3751.05) {
    aliquota = 15;
    irpf = salario * 0.15 - 370.4;
  } else if (salario <= 4664.68) {
    aliquota = 22.5;
    irpf = salario * 0.225 - 651.73;
  } else {
    aliquota = 27.5;
    irpf = salario * 0.275 - 884.96;
  }

  const aliquotaEfetiva = salario > 0 ? (irpf / salario) * 100 : 0;

  return {
    irpf: irpf,
    aliquotaEfetiva: aliquotaEfetiva,
    aliquota: aliquota,
  };
}

function atualizarResultados() {
  const salarioInput = document.getElementById("rendimentos");
  const salario = parseFloat(salarioInput.value) || 0;

  const resultado = calcularIRPFTabela(salario);

  document.getElementById("res2").innerText = `R$ ${salario.toFixed(2)}`;

  document.getElementById("res3").innerText = `R$ ${resultado.irpf.toFixed(2)}`;

  document.querySelector(
    ".child p"
  ).innerText = `Com base nos dados acima, apesar de você se encontrar na faixa de ${resultado.aliquota.toFixed(
    2
  )}%, sua alíquota efetiva é de ${resultado.aliquotaEfetiva.toFixed(2)}%`;
}

function limpar() {
  document.getElementById("rendimentos").value = "";
  document.getElementById("res2").innerText = "";
  document.getElementById("res3").innerText = "";
  document.querySelector(".child p").innerText = "";
}
