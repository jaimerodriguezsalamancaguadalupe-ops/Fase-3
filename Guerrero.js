import { Personaje } from "./personaje.js"; 
import { Arma } from "../Arma.js";

export class Guerrero extends Personaje{
    
    #arma=new Arma;
    #vida=100;

    constructor(nombre='', edad, casa, vida='', arma= '') {
        super(nombre, edad, casa);
        this.#arma = arma;
        this.#vida=vida;
    }

    get getArma(){
        
        return this.#arma;
    }
    set setArma(nuevaArma){
        
        this.#arma = nuevaArma;
    }
    get getVida(){
        return this.#vida;

    }
    set setVida(vida){
        this.#vida=vida;
    }    
    atacar(objetivo) {
        // Compruebo que el objetivo sea un Guerrero
        if (!objetivo instanceof Guerrero) {
            console.log(`${this.nombre} no puede atacar a ${objetivo.nombre}.`);
            return;
        }

        // Generamos un daño aleatorio para simular la batalla (como en la foto)
        // Rango de daño entre 10 y 109
        const danoInfligido = Math.floor(Math.random() * 100) + 10;

        console.log(`${this.nombre} ataca a ${objetivo.nombre} causando ${danoInfligido} puntos de daño.`);

        // El objetivo recibe el daño
        objetivo.recibirDaño(danoInfligido);
    }
    recibirDaño(puntos) {
        this.#vida -= puntos;

        // Si la vida es 0 o menos, el personaje muere
        if (this.#vida <= 0) {
            this.#vida = 0; // Evitamos vida negativa en el log
            // Llamamos al método 'morir' heredado de Personaje
            // Esto pondrá 'this.vivo = false' y mostrará el mensaje
            this.pershamuerto();
        }
    }



}
    





