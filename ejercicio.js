// Array para almacenar empleados
const empleados = [];

// Función para registrar un empleado
function registrarEmpleado(nombre, edad, departamento, salario) {
    empleados.push({ nombre, edad, departamento, salario });
}

// Función para mostrar todos los empleados
function mostrarEmpleados() {
    console.log("Lista de empleados:");
    empleados.forEach((emp, i) => {
        console.log(`${i + 1}. Nombre: ${emp.nombre}, Edad: ${emp.edad}, Departamento: ${emp.departamento}, Salario: ${emp.salario}`);
    });
}

// Función para buscar empleado por nombre
function buscarEmpleado(nombre) {
    const encontrado = empleados.find(emp => emp.nombre.toLowerCase() === nombre.toLowerCase());
    if (encontrado) {
        console.log(`Empleado encontrado: Nombre: ${encontrado.nombre}, Edad: ${encontrado.edad}, Departamento: ${encontrado.departamento}, Salario: ${encontrado.salario}`);
    } else {
        console.log("Empleado no encontrado.");
    }
}

// Función para calcular salario promedio
function salarioPromedio() {
    if (empleados.length === 0) {
        console.log("No hay empleados registrados.");
        return;
    }
    const total = empleados.reduce((sum, emp) => sum + emp.salario, 0);
    const promedio = total / empleados.length;
    console.log(`Salario promedio: ${promedio.toFixed(2)}`);
}

// Ejemplo de uso:
registrarEmpleado("Ana", 28, "Recursos Humanos", 8000);
registrarEmpleado("Luis", 35, "TI", 12000);
registrarEmpleado("Maria", 30, "Contabilidad", 9500);

mostrarEmpleados();
salarioPromedio();

// Buscar empleado por nombre desde la consola
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Ingresa el nombre del empleado a buscar: ', nombre => {
    buscarEmpleado(nombre);
    readline.close();
});