
function updateAge(person, newAge){
    person.age = newAge;
}
let person = {name: "Sneha", age: 21};
updateAge(person, 22);
console.log(person.age);