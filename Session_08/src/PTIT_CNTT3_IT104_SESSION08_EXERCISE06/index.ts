function findElement<T>(arr: T[], value: T): T | undefined {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return arr[i];
        }
    }
    return undefined;
}

const numbers = [1, 2, 3, 4, 5, 6, 7];
console.log(findElement(numbers, 3));
console.log(findElement(numbers, 9));