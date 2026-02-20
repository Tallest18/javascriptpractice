//flatten this array

const arr = [1, [2, [3,4]], 5];

function flatten(a, res = []) {
    for(let i of a){
        Array.isArray(i)?
            flatten(i, res): res.push(i)
        }
           return res;
        }
console.log(flatten(arr));