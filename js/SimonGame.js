import { animate, stagger, splitText } from './../libs/anime.esm.min.js';
import { UI } from "./UI.js";

export class SimonGame {
	playerList = [];

	constructor() {
		UI.setAction(this.verify.bind(this));
		UI.setActionStart(this.start.bind(this));
	}

	// clickedButton es el botón que ha pulsado, y correctButton es el que ha tenido que pulsar para que esté bien
	verify(clickedButton) {

		// Si está ocupado haciendo la secuencia, sigue ejecutándola
		if(UI.busy) return;

		let correctButton = this.playerList.shift();
		
		if(correctButton != clickedButton) {
			// Lógica de perder
			window.alert("Has perdido");
			this.start();
		} else if (this.playerList.length == 0) {
			// Lógica de pasar nivel 
			this.incrementSequence();
		}

		
	}

	// Cuando se pulsa al botón "START", mientras no esté ocupado realizando la secuencia, es posible reiniciar el juego 
	start() {
		if(!UI.busy) {
			const { chars } = splitText('#start', { words: false, chars: true });

			animate(chars, {
				// Property keyframes
				y: [
					{ to: '-2.75rem', ease: 'outExpo', duration: 600 },
					{ to: 0, ease: 'outBounce', duration: 800, delay: 100 }
				],
				rotate: {
					from: '-1turn',
					delay: 0
				},
				ease: 'inOutCirc',
			});

			UI.list = [];
			this.incrementSequence();
		}
	}

	// Código que se repite en varias ocasiones (añadir un nuevo elemento (item) a la lista) y pasarla a la lista del jugador
	incrementSequence() {
		let element = Math.floor(Math.random()*4);
		this.playerList = UI.addItem(element);
		UI.play();
	}
} 







