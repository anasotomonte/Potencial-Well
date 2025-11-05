
// This file contains the physics calculations for the energy levels of the potential well.
// We are solving the time-independent Schrödinger equation for the given potential.
// The potential is an infinite square well from 0 to l, with a finite potential barrier V₀ in the middle.
// This leads to a set of transcendental equations for the energy eigenvalues, which we solve numerically.

// We simplify by setting physical constants (2*m / hbar^2) to 1.
const HBAR_SQ_OVER_2M = 1;

/**
 * A numerical root-finding function.
 * It scans a range for sign changes in the given function, indicating a root.
 * A simple bisection method is used to refine the root's position.
 * @param func The function to find roots for, e.g., f(E) = 0.
 * @param eMin The minimum energy to scan.
 * @param eMax The maximum energy to scan.
 * @param steps The number of steps to divide the energy range into.
 * @returns An array of found roots (energy values).
 */
function findRoots(
  func: (e: number) => number,
  eMin: number,
  eMax: number,
  steps: number
): number[] {
  const roots: number[] = [];
  if (eMin >= eMax) return roots;

  const stepSize = (eMax - eMin) / steps;
  let yPrev = func(eMin + stepSize * 0.1); // Start slightly off the edge to avoid singularities

  for (let i = 1; i <= steps; i++) {
    const e = eMin + i * stepSize;
    if (e <= 0) continue; // Energy must be positive

    const yCurr = func(e);

    // If there's a sign change, we've bracketed a root.
    if (!isNaN(yPrev) && !isNaN(yCurr) && yPrev * yCurr < 0) {
      // Use bisection for better accuracy than just taking the midpoint.
      let low = e - stepSize;
      let high = e;
      for (let j = 0; j < 10; j++) { // 10 iterations is usually sufficient
        const mid = (low + high) / 2;
        if (mid <= 0) break; // Ensure we don't test E <= 0
        const yMid = func(mid);
        if (func(low) * yMid < 0) {
          high = mid;
        } else {
          low = mid;
        }
      }
      roots.push((low + high) / 2);
    }

    yPrev = yCurr;
  }
  return roots;
}

/**
 * Calculates the first few allowed energy levels for the potential well.
 * @param l The length of the well.
 * @param v0 The height of the potential barrier.
 * @param maxLevels The maximum number of energy levels to return.
 * @returns A sorted array of the calculated energy levels.
 */
export function calculateEnergyLevels(l: number, v0: number, maxLevels: number = 5): number[] {
  // Define wave numbers based on energy E
  const k = (e: number) => Math.sqrt(e / HBAR_SQ_OVER_2M); // Region with V=0
  const K = (e: number) => Math.sqrt(Math.abs(v0 - e) / HBAR_SQ_OVER_2M); // Region with V=V0

  // Transcendental equations for different scenarios (even/odd parity, E < V0 or E > V0)
  // We are looking for E where these functions are zero.
  // Using cot(x) = 1/tan(x)
  
  // E < V0
  const f_even_sub = (e: number) => k(e) / Math.tan(k(e) * l / 4) - K(e) * Math.tanh(K(e) * l / 4);
  const f_odd_sub = (e: number) => k(e) / Math.tan(k(e) * l / 4) + K(e) / Math.tanh(K(e) * l / 4);
  
  // E > V0
  const f_even_super = (e: number) => k(e) / Math.tan(k(e) * l / 4) - K(e) * Math.tan(K(e) * l / 4);
  const f_odd_super = (e: number) => k(e) / Math.tan(k(e) * l / 4) + K(e) / Math.tan(K(e) * l / 4);

  // Find roots for energies below V0
  const roots_even_sub = findRoots(f_even_sub, 0.001, v0 * 0.999, 2000);
  const roots_odd_sub = findRoots(f_odd_sub, 0.001, v0 * 0.999, 2000);
  
  // Find roots for energies above V0. Search up to a reasonable limit.
  const maxEnergy = v0 * 3; 
  const roots_even_super = findRoots(f_even_super, v0 * 1.001, maxEnergy, 2000);
  const roots_odd_super = findRoots(f_odd_super, v0 * 1.001, maxEnergy, 2000);

  const allRoots = [
    ...roots_even_sub,
    ...roots_odd_sub,
    ...roots_even_super,
    ...roots_odd_super,
  ];

  // Combine, sort, and clean up the results
  const uniqueRoots = allRoots
    .filter(e => e > 0 && e < (v0 * 2)) // Only show levels within the plotted wall height
    .sort((a, b) => a - b)
    .reduce((acc, current) => {
        // De-duplicate roots that are too close together
        if (acc.length === 0 || current - acc[acc.length - 1] > 0.01) {
            acc.push(current);
        }
        return acc;
    }, [] as number[]);

  return uniqueRoots.slice(0, maxLevels);
}
