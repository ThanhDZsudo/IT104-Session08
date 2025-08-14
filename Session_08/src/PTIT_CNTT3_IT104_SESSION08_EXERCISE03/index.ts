function reverseArray<T>(arr: T[]): T[] {
    let tempArr = arr.slice();
    let length = arr.length;
    for (let i = 0; i < length / 2; i++) {
        let temp = tempArr[i];
        tempArr[i] = tempArr[length - 1 - i];
        tempArr[length - 1 - i] = temp;
    }
    return tempArr;
}

console.log(reverseArray([6, 2, 9]));
console.log(reverseArray(['f', 'p', 'l']));