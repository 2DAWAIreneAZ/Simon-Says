import { animate } from 'animejs';

export const UI = {
    status : {
				OFF : 0,
        ON : 1,
    },

    listButtons: [],
    list: [],
    busy: false,
		action: null, 
		actionStart: null, 

    init(configButtons, startButton) {
				startButton.id = document.getElementById(startButton.id);
				startButton.id.addEventListener('click', () => {
					UI.list = [];
					UI.actionStart();
				});

        UI.listButtons = configButtons;
        UI.listButtons.forEach((item) =>  {
					item.id = document.getElementById(item.id);

					item.id.addEventListener('click', () => {
						animate('#' + item.id.id, {
							'background-color': colorOn,
							filter: 'blur(5px)',
						});

						UI.action(item.id.dataset.position);
					});

				});
    },

		// Añade el elemento (item) que le paso al final de la secuencia (list) existente
		addItem: (element) => {
				UI.list.push(element);
				// Tras añadir el último elemento a la lista, copio toda la secuencia en la lista del jugador que se encuentra en SimonGame
				return Array.from(UI.list);
		},

    isBusy: () => {
        return UI.busy;
    },

		// Un callback
		setAction: (action) => {
				UI.action = action;
		},

		setActionStart: (actionStart) => {
			UI.actionStart = actionStart;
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