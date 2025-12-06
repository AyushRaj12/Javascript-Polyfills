//polyfill for aaply method
// how apply method work
// if we want to invoke a function on the object
// this tasks array a input
Function.prototype.myApply=function(context={},args=[]){
    if(typeof this!=='function'){
        throw new Error(this+" Its not callable");
    }

    if(!Array.isArray(args)){
        throw new TypeError("not an array");
    }
    context.purchase=this;// here function purchase is pointing to our function with this which is purchaseCar

    context.purchase(...args);

}
let car={
    color:"Red",
    company:"ferrari"
}

function purchaseCar(currency,price){
    console.log(`I have purchased ${this.color}-${this.company} car for ${currency} ${price}`)
}

//purchaseCar.apply(car,"Rs",5000000)

//Now polyfill
purchaseCar.myApply(car,["RS",5000000]);




