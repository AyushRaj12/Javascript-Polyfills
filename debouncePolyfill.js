//Throttling ensures a function is called at a fixed rate, while debouncing executes a function only after a period of inactivity has passed

const btn=document.querySelector(".increment_btn");
const btnPress=document.querySelector(".increment_pressed");
const count=document.querySelector(".increment_count");

var triggerCount=0;
var pressedCount=0;

const debounce=(cb,delay)=>{
    let timer;

    return function(...args){
        if(timer){
             clearTimeout(timer);
        }
    timer=setTimeout(()=>{
          cb(...args)
    },delay);
   }
};

const debounceCount=debounce((count)=>{
triggerCount+=1;
count.innerHTML=triggerCount;
},800)

btn.addEventListener("click",()=>{
    btnPress.innerHTML=++pressedCount;

    debounceCount(count);
})


