function partialUpdate<T extends object>(obj: T, updates: Partial<T>): T {
  const result = {} as T;
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      (result as any)[key] = obj[key];
    }
  }
  for (const key in updates) {
    if (Object.prototype.hasOwnProperty.call(updates, key)) {
      (result as any)[key] = updates[key];
    }
  }
  return result;
}

const result1 = partialUpdate(
  { name: 'Alice', age: 30, job: 'Developer' },
  { age: 31 }
);
console.log(result1);

const result2 = partialUpdate(
  { name: 'Alice', age: 30, job: 'Developer' },
  { name: 'Bob', job: 'Designer' }
);
console.log(result2);