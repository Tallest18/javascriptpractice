//remove falsy values

const arr =[, 1, 0, false, 2, '', 3];
const clean = [];

for(let n of arr){
    if(n) clean.push(n);
}
console.log(clean);