// 👇 CAMBIA ESTO por la URL y ruta exacta de tu FastAPI
const API_URL = "http://127.0.0.1:8000/consultar"; 

const form = document.getElementById("form-pregunta");
const input = document.getElementById("input-pregunta");
const boton = document.getElementById("btn-enviar");
const cajaRespuesta = document.getElementById("caja-respuesta");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // Evita que la página se recargue

  const textoPregunta = input.value.trim();
  if (!textoPregunta) return;

  // 1. Estado de carga en la interfaz
  boton.disabled = true;
  boton.textContent = "Generando respuesta...";
  cajaRespuesta.style.display = "block";
  cajaRespuesta.classList.remove("error");
  cajaRespuesta.textContent = "Esperando al servidor...";

  try {
    // 2. Envío de la petición POST
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      // 👇 Asegúrate de que "pregunta" coincida con el campo de tu BaseModel en FastAPI
      body: JSON.stringify({ pregunta: textoPregunta }) 
    });

    if (!res.ok) {
      throw new Error(`Error del servidor (${res.status})`);
    }

    // 3. Lectura de la respuesta JSON
    const data = await res.json();

    // 👇 Asegúrate de que "respuesta" coincida con la clave que retorna tu endpoint
    cajaRespuesta.textContent = data.respuesta ?? JSON.stringify(data);

  } catch (error) {
    cajaRespuesta.classList.add("error");
    cajaRespuesta.textContent = "No se pudo obtener respuesta. Revisa la consola o CORS.";
    console.error("Detalle del error:", error);
  } finally {
    // 4. Restaurar el botón
    boton.disabled = false;
    boton.textContent = "Enviar consulta";
  }
});