Array.prototype.myMap=function(cb){
    let temp=[];

    for (let index = 0; index < this.length; index++) {
        temp.push(cb(this[index],index,this));
        
    }

    return temp;
}

let nums=[3,6,9]

const multiplyThree=nums.myMap((num,i,nums)=>{
    return num*3;
})

console.log(multiplyThree);