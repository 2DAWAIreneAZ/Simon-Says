import { UI } from './UI.js';

// Como hemos hecho en clase creamos un objeto de configuración con el comportamiento de la interfaz.
UI.init(
		[
				{
						id: "pulsador0",
						colorOn: "red",
						colorOff: "rgb(255, 149, 149)"
				},
				{
						id: "pulsador1",
						colorOn: "blue",
						colorOff: "rgb(149, 149, 255)"
				},
				{
						id: "pulsador2",
						colorOn: "green",
						colorOff: "rgb(149, 255, 149)"     
				},
				{
						id: "pulsador3",
						colorOn: "yellow",
						colorOff: "rgb(255, 255, 149)"     
				}
		], {
			id: "start"
		}
);

// En cualquier momento la lógica del juego podría saber si la interfaz está ocupada mostrando la secuencia.
console.log(UI.isBusy());

// clickedButton es el botón que ha pulsado, y correctButton es el que ha tenido que pulsar para que esté bien
export const verify = (clickedButton) => {
	
	let correctButton = UI.playerList.shift();
	
	if(UI.playerList.length == 0 && correctButton == clickedButton) {
		let element = Math.floor(Math.random()*4);
		UI.addList(element);
		UI.play();	
	}

	
	if(correctButton != clickedButton) {
		window.alert("Pringao")
		UI.start();
		return;
	}
		
	











}







