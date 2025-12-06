function PromisePloyfill(executor){
 
    let onResolve,
    onReject,
    isFullfilled=false,
    isRejected=false,
    isCalled=false,
    value;

    function resolve(val){
        value=val;
        isFullfilled=true;

        if(typeof onResolve==='function'){
           isCalled=true;
           onResolve(val)
        }
    }

    function reject(val){
         value=val;
         isRejected=true;

        if(typeof onReject==='function'){
           isCalled=true;
           onReject(val)
        }

    }

    this.then=function(callback){
        onResolve=callback;
        if(isFullfilled && !isCalled){
            onResolve(value);
            isCalled=true;
        }

        return this;
    }
    this.catch=function(callback){
        onReject=callback;
        if(isRejected && !isCalled){
            onReject(value);
            isCalled=true;
        }

        return this;
    }

    try{
    executor(resolve,reject)
    }catch(error){
        reject(error)
    }
}


const examplePromise=new PromisePloyfill((resolve,reject)=>{
  //  setTimeout(()=>{
          reject(2);
  // },1000)
})
//this will work for both synchronous and asynchronous
//In case of asynchronous it starts execution from this.then andin sychronouse from resolve

examplePromise.then((res)=>{console.log(res)}).catch((err)=>{console.error(err)})


//to create resolve polyfill

PromisePloyfill.resolve=(val)=>{
    return new PromisePloyfill(function executor(resolve,reject){
        resolve(val);
    })
}

//to create reject polyfill
PromisePloyfill.reject=(val)=>{
    return new PromisePloyfill(function executor(resolve,reject){
        reject(val);
    })
}



