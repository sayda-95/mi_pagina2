const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e) {
  e.preventDefault(); // evita que se envíe

  let nombre = document.getElementById("nombre").value;
  let correo = document.getElementById("correo").value;
  let password = document.getElementById("password").value;

  let valido = true;

  // limpiar errores
  document.getElementById("errorNombre").textContent = "";
  document.getElementById("errorCorreo").textContent = "";
  document.getElementById("errorPassword").textContent = "";

  // validar nombre
  if (nombre === "") {
    document.getElementById("errorNombre").textContent = "El nombre es obligatorio";
    valido = false;
  }

  // validar correo
  if (!correo.includes("@")) {
    document.getElementById("errorCorreo").textContent = "Correo inválido";
    valido = false;
  }

  // validar contraseña
  if (password.length < 6) {
    document.getElementById("errorPassword").textContent = "Mínimo 6 caracteres";
    valido = false;
  }

  // si todo es válido, mostrar modal
  if (valido) {
    mostrar("Registro exitoso, " + nombre + ".");
  }
});

// función para mostrar el modal
function mostrar(mensaje) {
  document.getElementById("mensaje").innerText = mensaje;
  document.getElementById("cuadro").style.display = "block";
}

// función para cerrar el modal
function cerrar() {
  document.getElementById("cuadro").style.display = "none";
  document.getElementById("formulario").reset();
}
