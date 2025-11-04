// function add(a:string, b:string):string

// function add(a:number, b:number):number

// function add(a:any, b:any):any {
//     return a + b;
// }

// console.log(add(5, 10)); // Output: 15;
// console.log(add("Hello, ", "World!")); // Output: Hello, World!


interface keyPair {
  key: number
  value: string
}

let kv1: keyPair  = { key: 1, value: "Steve" }
let kv2: keyPair  = { key: 2, value: "Bill" }

console.log(kv1);
console.log(kv2);
