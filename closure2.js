//Closure is a function within a function (nested function). A variable created inside the Closure is only accessible to itself. But the closure has access to the outer function variables.
function outer(x) {
    function inner(y){
        console.log(y);
        return x + y
     }
     return inner
}

const outerReturn = console.log(outer(10));