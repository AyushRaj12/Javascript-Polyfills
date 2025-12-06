//polyfill for call method
// how call method work
// if we want to invoke a function on the object
Function.prototype.myCall=function(context={},...args){
    if(typeof this!=='function'){
        throw new Error(this+" Its not callable");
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

//purchaseCar.call(car,"Rs",5000000)

//Now polyfill
purchaseCar.myCall(car,"RS",5000000);




