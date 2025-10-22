//Inmediately Invoked Function <Expression IIFE
//Why do you need IIFE? Data Privacy!
(function (name, d, t){
    var prefix = 'Hugo says from IIFE: '
console.log(prefix, `Hello, ${name}! How are you?`);
console.log(d);
console.log(t)
})('Totti', document, this);
console.log(prefix);
