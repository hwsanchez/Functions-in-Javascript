var calculations = 0;
let results = [];
function isPrime(num) {
    if(num === 1) return false;
    if(num === 2) return true;
    for(let i = 2; i <= Math.sqrt(num); i++){
        calculations++;
        if(num % i === 0){
            results.push({number: num, calculations: calculations, prime: false})
            return(false)
        }
    }
    results.push({number: num, calculations: calculations, prime: true});
    calculations = 0;
    return true;

}

console.log("prime numbers:")
for(let x = 2; x < 200; x++) {

if(isPrime(x)){
    console.log(x);
}
}
console.log("results:");
console.log(results)





