function factorial(n:number):number{

//checking for negative numbers
if(n<0){
    throw new Error("not a integer")
}

//looping to find factorial
let result = 1

for(let i=2;i<=n;i++){
    result = result*i
}

return result

}
console.log(factorial(6))