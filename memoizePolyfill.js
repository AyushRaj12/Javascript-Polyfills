function myMemoize(fn,context){
    let res={};
    return function(...args){
        let argsCache=JSON.stringify(args);
        if(!res[argsCache]){
            res[argsCache]=fn.call(context||this,...args);
        }
        console.log(res);
        return res[argsCache];
    };
}

// res={
//     "5,6":30
// }

const clumsyProduct=(num1,num2)=>{
   for(let i=1;i<1000000000;i++){
    
   }
   return num1*num2;
}

const memoizedClumsyProduct=myMemoize(clumsyProduct);

console.time("FirstCall");
console.log(memoizedClumsyProduct(9467,3443));//this stores the value
console.timeEnd("FirstCall")


console.time("SecondCall");
console.log(memoizedClumsyProduct(9467,3443));//this returns the value
console.timeEnd("SecondCall")