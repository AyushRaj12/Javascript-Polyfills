function subscribeVideo(username){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            reject(`Subscribe to ${username}`)
        },1000)
    })
}

function likeTheVideo(video){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(`Like the ${video}`)
        },1000)
    })
}

function shareTheVideo(video){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(`Share the ${video}`)
        },1000)
    })
}

Promise.allPolyfill=(promises)=>{
    return new Promise((resolve,reject)=>{
           const result=[];

           if(!promises){
              resolve(result);
              return;
           }

        let pending=promises.length;

        promises.forEach((promise,idx) => {
            Promise.resolve(promise).then((res)=>{
                result[idx]=res;
                pending--;
                if(pending===0){ //once all the promise is covered we resolve entire promise
                    resolve(result);
                }
            },reject)
        });


    })
}

//if any promise fail then it will reject to all promise

Promise.allPolyfill([
    subscribeVideo("Ayush Raj"),
    likeTheVideo("Javascript tuitorial"),
    shareTheVideo("Javascript tuitorial")
]).then((val)=>{
    console.log(val)
}).catch((err)=>{
    console.error(err)
})
//we can use promise polyfill that was created

// Promise.all([
//     subscribeVideo("Ayush Raj"),
//     likeTheVideo("Javascript tuitorial"),
//     shareTheVideo("Javascript tuitorial")
// ]).then((val)=>{
//     console.log(val)
// })