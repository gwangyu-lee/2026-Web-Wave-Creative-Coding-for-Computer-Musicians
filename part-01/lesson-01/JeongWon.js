console.log("내 이름은 허정원입니다")

// 주석
// 리터럴 숫자 number는 소수 정수 다 똑같음

console.log(typeof 1);
console.log(typeof 1.5);

const myName = "JeongWon Heo";
// lower camel case (변수) helloMyName
// upper camel case (클라스) HelloMyName
const isChicken = true;

console.log(0.3 + 0.7);

const myConst = 10;
let myLet = 20;
var myVar = 30;

console.log(myConst);
// myConst = 20; // error
// const myConst = 10

console.log(myLet);
myLet = 200;
console.log(myLet);

{
   let myName = "JeongWon Heo"
   console.log(myName);
}

function myOperation(myNumber) {
    console.log("myOperation 함수 실행!");
    console.log(myNumber * 10);
}
myOperation(10);

console.log(1 === "1");

let myNumber = 10;
console.log(myNumber%9);

myNumber += 10;
console.log("amp: " + myNumber + "10 이건 문자열");
// 문자열 보간

console.log(myNumber ++); //20
console.log(myNumber); //21
console.log(myNumber); 
console.log(++myNumber); // 22


console.log(1 , 2 , 3 );