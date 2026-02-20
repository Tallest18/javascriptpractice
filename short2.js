//this lost inside callback function

const user = {
    name: 'John',
    greet() {
        setTimeout(function() {
            console.log(this.name);
        }, 0);   
    }
};