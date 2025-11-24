// let str1 = "hello everyone";
// let str2 = "Hello";
// console.log(str1.length);
// console.log(str2.charAt(3));
// console.log(str1.toUpperCase());
// console.log(str1.toLowerCase());
// console.log(str1.lastIndexOf('l'));
// console.log(str1.repeat(3));
// console.log(str1.replaceAll("hello","hi"));
// console.log(str1.substring(6,11));
// console.log(str1.trim());
// console.log(str1.split(" "));               
// console.log(str1.slice(1,3));
// console.log(str1.search(1,3));

// let str= "hi hello good afternoon";
// c = 0;
// console.log(str.length)
// for(i=0;i<str.length;i++){
//   if(str.charAt(i)==" "){
//     c++
//   }
// }
// console.log(c+1);

// let a = {name:"Sriram", age:22, place: "Hyd", arr:[1,2,3,4], greet:function(){return "hello hii"},obj:{a1:100,a2:200} };
// console.log(a.arr[2]);
// console.log(a.greet());
// console.log(a.obj?.a2);

// let obj = {
//     name:"sriram",
//     age:0,
//     place:"hyderabad"
// };
// // let{name, age, place} = obj;
// // console.log(name,age,place);
// let {name: name1, age: age1} = obj;
// console.log(name1,age1);

function greet({name}){
    console.log(name);
}
greet({name:"abc"})

let name="sriram";
let a = {name:"anirudh",greet:function()    {
    console.log(this.name);
}}
a.greet();