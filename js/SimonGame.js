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
			window.alert("Has perdido");
			this.start();
			return;
		}

		// En el if anterior se comprueba si se ha clickado en el botón correcto
		// Al no haber perdido, comprueba si la lista del jugador ya está vacía 
		if(this.playerList.length == 0) this.incrementSequence();
	}

	// Cuando se pulsa al botón "START", mientras no esté ocupado realizando la secuencia, es posible reiniciar el juego 
	start() {
		if(!UI.busy) {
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







