export function generateRandomEmail(): string {
  const randomNumber = Math.floor(Math.random() * 100000);

  return `user${randomNumber}@test.com`;
}

export function getCurrentDate(): string {
  return new Date().toISOString();
}