//arr.reduce((acc,curr,i,arr)={},initialValue);

Array.prototype.myReduce=function(cb,initialValue){
    var accumulator=initialValue;

    for (let index = 0; index < this.length; index++) {
        //accumulator takes the first value as intitial value if initial value is ommited by the user
        accumulator=accumulator?cb(accumulator,this[index],index,this):this[index];
        
    }

    return accumulator;
}

let nums=[3,4,5,6];

let values=nums.myReduce((acc,num,i,arr)=>{
    return acc+num;
})

console.log(values);