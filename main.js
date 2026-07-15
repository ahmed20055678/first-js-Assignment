//1
console.log(+"123"+7)
//2
function fal(val){
    if(val==false){
        console.log("vaild")
    }
}
fal(0)
//3
let i=1
for(i;i<11;i++){
    if(i%2==0){
        continue
    }
    console.log(i)
}
//4
let arr=[1,2,3,4,5]
let arrc=arr.filter(function(e){
    return e%2==0
})
console.log(arrc)
//5
let a=[1,2,3]
let b=[4,5,6]
let c=[...a,...b]
console.log(c)
//6
let day=2;
switch (day) {
case 1:
    console.log("Sunday")
        break;
case 2:
    console.log("Monday")
    break;
    
case 3:
    console.log("Tuesday")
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
        break;
}
//7
let arr2=["a","ab","abc"]
let len=arr2.map(function(e){
    return e.length
})
console.log(len)
//8

function dive(val){
    if (val%3==0&&val%5==0) {
        console.log("divisible for both")
    }
}
dive(15)
//9
let m= (val)=>{
    return val**2
}
console.log(m(5))
//10
let person={
    name:"ahmed",
    age:"21",
}
function show(){
    let {name,age}=person
    return `${name} is ${age} years old`
}
console.log(show())
//11
function add(...num){
    let sum = 0;

    for(let i = 0; i < num.length; i++){
        sum += num[i];
    }

    return sum;
}

console.log(add(1,2,3,4,5));
//12
let time=setTimeout(t,3000)
function t(){
    console.log("success")
}
//13
let arr3=[1,3,7,2,4]
i=0
function big(){
    max=arr3[0]
    for(i;i<arr3.length;i++){
        if(max<arr3[i]){
            max=arr3[i]

        }
    }
    return max
}
console.log(big())

//14
let example={
    name:"ahmed",
    age:21,
}
function ex(val){
    return Object.keys(val)
}
console.log(ex(example))

// 15
let arr4="the quick brown box"
function sp(){
    return arr4.split(" ")
}
console.log(sp())



//2(1)
// (forEach): use when we need to excute all elemment on array
// let arr = [1, 2, 3];
// arr.forEach(function(el) {
//     console.log(el);
// });
// (for):when we need more control like breack or continue
//let arr = [1, 2, 3];
// for (let el of arr) {
//     console.log(el);
// }


//2(2)Hoisting
// console.log(x);
// var x = 5;

//TDZ
//console.log(y);
// let y = 5;

//2(3)
5=="5"// Compares the value only
5==="5"// Compares  the value and the data type

//2(4)
//ry-catch helps us handle errors
// The code runs inside try and if an error happens catch handles it
// // try {
//     console.log(x);
// }
// catch(error) {
//     console.log("An error occurred");
// }
//It is useful in async operations to catch errors and prevent the program from stopping.

//2(5)
// Type Conversion
// let x = "123";
// console.log(Number(x));
// console.log(+x));

//Type Coercion
//console.log("5" * 2);
