//Controlador principal
//Funciones

//CRUD (Create, Read, Update, Delete)
//Función Agregar Empleado (C - Crear)
// Mostrar el formulario para agregar empleado
function crearEmpleado() {
  document.getElementById("divAgregarEmpleado").style.display = "block";
}

// Inicialización al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  mostrarEmpleados();
  document
    .getElementById("formEmpleado")
    .addEventListener("submit", agregarEmpleado);
});

// Función para agregar empleado
function agregarEmpleado(event) {
  event.preventDefault();

  // Capturar los datos del formulario
  const cc = document.getElementById("cc").value;
  const nombresyApellidos = document.getElementById("nombresyApellidos").value;
  const direccion = document.getElementById("direccion").value;
  const email = document.getElementById("email").value;
  const telefono = document.getElementById("telefono").value;
  const sueldoBase = parseFloat(document.getElementById("sueldoBase").value);
  const tipoEmpleado = document.getElementById("tipoEmpleado").value;
  const tipoBonificacion = document.getElementById("tipoBonificacion").value;

  if (!cc || !nombresyApellidos || isNaN(sueldoBase)) {
    alert("Por favor, complete los campos requeridos.");
    return;
  }

  // Crear objeto del modelo
  const empleado = new Empleado(
    cc,
    nombresyApellidos,
    direccion,
    email,
    telefono,
    sueldoBase,
    tipoEmpleado,
    tipoBonificacion
  );

  // Obtener los empleados existentes o crear nuevo array
  const empleados = JSON.parse(localStorage.getItem("empleados")) || [];

  // Agregar nuevo empleado
  empleados.push(empleado);

  // Guardar en localStorage
  localStorage.setItem("empleados", JSON.stringify(empleados));

  // Actualizar tabla
  mostrarEmpleados();

  // Limpiar formulario
  document.getElementById("formEmpleado").reset();
  alert("Empleado registrado con éxito.");
}

// Función para mostrar empleados en tabla
function mostrarEmpleados() {
  const tbody = document.querySelector("#tablaEmpleados tbody");
  tbody.innerHTML = "";

  const empleados = JSON.parse(localStorage.getItem("empleados")) || [];

  empleados.forEach((emp, index) => {
    const fila = `
      <tr>
        <td>${index + 1}</td>
        <td>${emp.cc}</td>
        <td>${emp.nombresyApellidos}</td>
        <td>${emp.direccion}</td>
        <td>${emp.email}</td>
        <td>${emp.telefono}</td>
        <td>$${emp.sueldoBase.toLocaleString()}</td>
        <td>${emp.tipoEmpleado}</td>
        <td>${emp.tipoBonificacion}</td>
        <td>$${emp.sueldoTotal.toLocaleString()}</td>
      </tr>`;
    tbody.innerHTML += fila;
  });

  mostrarTotalNomina(empleados);
}

// Calcular y mostrar el total de la nómina mensual
function mostrarTotalNomina(empleados) {
  const total = empleados.reduce((acum, emp) => acum + emp.sueldoTotal, 0);

  let totalDiv = document.getElementById("totalNomina");
  if (!totalDiv) {
    totalDiv = document.createElement("h5");
    totalDiv.id = "totalNomina";
    totalDiv.className = "text-end mt-3 text-primary fw-bold";
    document.getElementById("tablaEmpleados").after(totalDiv);
  }

  totalDiv.innerHTML = `Total Nómina Mensual: $${total.toLocaleString()}`;
}


