const btnGenerar = document.getElementById("btnGenerar");
const btnEnviarIA = document.getElementById("btnEnviarIA");
const cajaPrompt = document.getElementById("promptFinal");
const contenedorRespuesta = document.getElementById("respuestaIA");

// 1. Leer cajas y construir el prompt en pantalla
btnGenerar.addEventListener("click", () => {
  const elemento = document.getElementById('elemento').value.trim();
  const parametro = document.getElementById('parametro').value.trim();
  const unidad = document.getElementById('unidad').value.trim();
  const valorTrabajo = document.getElementById('valorTrabajo').value.trim();
  const valorMaximo = document.getElementById('valorMaximo').value.trim();

  const promptConstruido = `Un ${elemento} con ${parametro} igual a ${valorTrabajo} ${unidad} y valor limite de ${valorMaximo} ${unidad}, cumple la normativa?`;
  cajaPrompt.value = promptConstruido;
})

