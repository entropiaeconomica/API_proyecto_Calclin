const formulario = document.getElementById('formIA');
const respuestaDiv = document.getElementById('respuestaIA');
const btnEnviar = document.getElementById('btnEnviar');

formulario.addEventListener('submit', async (event) => {
  event.preventDefault();

  // 1. Tomar los datos de las cajas de texto
  const tema = document.getElementById('tema').value.trim();
  const nivel = document.getElementById('nivel').value.trim();
  const contexto = document.getElementById('contexto').value.trim();

  // 2. Armar el texto de la pregunta (prompt)
  const promptGenerado = `Explícame sobre "${tema}" dirigido a ${nivel}. ${contexto ? `Considera además: ${contexto}` : ''}`;

  // Feedback visual mientras responde la IA
  btnEnviar.disabled = true;
  respuestaDiv.textContent = 'Pensando...';

  try {
    // 3. Enviar el prompt a la API
    const respuesta = await fetch(formulario.action, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      // Enviamos el texto armado dentro de un objeto JSON
      body: JSON.stringify({ prompt: promptGenerado })
    });

    if (!respuesta.ok) {
      throw new Error(`Error del servidor: ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    // 4. Mostrar la respuesta (ajusta "datos.respuesta" según lo que devuelva tu API)
    respuestaDiv.textContent = datos.respuesta;

  } catch (error) {
    respuestaDiv.textContent = 'Error al obtener respuesta de la IA.';
    console.error(error);
  } finally {
    btnEnviar.disabled = false;
  }
});
