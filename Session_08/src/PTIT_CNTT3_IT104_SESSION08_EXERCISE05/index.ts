function findFirstEven<T>(arr: T[], predicate:(value:T) => boolean):T | undefined{
    for(let item of arr){
        if(typeof item === "number" && item % 2 ===0 && predicate(item)){
            return item;
        }
    }
    return undefined;
}
const array = [1,2,3,4,5,6,7,8,9];
console.log(findFirstEven(array,num => num > 2));