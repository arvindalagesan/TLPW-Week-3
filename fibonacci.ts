function fibonacci(n:number):number{

let a=0
let b=1

for(let i=0; i<n; i++){

    let temp = a + b

    a=b

    b=temp
}

return a

}
console.log(fibonacci(0))
console.log(fibonacci(1))
console.log(fibonacci(6))