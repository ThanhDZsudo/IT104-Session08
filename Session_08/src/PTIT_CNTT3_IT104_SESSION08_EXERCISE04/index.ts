function merge<T, U>(obj:T, obj1: U):T & U{
    return {...obj, ...obj1} 
}
const person = { name: "Thành", age: 19 }
const job = {title: "Học lập trình", city: "Hà Nội"}
const combined = merge(person,job);
console.log(combined);