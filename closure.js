//Closure offers a way to create private variables:
//Closure always involve a function within a function which is returned by the outer function:

function fun1() {
    let age = 20;

    function fun2(){
        console.log(age);
        age++;
    }

    return fun2
}

const result = fun1();
for (let i=0; i < 5; i++){
 result();
};
//console.log(age);