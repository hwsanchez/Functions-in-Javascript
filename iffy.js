//Iffy = Inmediately Invoked Function Expression (IIFE)
( function iffy() {
    num++;
    console.log(num);
    return num !== 5 ? iffy(num) : console.log('Done!');
})(num = 0);

// Iffys do NOT pollute the global object namespace! Cool!

//Global:
const x = 'whatever';
const helloWorld = () => "Hello World!";
console.log(x);
console.log(helloWorld());
(() => {
    const x = 'iffy whatever';
    const helloWorld = () => 'Hello IIFE';
    console.log(x);
    console.log(helloWorld())
})(); //In an Iffy the function is enclosed by a parenthesis and its inmediatelly followed by a double parathesis which calls it inmediatelly!