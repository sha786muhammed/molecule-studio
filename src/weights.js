// Molar gas constant in kcal mol^-1 K^-1. One entry per retained geometry.
const R = 8.31446261815324 / 4184;

export function energyWeights(energies, temperature) {
  if (!Number.isFinite(temperature) || temperature <= 0 ||
      !energies.length || !energies.every(Number.isFinite)) {
    throw new RangeError('Provide finite energies and a positive temperature in kelvin.');
  }
  const minimum = Math.min(...energies);
  const factors = energies.map(e => Math.exp(-((e - minimum) / R) / temperature));
  const total = factors.reduce((sum, value) => sum + value, 0);
  return factors.map(value => value / total);
}
