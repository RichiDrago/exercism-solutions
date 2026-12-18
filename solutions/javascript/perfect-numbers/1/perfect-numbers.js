export const classify = (n) => {
  if (!Number.isInteger(n) || n <= 0)
    throw new Error("Classification is only possible for natural numbers.");

  // 1 divides every number, but it is not a proper divisor of itself
  let aliquotSum = n === 1 ? 0 : 1;

  // Divisors come in pairs (i, n / i), so checking up to sqrt(n) is enough
  const limit = Math.sqrt(n);
  for (let i = 2; i <= limit; i++) {
    if (n % i !== 0) continue;

    aliquotSum += i;

    const pair = n / i;
    // In perfect squares i and its pair can match: count it only once
    if (pair !== i) aliquotSum += pair;
  }

  if (aliquotSum < n) return "deficient";
  if (aliquotSum > n) return "abundant";
  return "perfect";
};
