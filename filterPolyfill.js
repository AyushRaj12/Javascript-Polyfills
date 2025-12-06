Array.prototype.myFilter=function(cb){
  let temp=[];
  for (let index = 0; index < this.length; index++) {
    if(cb(this[index],index,this)){
    temp.push(this[index]);
    }
    
  }

  return temp;
}


let nums=[3,6,7,9];

let values=nums.myFilter((num)=>{
    return num%3==0;
})

console.log(values);