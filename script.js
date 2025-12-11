// URL según plan
const URL_POR_PLAN = {
  "boox tv-Sports ⚽️": "http://zgazy.com",
  "boox tv-MÁX": "http://allinonestream.fans:8080",
  "boox tv-Balance": "https://homelife.blogsite.org:8443"
};

// DNS fijo para 000 PLAYER
const DNS_000_PLAYER = "1920";

// Genera el bloque de datos según la aplicación elegida
function generarBloqueAcceso(app, plan, usuario, contrasena) {
  const url = URL_POR_PLAN[plan] || "";

  switch (app) {
    case "SMARTERS PRO SAMSUNG/LG":
      return (
        "SMARTERS PRO SAMSUNG/LG\n\n" +
        "*Nombre:* boox\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena + "\n" +
        "*URL:* " + url
      );

    case "BOOX TV APP ANDROID/FIRE STICK":
      return (
        "BOOX TV APP ANDROID/FIRE STICK\n\n" +
        "*Nombre:* boox\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );

    case "000 PLAYER":
      return (
        "000 PLAYER\n\n" +
        "*Nombre:* boox\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena + "\n" +
        "*DNS:* " + DNS_000_PLAYER
      );

    case "BOOX TV ROKU":
      return (
        "BOOX TV ROKU\n\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );

    case "PC-APP BOOX TV":
      return (
        "PC-APP BOOX TV\n\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );

    case "PC-APP INSTALADA":
      return (
        "PC-APP INSTALADA\n\n" +
        "*Nombre:* boox\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena + "\n" +
        "*URL:* " + url
      );

    case "SMARTERS PLAYER":
      return (
        "SMARTERS PLAYER\n\n" +
        "*URL:* " + url + "\n" +
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );

    default:
      return (
        "*Usuario:* " + usuario + "\n" +
        "*Contraseña:* " + contrasena
      );
  }
}

function generar() {
  const usuario = document.getElementById("usuario").value.trim();
  const contrasena = document.getElementById("contrasena").value.trim();
  const plan = document.getElementById("plan").value;
  const app = document.getElementById("app").value;

  if (!usuario || !contrasena) {
    alert("Por favor, llena usuario y contraseña antes de generar el mensaje.");
    return;
  }

  const precio = {
    "boox tv-Sports ⚽️": "139",
    "boox tv-MÁX": "199",
    "boox tv-Balance": "249"
  }[plan];

  // Usamos SIEMPRE una plantilla base por plan (Smarters 4d)
  const clavePlantilla = `${plan} | Smarters 4d`;
  let mensaje = mensajesBoox[clavePlantilla];

  if (!mensaje) {
    document.getElementById("mensaje").value = "⚠️ Error: plantilla no encontrada para este plan.";
    return;
  }

  mensaje = mensaje
    .replaceAll("{usuario}", usuario)
    .replaceAll("{contrasena}", contrasena)
    .replaceAll("{precio}", precio);

  // Limpia CTA antiguo y actualiza URL de Sports si viene la vieja
  mensaje = mensaje.replace(/👉🏻.*COMPLETADO[\s\S]*?$/m, "").trim();
  mensaje = mensaje.replace(/http:\/\/gzytv\.vip:8880\/?/g, "http://zgazy.com");

  const bloqueAcceso = generarBloqueAcceso(app, plan, usuario, contrasena);

  mensaje = mensaje + "\n\n" + bloqueAcceso;

  document.getElementById("mensaje").value = mensaje;
}

function copiarMensaje() {
  const textarea = document.getElementById("mensaje");
  const mensaje = textarea.value.trim();

  if (!mensaje) {
    alert("Primero genera el mensaje antes de copiarlo.");
    return;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(mensaje)
      .then(() => {
        alert("✅ Mensaje copiado al portapapeles. Ahora solo pégalo en WhatsApp.");
      })
      .catch((error) => {
        console.error("Error al copiar:", error);
        alert("No se pudo copiar automáticamente. Copia el texto manualmente desde el cuadro de texto.");
      });
  } else {
    textarea.focus();
    textarea.select();
    try {
      const exito = document.execCommand("copy");
      if (exito) {
        alert("✅ Mensaje copiado. Si no se copió, usa Ctrl+C o mantén presionado para copiar.");
      } else {
        alert("No se pudo copiar automáticamente. Copia el texto manualmente.");
      }
    } catch (err) {
      console.error("Error al usar execCommand:", err);
      alert("Tu navegador no permite copiar automáticamente. Copia el texto manualmente.");
    }
  }
}
