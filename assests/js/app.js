console.log("js loaded!!!!");
// variables
//    let
//    var
//    const
var x;   //can be undifined 
let y;   //can be undifined
const z=3;  // const value can't change after initializing and we must have to assign value for const

console.log(x);
console.log(y);
console.log(z);
 // we can access only var variable after the block scope but when we create var in the function we can't access it after the fuction.

 let a = 10; //number
 let b = "kamal";  //string
 let c = true; // boolean
 let d = null;  //object
 let e; //undifined
 let f ={"name":"sithiji","age":12} //object

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log(typeof d);
console.log(typeof e);
console.log(typeof f);

//Arithmetic operation(+.-.*,/)
console.log("5+5 ="+(5+5));
console.log("9-5 ="+(9-5));
console.log("12*2 ="+(12*2));
console.log("60/5 ="+(60/5));
console.log("14%5 ="+(14%5));

let p=10;
let q="10";
console.log(p == q); // true    only compare values(loose equality)
console.log(p === q); // false  compare value and data type( strict equality)

let marks=60;
if(marks>=75){
    console.log("Pass");
}else{
    console.log("Fail");
}

let day=4;
switch(day){
    case 1:console.log("Monday"); break;
    case 2:console.log("Tuesday"); break;
    default: console.log("Another day");
}

for(let i=0; i<10; i++){
    console.log(i);
}

//Fuctions------------------------------------------------------------

function greetDeclaration(){
    console.log("Declaration type");
}

greetDeclaration();

//2.-------------------------------------------------------------------------

let greetExpression=function (){
   console.log("Expression type");
}

greetExpression();

//3.----------------------------------------------------------------------------

let greetArrowFunction=()=>{
   console.log("ArrowFunction type");
}

greetArrowFunction();

let input=document.getElementById("txt_search");
input.addEventListener("keypress",e=>{
    if(e.key ==="Enter"){
        console.log(input.value);
        
    }

}
)

