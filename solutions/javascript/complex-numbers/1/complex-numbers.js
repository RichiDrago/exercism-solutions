/**
 * A complex number z = a + b * i, where:
 *   a = real part
 *   b = imaginary part
 *   i = imaginary unit, i^2 = -1
 *
 * In the formulas below:
 *   z1 = a + b * i  -> this
 *   z2 = c + d * i  -> other
 */
export class ComplexNumber {
  #real;
  #imag;

  /**
   * @param {number} real - a
   * @param {number} imag - b
   */
  constructor(real, imag) {
    this.#real = real;
    this.#imag = imag;
  }

  /** @returns {number} a */
  get real() {
    return this.#real;
  }

  /** @returns {number} b */
  get imag() {
    return this.#imag;
  }

  /**
   * Addition:
   *   z1 + z2 = (a + c) + (b + d) * i
   *
   * @param {ComplexNumber} other
   * @returns {ComplexNumber}
   */
  add(other) {
    return new ComplexNumber(this.#real + other.real, this.#imag + other.imag);
  }

  /**
   * Subtraction:
   *   z1 - z2 = (a - c) + (b - d) * i
   *
   * @param {ComplexNumber} other
   * @returns {ComplexNumber}
   */
  sub(other) {
    return new ComplexNumber(this.#real - other.real, this.#imag - other.imag);
  }

  /**
   * Multiplication (b * d changes sign because i^2 = -1):
   *   z1 * z2 = (a * c - b * d) + (b * c + a * d) * i
   *
   * @param {ComplexNumber} other
   * @returns {ComplexNumber}
   */
  mul(other) {
    return new ComplexNumber(
      this.#real * other.real - this.#imag * other.imag,
      this.#imag * other.real + this.#real * other.imag,
    );
  }

  /**
   * Division (numerator and denominator multiplied by the conjugate of z2):
   *   z1 / z2 = (a * c + b * d) / (c^2 + d^2)
   *           + (b * c - a * d) / (c^2 + d^2) * i
   *
   * @param {ComplexNumber} other
   * @returns {ComplexNumber}
   */
  div(other) {
    // c^2 + d^2, shared by both fractions
    const denominator = other.real ** 2 + other.imag ** 2;

    return new ComplexNumber(
      (this.#real * other.real + this.#imag * other.imag) / denominator,
      (this.#imag * other.real - this.#real * other.imag) / denominator,
    );
  }

  /**
   * Absolute value (distance from the origin):
   *   |z| = sqrt(a^2 + b^2)
   *
   * @returns {number}
   */
  get abs() {
    return Math.sqrt(this.#real ** 2 + this.#imag ** 2);
  }

  /**
   * Conjugate (only the imaginary part changes sign):
   *   zc = a - b * i
   *
   * @returns {ComplexNumber}
   */
  get conj() {
    // 0 - b instead of -b, so that b = 0 gives 0 and not -0
    return new ComplexNumber(this.#real, 0 - this.#imag);
  }

  /**
   * Exponential (Euler's formula):
   *   e^z = e^a * (cos(b) + i * sin(b))
   *       = e^a * cos(b) + e^a * sin(b) * i
   *
   * @returns {ComplexNumber}
   */
  get exp() {
    // e^a, shared by both parts
    const expReal = Math.exp(this.#real);

    return new ComplexNumber(
      expReal * Math.cos(this.#imag),
      expReal * Math.sin(this.#imag),
    );
  }
}
