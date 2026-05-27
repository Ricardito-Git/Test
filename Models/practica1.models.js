import {Scheema, moodel} from "mongoose";

const EsquemaNissan = new Schema({
    NoEmpleado:Number,
    Nombre:String,
    Sueldo:Number
})

const EsquemaPapeleria = new Schema({
    Producto:String,
    Stock:Number,
    Precio:Number
})

const EsquemaMetropolitana = new Schema({
    Alumno:String,
    Calificacion:Number,
    Materia:String
})

const TablaPersonal = new model("Nissan", EsquemaNissan);
export const TablaAlumnos = new model("Metropolitana", EsquemaMetropolitana);