// Generate a random integer between min and max (inclusive)
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate a random meow token with randomized casing
export function randomMeowToken(): string {
  const meow = 'meow';
  let result = '';
  
  for (let i = 0; i < meow.length; i++) {
    const char = meow[i];
    result += Math.random() > 0.5 ? char.toUpperCase() : char.toLowerCase();
  }
  
  return result;
}

// Stream meows using requestAnimationFrame for smooth animation
export function streamMeows(
  count: number,
  onChunk: (token: string) => void,
  onDone: () => void
): void {
  let currentIndex = 0;
  
  function streamNext() {
    if (currentIndex >= count) {
      onDone();
      return;
    }
    
    const token = randomMeowToken();
    onChunk(token);
    currentIndex++;
    
    // Add a small delay for slower streaming
    setTimeout(() => {
      requestAnimationFrame(streamNext);
    }, 50); // 50ms delay between each meow
  }
  
  // Start streaming
  requestAnimationFrame(streamNext);
}

// Generate a random count of meows for a reply
export function getRandomMeowCount(): number {
  // Weighted distribution: more likely to be shorter, occasionally longer
  const rand = Math.random();
  
  if (rand < 0.4) {
    // 40% chance: 1-5 meows
    return randomInt(1, 5);
  } else if (rand < 0.8) {
    // 40% chance: 6-15 meows
    return randomInt(6, 15);
  } else if (rand < 0.95) {
    // 15% chance: 16-25 meows
    return randomInt(16, 25);
  } else {
    // 5% chance: 26-40 meows
    return randomInt(26, 40);
  }
}
