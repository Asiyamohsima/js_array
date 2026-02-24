//let num1=100
//let num2=200
//if(num2>num1){
    //var msg="Done"
    //console.log("Successful!");
//}
//console.log(msg);

//functions in js:
//function sum(){
   // return a+b
//}
//ans=sum(2,3)
//console.log(ans)

//arrow funcrio(explicit return)
//const addArrow=(a,b) =>{
    //return a*b;
//};
//arrow function(implicit return-great for single-line components)
//1.refactor to a standad arrow function 
//function greetUser(namee){
   // return `Hello,${name}! Welcome to react.`;
//}
//2.refactor to an arrow function with implicit return
//function calculateTotal (price,tax){
    //return price*(price*tax);
//}
//arrays:
//let arr=[]
  //object:
//   let obj={
//     id:1,
//     name:"Ram",
//     address:{
//         city:"xys"
//     },
//     isActive:true
//   }
//   console.log(obj.name)
//   console.log(obj.address)
//   //console.log.obj.isActive
//   let{name,address}=obj
// const userProfile={
//     id:402,
//     username:"react_ninja",
//     email:"ninja@example.com",
//     address:{
//         city:"San Fransisco",
//         zip:"94105"
//     }
// };
// let{username,email,address}=userProfile
// console.log(username,email,address.city)
//spread operator : ...
// let arr1=[1,2,3]
// let arr2=[...arr1,4,5,6]
// let arr3=[...arr1,...arr2,]
// let obj={
//     id:1,
//     name:"Ron",
//     age:30
// }
// console.log(arr3,obj);

/* Add item immunity */
// const newArray=[...originalArray,5];
// console.log("New Array:",newArray);
/*update objject immutably*/
// const userState={
//     name:"Alice",
//     role:"admin",

// };
// const updatedUser={
//     ...userState,
//     role:"user"
// };
// console.log("Original state:",userState);
// console.log("Updated state",updatedUser); 

//2.A react-style scenario (transforming strings to "UI")
const names=["Alice","John","Charles"];
const userCards=names.map((name)=>{
    return `<card name="${name}"/>`;
});
console.log(userCards);


