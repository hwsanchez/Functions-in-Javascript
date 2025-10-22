function loop(x) {
    console.log('x is now: ', x);
    if(x >= 10) {
        return;
    }
    loop(x + 1);
}

loop(0);