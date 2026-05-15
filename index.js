//1
var i = "123";
console.log(Number(i) + 7);
//2
var b = 0;
console.log(b || "Invalid");
//3
for (var i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        continue;
    }
    console.log(i);
}
//4
var arr = [1, 2, 3, 4, 5];
var result = arr.filter((item) => item % 2 === 0);
console.log(result);
//5
var arr1 = [1, 2, 3];
var arr2 = [4, 5, 6];
var arr3 = [...arr1, ...arr2];
console.log(arr3);
//6
var dayNum = 2;
switch (dayNum) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day");
}
//7
var arrStr = ["a", "ab", "abc"];
var result = arrStr.map((item) => item.length);
console.log(result);
//8
var DivsiableByBoth = (num) => num % 3 === 0 && num % 5 === 0 && "Divisible by both";
console.log(DivsiableByBoth(15));
//9
var square = (num) => num ** 2;
console.log(square(5));
//10
var ultFun = (...nums) => nums.reduce((acc, curr) => acc + curr);
console.log(ultFun(1, 2, 3, 4, 5));
//11
var successProm = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Success");
    }, 3000);
});
successProm.then((message) => console.log(message));
//12
var larNum = (arr) => Math.max(...arr);
console.log(larNum([1, 3, 7, 2, 4]));
//13
var obj = {
    name: "John", age: 30
}
console.log(Object.keys(obj));
//14
var bigStr="The quick brown fox";
var arr=[];
var result=bigStr.split(" ").map((item)=>arr.push(item));
console.log(arr);
//B
//1
//foreach used only to iterate over the array and cannot return a value but forof can return a value if i want to edit on array i should use foreach but if i want to return or break or continue a value i should use forof
//2
/**
 * hoisting is a process that happens with the var variables and functions its allowed to up all the var variables and functions to the top of the scope but not the let and const variables because they are not hoisted 
 * and they are not allowed to be used before they are declared and if we tried to use let without declare it it will be in temporal dead zone and it will throw an error.
 * 
 */
//eaxample of hoisting
// console.log(e);
// var e=10;
// console.log(e);
//example of not hoisting
// console.log(f);
// let f=10;
// console.log(f);
//example of temporal dead zone
// console.log(g);
// const g=10;
// console.log(g);
//3
/**i f i want to compaing only the value i should use "==" 
 * but if i want to compaing the value and the type i should use "==="
 * 
 */
//4
/**
 * we used try/catch to can handel and detict the errors and it a good way to detect any failuer and and async process
 * this is an example :
 */
// var promFun= async ()=>{
//     try{
//         const res=await fetch("https://anything.com");
//         const data=await res.json();
//         console.log(data);
//     }catch(e){
//         console.log("Error:",e);
//     }
// }
// promFun();
//5
/**
 * conversion called on the process when i casting any variable manaully like let num=Number("123");
 * but Coercion when js casting the varibles automaticly like console.log("125"-5); the result will be 120 because js down casting the string to number to complete the substitution process 
 */

