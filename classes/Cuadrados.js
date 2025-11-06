class Cuadrado {
	constructor() {
		this.lado = random(50, 100);
		this.half = this.lado / 2;

		this.posx = random(this.half, width - this.half);
		this.posy = random(this.half, height - this.half);

		this.velx = random(-5, 5);
		this.vely = random(-5, 5);

		this.nuevoColor = color(random(100, 255), random(50, 200), random(100, 255), 150);
	}

	actualizar() {
		if (this.posx > width - this.half || this.posx < this.half) {
			this.velx *= -1;
		}

		if (this.posy > height - this.half || this.posy < this.half) {
			this.vely *= -1;
		}

		this.posx += this.velx;
		this.posy += this.vely;
	}

	visualizar() {
		fill(this.nuevoColor);
		stroke("#79fdec");
		strokeWeight(5);
		rectMode(CENTER);
		square(this.posx, this.posy, this.lado);
	}
}
