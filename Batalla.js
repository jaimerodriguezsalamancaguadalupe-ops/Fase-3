import { Guerrero } from "./Personajes especiales/Guerrero.js";

export class Batalla extends Guerrero {


    constructor() {
        super()
        this.guerreroMuertos = [];
    }

    get getGuerreros() {
        return this.guerreroMuertos;
    }

    iniciarBatalla(casaA, casaB) {
        console.log("\nIniciamos la lucha...\n");

        // Usamos instanceof para filtrar solo Guerreros
        let ejercitoA = casaA.miembros.filter(p => p instanceof Guerrero && p.vivo);
        let ejercitoB = casaB.miembros.filter(p => p instanceof Guerrero && p.vivo);
        if (ejercitoA instanceof Guerrero) {
            console.log(`Los guerreros que pelearán de la casa ${ejercitoA.getnombre} serán los siguientes:`);
            console.log(ejercitoA.getnombre);


            if (ejercitoB instanceof Guerrero) {
                console.log(`Los guerreros que pelearán de la casa ${ejercitoB.nombre} serán los siguientes:`);
                console.log(ejercitoB);

                let i = 0;
                let j = 0;

                while (i < ejercitoA.length && j < ejercitoB.length) {

                    let guerreroA = ejercitoA[i];
                    let guerreroB = ejercitoB[j];

                    console.log(`Nuevo enfrentamiento: ${guerreroA} vs ${guerreroB.nombre}`);

                    // Pelean hasta que uno muere
                    while (guerreroA.vivo && guerreroB.vivo) {
                        guerreroA.atacar(guerreroB);
                        if (guerreroB.vivo) guerreroB(guerreroA);
                    }

                    // Guardar muertos
                    if (!guerreroA.vivo) {
                        this.guerrerosMuertos.push(guerreroA);
                        i++;
                    }

                    if (!guerreroB.vivo) {
                        this.guerrerosMuertos.push(guerreroB);
                        j++;
                    }

                    console.log("");
                }

                let casaGanadora;

                if (i < ejercitoA.length) {
                    casaGanadora = casaA;
                } else {
                    casaGanadora = casaB;
                }

                console.log(`La batalla ha sido ganada por la Casa ${casaGanadora.nombre}`);
            }
        }}

            /**
             * Muestra la lista de guerreros caídos.
             */
            mostrarGuerrerosMuertosEnCombate() {
                console.log("\n----- Guerreros Muertos en Combate -----");
                if (this.muertosEnCombate === 0) {
                    console.log("Ningún guerrero ha muerto.");
                    return;
                }

                this.muertosEnCombate.forEach(guerrero => {
                    console.log(` ${guerrero.nombre} (Casa ${guerrero.casa.nombre})`);
                });
            
            }
        }


        
















