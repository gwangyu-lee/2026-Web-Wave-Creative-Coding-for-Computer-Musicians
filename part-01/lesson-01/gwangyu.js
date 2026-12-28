console . log ( "내 이름은 이관규" ) ;

// 이건 토큰공부
const gwangyu = 12 + 3; 
console . log ( gwangyu ) ;

console.log(typeof 1);
console.log(typeof 0.1);

const helloMyNameIsGwangyuLee = "Gwangyu Lee";
// lower camel case: variable
// hello my name is gwangyu lee
// upper camel case: class
// HelloMyNameIsGwangyuLee
const isChicken = true;

console.log(0.1 + 0.2);

const myConst = 10;
let myLet = 20;
var myVar = 30;

console.log(myConst);
// myConst = 20; error
console.log(myConst);

console.log(myLet);
myLet = 200;
console.log(myLet);

let myName = "lee";
console.log(myName);

{
    let myName = "gwangyu";
    console.log(myName);
}

console.log(myName);
{
    var yourName = "lee";
    console.log(yourName);

    yourName = "park";
    console.log(yourName);
}

function myOperation(myNumber) {
    console.log("myOperation 함수 실행!");
    console.log(myNumber * 10);
    return 999;
}
myOperation(10);
console.log(1 == "1");

let myNumber = 10;
console.log(myNumber%8);

myNumber += 10;
// myNumber = myNumber + 10;
console.log("amp: " + myNumber + "10 이건 문자열!");
// 문자열 보간
// 여기까지 myNumber는 20
console.log(myNumber++); // 20
console.log(myNumber); // 21
console.log(myNumber); // 21
console.log(++myNumber); // 22
console.log(myNumber + 20); // 42
console.log(20 + myNumber); // 42

console.log("2" > "5");