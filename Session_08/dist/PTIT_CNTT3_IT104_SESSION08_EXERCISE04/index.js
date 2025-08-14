function merge(obj, obj1) {
    return Object.assign(Object.assign({}, obj), obj1);
}
const person = { name: "Thành", age: 19 };
const job = { title: "Học lập trình", city: "Hà Nội" };
const combined = merge(person, job);
console.log(combined);
