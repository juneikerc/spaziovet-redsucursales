/**
 * Generates an array of random unique indices from a collection
 * @param totalItems Total number of items in the collection
 * @param count Number of random indices to generate
 * @returns Array of random unique indices
 */
export function getRandomIndices(totalItems: number, count: number): number[] {
  // Ensure we don't try to get more items than exist
  const actualCount = Math.min(count, totalItems);

  // Create an array of all possible indices
  const allIndices = Array.from({ length: totalItems }, (_, i) => i);

  // Shuffle the array using Fisher-Yates algorithm
  for (let i = allIndices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allIndices[i], allIndices[j]] = [allIndices[j], allIndices[i]];
  }

  // Return the first 'count' elements
  return allIndices.slice(0, actualCount);
}
