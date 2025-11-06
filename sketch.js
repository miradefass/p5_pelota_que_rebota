const NP = 100;
let pelotas = [];

const NQ = 50;  // número de cuadrados
let cuadrados = [];


function setup(){
	createCanvas(windowWidth,windowHeight);
	rectMode(CENTER);

	for(let i = 0; i < NP; i++){
		let nuevaPelota = new Pelota();
		pelotas[i] = nuevaPelota;
	}


	for (let i = 0; i < NQ; i++) {
		let nuevoCuadrado = new Cuadrado();
		cuadrados[i] = nuevoCuadrado;
	}

}

function draw(){
	background(150);

	for(let i = 0; i < NP; i++){
		pelotas[i].actualizar();
		pelotas[i].visualizar();
	}

	for (let i = 0; i < NQ; i++) {
		cuadrados[i].actualizar();
		cuadrados[i].visualizar();
	}

}