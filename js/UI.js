import { verify } from "./game.js";

export const UI = {
    status : {
				OFF : 0,
        ON : 1,
    },

    listButtons: [],
		playerList: [],
    list: [],
    busy: false,

		start() {
			UI.playerList = [];
			UI.list = [];
		},

    init(configButtons, startButton) {
				startButton.id = document.getElementById(startButton.id);
				startButton.id.addEventListener('click', () => {
					if(!UI.busy) {
						UI.start();
						let element = Math.floor(Math.random()*4);
						UI.addList(element);
						UI.play();
					}
				});

        UI.listButtons = configButtons;
        UI.listButtons.forEach((item) =>  {
					item.id = document.getElementById(item.id);

					item.id.addEventListener('click', () => {
						if(!UI.busy) verify(item.id.dataset.position);
					});
				});
    },

		// Añade el elemento (item) que le paso al final de la secuencia (list) existente
		addList: (element) => {
				UI.list.push(element);
				// Tras añadir el último elemento a la lista, copio toda la secuencia en la lista del jugador
				UI.playerList = Array.from(UI.list);
				console.log(UI.list);
		},

    isBusy: () => {
        return UI.busy;
    },

    play: async () => {
        UI.busy = true;
        for ( let item of UI.list) {
          await UI.change(UI.listButtons[item],UI.status.ON);
          await UI.change(UI.listButtons[item],UI.status.OFF);
        }
        UI.busy = false;
    },

    change: (element, status) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                element.id.style.backgroundColor = (status === UI.status.ON ) ? element.colorOn : element.colorOff;
                resolve(true);
            }, 1000);
        });
    }
}