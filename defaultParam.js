function calc(a, b) {
    return (2*(a+b))
}
console.log(calc(2,3)) // 10
console.log(calc(2)) // NaN

function calcular(a = 0, b = 0) { // with default values if the call doesnt have params
    return 2*(a+b) 
}

console.log(calcular(2)); // 4
console.log(calcular()); // 0