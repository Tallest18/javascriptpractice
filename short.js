 // move all zeros to end

 const arr = [0,1,0,3,0,5];
 const result = [];

 let zeros = 0;
 for( let n of arr){
    n===0 ? zeros++ : result.push(n);
 }
 while(zeros--) result.push(0)

console.log(result)


//find missing number

const arr1 = [1,2,4,5];
const n1 = 5

let total = n1*(n1+1)/2;
let sum = arr1.reduce((a,b) => a+b,0);

console.log(total-sum);