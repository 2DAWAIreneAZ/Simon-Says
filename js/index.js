import { SimonGame } from './SimonGame.js';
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

const game = new SimonGame();