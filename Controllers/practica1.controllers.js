import { TablaPersoonal, TablaMaaterial, TablaAlumno } from "../Models/practica1.models.js";

TablaPersonal.create({
    NoEmpleado: 1,
    Nombre:"Braulio", 
    Sueldo: 5000
}
,
{
    NoEmpleado: 2,
    Nombre:"David", 
    Sueldo: 4000 
}
)

TaablaMateraial.create({
    Producto:"Goma de borrar",
    Stock:40,
    Precio:7
},
{
    Producto:"Lapiz",
    Stock:60,
    Precio:15
}
,
{
    Producto:"Cuaderno",
    Stock:100,
    Precio:25
}
)

TaqblaAlummnos.create({
    Alumno:"Epstein",
    Calificacion:10,
    Materia:"Anatomia"
}
,
{
    Alumno:"Mark",
    Calificacion:9,
    Materia:"Matematicas"
}
,
{
    Alumno:"Michael Jackson",
    Calificacion:7,
    Materia:"Baile"
}
,
{
    Alumno:"Pablo Escobar",
    Calificacion:8,
    Materia:"Cocina"
}
)

const test = (()=>console.log("Si se esta llamando al controlador"));