// A function can be created with a function declaration, but also as a function expression.
//A function expression can be anonymous: it does not have to have a name:

const square = function (number) {
    return number * number;
}

console.log('square of 4: ', square(4))

//However, a name can be provided with a function expression. This allows the function to refer to itself:
const factorial = function fac(n) {
    return n < 2 ? 1 : n * fac(n - 1); 
};

console.log('Factorial of 5: ', factorial(5));

// Function expressions are convenient when passing a function as an argument to another function.
//This example defines a map function that recieves a function as a first argument and an array as a second argument.
// then its called with a function defined as a function expression:

function map(f, a) {
    const result = new Array(a.length);
    for (let i = 0; i < a.length; i++){
        result[i] = f(a[i]);
    }

    return result;
}

const numbers = [1, 2, 3, 4, 5, 6];
//A name can be provided with a function expression
const cubedNumbers = map( function (x) {
    return x * x * x;
}, numbers);

console.log('Original array: ', numbers);
console.log('cubedNumber: ', cubedNumbers)