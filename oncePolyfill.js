//loadash library has once function
//it only runs a function once

function once(func,context){
    let ran; // to check whether it has ran once

    //defining closure

    return function(){
        if(func){
            ran=func.apply(context||this,arguments);//[1,2,3] or just func() here apply is used to pass the arguments
            func=null;
        }

        return ran;
    }
}


const hello=once((a,b)=>console.log("hello",a,b));


hello(1,2);
hello(1,2);
hello(1,2);//running multiple times