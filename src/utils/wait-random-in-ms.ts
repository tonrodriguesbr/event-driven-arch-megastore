export function waitRandomInMs(min: number, max: number): Promise<void> {
  const randomMs = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, randomMs));
}
