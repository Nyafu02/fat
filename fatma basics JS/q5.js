function sumOfNumber(n){
 let sum = 0;
    for (let i = 1; i <= n; i++)
    sum = sum + i;
    return sum;
} 
let result = sumOfNumber(2);
console.log("summation of number up to n is" + result);