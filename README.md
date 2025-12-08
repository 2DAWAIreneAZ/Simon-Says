# Documentación práctica Simon dice

## Introducción

El juego de Simón dice trata sobre una secuencia de colores que se repite constantemente y que se agrega un nuevo color siempre y cuando se recree la secuencia de forma correcta. Esto se repetirá hasta que a la persona le falle la memoria y escoja el color incorrecto, de lo contrario, no acabará.

# Explicación del código

### Botón Start

Dentro de `index.html` he añadido un botón `START` para que sea el jugador el que elija cuándo empezar. Esto se consigue mediante un evento que inicializa las variables y métodos. Siempre que se pulse el botón, mientras no esté la secuencia en ejecución, se podrá reiniciar tantas veces quiera uno. Además, realiza una animación cada vez que se pulsa.

### Lógica de secuencia

Para realizar la lógica que comprueba si se está realizando bien la secuencia previamente mostrada, he decidido crear una lista `playerList` dentro de la lógica del juego. A esta lista, se le sacará el primer elemento mediante el método `shift`y se guardará en una variable. Esto hará que se vacíe mientras que se compara con el botón clickado, dando pie a 2 posibilidades: si ha fallado y si era el último elemento que quedaba en la lista. 

- **Falla:** manda una alerta que avisa de que ha fallado, tras quitarla, vuelve a iniciarse el juego. En caso contrario, el jugador puede seguir realizando la secuencia.

- **El último elemento:** incrementa la lista de secuencia con un nuevo elemento (un color más) y se copia dentro de la lista del jugador mediante un `Array.from()`.

Todo esto puede realizarse debido a la propiedad `action`. Esta se encarga de recoger la función correspondiente, sin importar a dónde pertenezca, para pasarla al control de la interfaz (`UI.js`) y que la ejecute. Para que no haya problemas, debe inicializarse en el constructor de `SimonGame.js`, teniendo cuidado de que no pierda el contexto, es decir, a lo que se le pase hay que añadir un `.bind(this)`. En mi caso, como tengo el botón `START`, necesito tener tanto la dicha como `actionStart`, puesto que le pasa la función de `start` que se encuentra en `SimonGame.js`.

# Dificultades

No he conseguido realizar el feedback de los botones cuando son pulsados. He intentnado hacerlo tanto con `CSS` como con la librería de `anime.min.js`. 

- Con `CSS`: he intentado utilizar tanto `filter: blur();`. Me di cuenta del error ya que parece que es exclusivo para fotos, por tanto lo intenté con `filter: brightness();` y no resultó. También intenté realizarlo con la pseudoclase `:active`, dando el mismo resultado que lo anterior.

- Con `anime.min.js`: utilizaba nuevamente `filter: blur();` y aunque lo cambiara al que debería ser el correcto, tampoco funcionó.

