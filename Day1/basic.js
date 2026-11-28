// var a=34;
// var b=34.564;
// var c="Hello";
// var d=true;
// var e=null;
// var f;

// console.log(typeof a)
// console.log(typeof b)
// console.log(typeof c)
// console.log(typeof d)
// console.log(typeof e)
// console.log(typeof f)

// var s=34;
// var t=34;
// console.log(s+t)


// Strict operator: ===/!==
// a=30
// b=40
// if (a < b) {
//     console.log("a is less than b")
// } else if (a > b) {
//     console.log("a is greater than b")
// } else {
//     console.log("a is equal to b")
// }

// a=1;
// while (a < 10) {
//     console.log(a);
//     a++;
// }

// for (var i=0; i<5; i++) {
//     console.log(i);
// }

//functions

// function myfun(){
//     console.log("Hello")
// }
// myfun()

// function add(a,b){
//     console.log(a+b)
// }
// add(10,15)

// function sub(a,b){
//     return a-b
// }
// console.log(sub(10,5))


// function mul(a,b){
//     console.log(a*b)
//     return a*b
// }
// console.log(mul(10,5))
// mul(10,5)

// ES6
// function myfun(num1,num2){
//     console.log(num1+num2)
// }
// const fun1=function(num1,num2){
//     console.log(num1+num2)
// }
// const fun2=(num1,num2)=>{
//     console.log(num1+num2)
// }
// const fun3=(num1,num2)=>console.log(num1+num2)

// myfun(10,20)
// fun1(10,10)
// fun2(10,15)
// fun3(10,2)

// let arr=[10,"shivani",true,35.7]
// // console.log(arr[0])
// // for (const i of arr){
// //     console.log(i)
// // }
// console.log(arr)
// arr.pop()
// console.log(arr)
// console.log(arr.length)
// arr.push(100)
// console.log(arr)
// arr.shift()
// console.log(arr)
// arr.unshift(50)
// console.log(arr)
// arr.splice(1,3)
// console.log(arr)

let obj={
    id:101,
    name:"shivani",
    age:20,
    city:"jagtial",
    techStack:["html","css","js","react"]
}
console.log(obj)
console.log(obj.name)
console.log(obj.techStack[0])
