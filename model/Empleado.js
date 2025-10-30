class Empleado{

	//atributos

	//Constructor

    //contructor vacío - En la nueva versión no es necesario...
	//constructor(){}
    // model/Empleado.js
// model/Empleado.js
  constructor(cc, nombresyApellidos, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion) {
    this.cc = cc;
    this.nombresyApellidos = nombresyApellidos;
    this.direccion = direccion;
    this.email = email;
    this.telefono = telefono;
    this.sueldoBase = parseFloat(sueldoBase);
    this.tipoEmpleado = tipoEmpleado;
    this.tipoBonificacion = tipoBonificacion;
    this.sueldoTotal = 0; // Se calculará luego
    this.calcularSueldoTotal(); // Inicializa sueldoTotal al crear el objeto
  }

  // Función para calcular la bonificación
  calcularBonificacion() {
    let adicion = 0;

    if (this.tipoBonificacion === "A") {
      adicion = 200000;
    } else if (this.tipoBonificacion === "B") {
      adicion = 150000;
    } else if (this.tipoBonificacion === "C") {
      adicion = 100000;
    } else if (this.tipoBonificacion === "D") {
      adicion = 50000;
    } else {
      adicion = 0;
    }

    return adicion;
  }

  // Función para calcular el sueldo total
  calcularSueldoTotal() {
    const adicion = this.calcularBonificacion();
    this.sueldoTotal = this.sueldoBase + adicion;
    return this.sueldoTotal;
  }

  // Función para mostrar la información del empleado (solo de apoyo)
  obtenerInformacion() {
    return `
      Empleado: ${this.nombresyApellidos}
      CC: ${this.cc}
      Cargo: ${this.tipoEmpleado}
      Sueldo Base: $${this.sueldoBase.toLocaleString()}
      Bonificación (${this.tipoBonificacion}): $${this.calcularBonificacion().toLocaleString()}
      Sueldo Total: $${this.sueldoTotal.toLocaleString()}
    `;
  }

}




