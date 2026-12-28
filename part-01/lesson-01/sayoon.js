console.log("내 이름은 오사윤")

// 이건 토큰 공부
const total = 12 + 3;
console.log(total);

console.log(typeof 1);
console.log(typeof 0.1);

const myName = "Sayoon";
// lower camel case: variable name
// upper camel case: class name
const isChiken = true;
// is로 시작하면 불리언

console.log(0.3+0.7);

const myConst = 10;
let myLet = 20;
var myVar = 30;

console.log(myConst);
// myConst = 20; -> const는 재할당 불가
console.log(myLet);
myLet = 200;
console.log(myLet);

{let myName = "sayoon"; 
    console.log(myName);}


function myOperation(myNumber){
    console.log("myOperation 함수 실행!");
    console.log(myNumber * 10);
}
myOperation(10);

console.log(1 == 1); //값만 비교
console.log(1 === "1"); //type까지 비교

let myNumber = 10;
console.log(myNumber%9); // 나머지 연산자

myNumber += 10; //myNumber = myNumber + 10;
console.log(myNumber + "10 이건 문자열!");
// 문자열 보간

// 여기까지 myNumber는 20
console.log(myNumber++); // 20 출력 후 myNumber는 21
console.log(myNumber); // 21
console.log(myNumber); // 21
console.log(myNumber++); // 22
console.log(myNumber + 20); // 22 + 20 = 42

// myNumber 자체의 값이 변함

console.log( "2" > "5"); // 문자열 비교

