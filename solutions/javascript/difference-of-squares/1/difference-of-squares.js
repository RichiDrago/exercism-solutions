export class Squares {
  #numbers;

  constructor(n) {
    this.#numbers = Array.from({ length: n }, (_, i) => i + 1);
  }

  get sumOfSquares() {
    return this.#numbers.reduce((acc, x) => acc + x ** 2, 0);
  }

  get squareOfSum() {
    return this.#numbers.reduce((acc, x) => acc + x, 0) ** 2;
  }

  get difference() {
    return this.squareOfSum - this.sumOfSquares;

    // Alternative, O(n²): (a + b)² - (a² + b²) = 2ab, so the difference
    // is the sum of the double products of each pair i < j.
    //
    // let doubleProducts = 0;
    // for (let i = 1; i <= this.#numbers.length; i++) {
    //   for (let j = i + 1; j <= this.#numbers.length; j++) {
    //     doubleProducts += 2 * i * j;
    //   }
    // }
    // return doubleProducts;
  }
}
