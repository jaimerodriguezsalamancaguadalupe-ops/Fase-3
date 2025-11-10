import { Personaje } from "./Personajes especiales/personaje.js";
import { Guerrero } from "./Personajes especiales/Guerrero.js";

export class Casa{
    #nombre;
    #lema;
    #miembros;

constructor(nombre='', lema=''){
    this.#nombre=nombre;
    this.#lema=lema;
    this.#miembros=[];

}

set setnombre(nombre){
    this.#nombre=nombre;
}
get getnombre(){
    return this.#nombre;
}
set setlema(lema){
    this.#lema=lema;
}
get getlema(){
    return this.#lema;
}
get getmiembros(){
    return this.#miembros;
}


agregarMiembro(personaje) {
        if (personaje instanceof Personaje) {
            this.#miembros.push(personaje);
        } else {
             console.log("Solo se pueden agregar objetos Personaje.");
        }
}

listarMiembros(){
    console.log('Miembros de la casa ' +this.#nombre);
    this.#miembros.forEach((miembro)=>{
        console.log('- ' +miembro.nombre)
    });

    }

getGuerreros() {
        const guerreros = [];
        for (let i = 0; i < this.#miembros.length; i++) {
            if (this.#miembros[i] instanceof Guerrero && this.#miembros[i].vivo) {
                guerreros.push(this.#miembros[i]);
            }
        }
        return guerreros;
    }
}

