//Rest Parameter: allows you to have an infinite number of parameters:
// Rules: 1 - only ONE rest Parameter (w spread operator WHICH will be assing to an array)
//        2 - the rest param must be the last parameter!
function collectThings(a, ...b) {
    console.log(a);
    for(let i = 0; i < b.length; i++){
        console.log(b[i]);
    }
}

collectThings(1, 2, 3, 4, 5, 56)