let user: {
    name: string;
    age: number;
    isadmin: boolean;
 } = {
     name: "amir",
     age: 24,
     isadmin: true,
}

console.log("amir");
 console.log(25);
console.log(true);
console.log(user.name) //create object


//object(inline structure)
let car: {
    brand: string;
    model: string;
    year: number;
}={
    brand: "toyota",
    model: "collora",
    year: 2024,
}
console.log(car.brand);
console.log(car.model);
console.log(car.year);
//deffine interface 
interface User{
    name: string;
    age: number;
   
}
 let user1: User = {
    name: "amir",
    age: 24,
   
    
 }
 let user2: User = {
    name: "aziz",
    age: 20,
   
 }

 console.log(user1.name);
 console.log(user2.age);
 
// interface extend
 interface Person {
  name: string;
  age: number;
}

interface Employee extends Person {
  salary: number;
}

let emp: Employee = {
  name: "Amir",
  age: 24,
  salary: 50000,
};
console.log(emp);




 
