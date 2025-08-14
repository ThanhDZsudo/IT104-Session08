function flatten(arr) {
    const array = [];
    for (const subArr of arr) {
        for (const item of subArr) {
            array.push(item);
        }
    }
    return array;
}
console.log(flatten([[1, 2], [3, 4], [5, 6]]));
