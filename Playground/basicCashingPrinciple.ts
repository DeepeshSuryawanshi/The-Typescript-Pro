const resultCache  = new Map<string, number>();

async function twoSum(a: number, b: number): Promise<number> {
  const key = `${a}+${b}`;

  // Check cache first
  if (resultCache .has(key)) {
    console.log("Cache hit!");
    return resultCache .get(key)!;
  }

  // Calculate the sum
  console.log("Calculating sum...");
  const total: number = a + b;

  // Store result in cache
  resultCache .set(key, total);

  return total;
}

// Measure execution time
async function main(): Promise<void> {
  const start: number = performance.now();

  console.log("Result:", await twoSum(1065454, 2089741231));
  console.log("Result:", await twoSum(1065454, 2089741231));

  const end: number = performance.now();
  const totalTime: number = end - start;

  console.log(`Total execution time: ${totalTime.toFixed(3)} ms`);
}
main();