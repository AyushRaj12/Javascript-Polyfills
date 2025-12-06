//It returns as a function instead of instantly executing that function


let car={
    color:"Red",
    company:"ferrari"
}

function purchaseCar(currency,price){
    console.log(`I have purchased ${this.color}-${this.company} car for ${currency} ${price}`)
}


//Now polyfill
Function.prototype.myBind=function(context={},...args){
    if(typeof this !== "function"){
        throw new Error(this+ "cannot be bound as it's not callable")
    }

    context.fn=this;

    return function(...newargs){
        return context.fn(...args,...newargs)
    }
}




const newFunc= purchaseCar.myBind(car,"Rs");
//const newFunc= purchaseCar.bind(car,"Rs",5000000);
//or
//console.log(newFunc("Rs",5000000))
console.log(newFunc(5000000))




