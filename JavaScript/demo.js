// function demo(){
//     console.log("good afternoon")
// }
// demo();


// function ari(){
//     console.log(a+b);
//     console.log(a-b);
//     console.log(a*b);
//     console.log(a/b);
//     console.log(a%b);
// }
// a = 10;
// b = 20;
// ari();


// function par(a){   //formal paramaters
//     console.log(a);
// }
// par("good evening"); //actual parameters


// function add(a,b){
//   console.log(a+b);
// }
// let a = 10;
// let b = 20;
// let c = 32;
// let d = 20;
// add(a,b);
// add(c,d);


// function fact(x) {
//     let f = 1;
//     for (let i = 1; i <= x; i++) {
//         f = f * i;
//     }
//     return f;
// }
// console.log(fact(4));
// console.log(fact(5));


//Anonymous Function
// let a = function(){
//     console.log("HI ra mama");
// }
// a();


//Named Function
// let b = function 5demo(){
//     console.log("good morning");
// }
// b();


// let a = () => {
//     return "hello";
// }
// console.log(a());


// let x = () => "Hii" ;
// console.log(x());


// let x = (a,b) => a+b ;
// console.log(x(20,25));  


// let a = (x) => {
//     let f = 1;
//     for(let i = 1; i <= x ; i++){
//         f = f * i;
//     }
//     return f ;
// }
// console.log(a(4));


// function a(cal){
//     cal();
// }
//  function demo(){
//     console.log("helloo");
//  }
// a(demo);


// function hi(k,l,m){
//     k();
//     l();
//     m();
// }
// function o(){
//     console.log("o ra");
// }
// function p(){
//     console.log("p ra");
// }
// function q(){
//     console.log("q ra");
// }
// hi(o,p,q);


// function add(x){
//     return x + 5;
// }
// function mul(x){
//     return x * 5;
// }
// console.log(mul(add(5)));


// function add(x){
//     return x + 5;
// }
// function mul(x){
//     return x * 5;
// }
// function composition(f,g){
//     return function (x){
//        return f(g(x));
//     }
// }
// let c = composition(add,mul);
// console.log(c(10));



//Arrays  -----
// let arr = Array(10,20,30,40,50);
//     for(let i in arr){
//         console.log(i,arr[i]);
//     }

// let arr = [10,90,22,20,5,30,40,50];
// console.log(arr);
// //arr.push(60);
// //arr.pop();
// // arr.shift();
// // arr.unshift(4);
// // arr.indexOf(2);
// arr.reverse();

// console.log(arr);


//  let arr= [1, 2, "name", {a1: 10, a2:20}, function() {return "hello"}, [6,7,8]];
//  console.log(arr[5]?.[1]);

//let arr=[10, 20];
//  let a =arr.find(x => x>30);
//  console.log(a);

//  let b=arr.filter(x => x>30);
//  console.log(b);

//  let c=arr.map(x => x*2);
//  console.log(a);


// let arr=[10, 20];
//  let a=arr.reduce((mul,x) => mul*x,1);
// console.log(a);






