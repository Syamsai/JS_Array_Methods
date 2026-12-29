// // let nameObj = {
// //     firstName: "Syam",
// //     lastName: "Sai",
// //     printFullName: function () {
// //         console.log(this.firstName + " " + this.lastName);
// //     }
// // }

// let nameObj = {
//     firstName: "Syam",
//     lastName: "Sai",   
// }

// let printFullName = function (hometown, state) {
//     console.log(this.firstName + " " + this.lastName + " from " + hometown + " " + state);
// };

// printFullName.call(nameObj, 'Attili', 'Andhra Pradesh');

// let name2Obj = {
//     firstName: "Sachin",
//     lastName: "Tendulkar",
// }

// // function borrowing
// printFullName.call(name2Obj, "Mumbai", 'Maharastra');

// printFullName.apply(name2Obj, ["Mumbai", 'Maharastra']);

// // bind method
// let printMyName = printFullName.bind(name2Obj, 'Mumbai', 'Maharashtra');
// console.log(printMyName());
// printMyName();

// // Without return → console.log(printMyName()) logs the console output first, then undefined (because printFullName doesn't return anything).

// // With return → console.log(printMyName()) logs the returned string directly.

// // Polyfill for bind method
// Function.prototype.mybind = function (...args) {
//     let obj = this,
//         params = args.slice(1);
//     return function (...args2) {
//         obj.apply(args[0], [...params, ...args2]);      
//     }
// };

// let printName = printFullName.mybind(name2Obj, 'Mumbai');
// printName('India');

// // Currying in JavaScript
// // 1 way is using bind method, 1 way is using function closures

// let multiply = function (x, y) {
//     console.log(x * y);
// }

// let multiplyByTwo = multiply.bind(this, 2);
// multiplyByTwo(3);

// let multi = function (x) {
//     return function (y) {
//         console.log(x * y);
//     }
// }   

// let multiByTwo = multi(2);
// multiByTwo(3);

// multi(2)(3);

// // Hoisting in JS
// //getName();
// console.log(x);
// var x = 7;
// console.log(getName);
// // function getName () {
// //     console.log('Namsthe Javascript');
// // }
// var getName = () => {
//     console.log('Namasthe Javascript!');
// }

// // Debouncing in Javascript
// let counter = 0;
// const getData = () => {
//     console.log('Fetching Data...', counter++);
// }

// const debounce = function (fn, delay) {
//     let timer;
//     return function () {
//         let context = this,
//             args = arguments
//         clearTimeout(timer);
//         timer = setTimeout(() => {
//             fn.apply(context, args);
//         }, delay);
//     }
// }

// const betterFunction = debounce(getData, 300);

// // Closures in JS
// function xz() {
//     let a = 7;
//     return function y() {
//         console.log(a);
//     }
// }
// var z = xz();
// z();

// // async vs defer attribute in JS

// // when we are using normal script tag
// // ---HTML PARSING--- 
// // when it encounters script tag, it will stop html parsing
// // and fetch the script and execute it.

// // when we are using async script tag
// // ---HTML PARSING--- 
// // when it encounters script tag, it will continue html parsing
// // and fetch the script parallally, once the fetching done then, it will stop
// // html parsing and execute it.

// // when we are using defer script tag
// // ---HTML PARSING--- 
// // when it encounters script tag, it will continue html parsing
// // and fetch the script, once the html parsing completed then
// // it will execute the script.

// // when should I use what?
// // async attribute doesn't gurantee the order of 
// // execution of scripts but defer does.

// // Event Bubbling, Capturing aka Trickling in JS
// // document.querySelector('#grandParent')
// // .addEventListener('click', () => {
// //     console.log('grandParent Clicked!');
// // }, false);

// // document.querySelector('#parent')
// // .addEventListener('click', () => {
// //     console.log('parent Clicked!');
// // }, false);

// // document.querySelector('#child')
// // .addEventListener('click', () => {
// //     console.log('child Clicked!');
// // }, false);

// // Event Delegation in JS 
// // is a technique of handling events in our webpage
// // in better way
// // document.querySelector('#category')
// // .addEventListener('click', (e) => {
// //     console.log(e.target.id);
// //     if(e.target.tagName == 'LI') {
// //         window.location.href = "/" + e.target.id;
// //     }
// // });

// // Sum(1)(2)(3)(4)....(n) question
// let sum = function(a) {
//     return function(b) {
//         if(b) {
//             return sum(a+b);
//         }
//         return a;
//     }
// }

// //ES6 syntax
// let sumES6 = a => b => b ? sumES6(a+b) : a;

// console.log(sumES6(1)(2)(3)(4)());

// // Understanding Prototype and Prototypal Inheritance
// // let arr = ['Akshay', 'Aditya'];
// // let obj = {
// //     name: 'Akshay',
// //     city: 'Attili',
// //     getIntro: function(){
// //         console.log(this.name + " from " + this.city);
// //     }
// // }

// // function fun(){

// // }
// // arr.__proto__
// // Array.prototype
// // arr.__proto__.__proto__
// // Object.prototype
// // arr.__proto__.__proto__._proto__
// // null

// // fun.__proto__
// // Function.prototype
// // fun.__proto__.__proto__
// // Object.prototype
// // fun.__proto__.__proto__.__proto__
// // null

// // Object.prototype.__proto__
// // null

// // Thinking Recursively

// // input
// let user = {
//     name: 'Akshay',
//     address: {
//         personal: {
//             city: 'Attili',
//             area: 'Market'
//         },
//         office: {
//             city: 'Hyderabad',
//             area: {
//                 landMark: 'Gachibowli'
//             }
//         }
//     }
// }

// // output
// let finalOutput = {
//     user_name: 'Akshay',
//     user_address_personal_city: 'Attli',
//     user_address_personal_area: 'Market',
//     user_address_office_city: 'Hyderbad',
//     user_address_office_area: 'Gachibowli'
// }

let name ={
    firstName: 'Syam',
    lastName: 'Sai',
}

let printFullName = function(hoemtown, state, country) {
        console.log(this.firstName + " " + this.lastName + "," + hoemtown + "," + state + ", " + country);
}
printFullName.call(name, 'Dehradun', 'UttarPradesh');

let name2 = {
    firstName: 'Sachin',
    lastName: 'Tendulkar'
}

//function borrowing
printFullName.call(name2, 'Mumbai', 'Maharastra');

printFullName.apply(name2, ['Mumbai', 'Maharastra']);

//bind
let printMyName = printFullName.bind(name2, 'Mumbai', 'Maharastra');
printMyName('India');

Function.prototype.mybind = function(...args) {
    let obj = this,
    params = args.slice(1);
    return function (...args2) {
        obj.apply(args[0], [...params, ...args2]);
    }
}

let printMyBindName = printFullName.mybind(name2, 'Mumbai', 'Maharastra');
printMyBindName('India');

