//Throttling ensures a function is called at a fixed rate, while debouncing executes a function only after a period of inactivity has passed


const btn=document.querySelector(".increment_btn");
const btnPress=document.querySelector(".increment_pressed");
const count=document.querySelector(".increment_count");

var triggerCount=0;
var pressedCount=0;

const start=new Date().getTime();

const myThrottle=(cb,delay)=>{
   

    let last=0;


    return function(...args){
        let now=new Date().getTime();
        if(now-last<delay){
            return;
        }
        last=now;
        return cb(...args);
   }
};

const throttled=myThrottle(()=>{
triggerCount+=1;
count.innerHTML=triggerCount;
},1000)

btn.addEventListener("click",()=>{
    btnPress.innerHTML=pressedCount++;
     let now=new Date().getTime();
     let seconds=(now-start)/1000;
     console.log(seconds.toFixed());
    throttled();
})


