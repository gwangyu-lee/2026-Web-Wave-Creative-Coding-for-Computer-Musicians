console.log(12 + "3"); // 123
console.log(12 + Number("3") ); // 15
console.log( String(12) + "3"); // 123

// 배열, 순서가 있는 값의 집합
const study = ["gwangyu", "jeongwon", "sayoon"];
console.log(study[1]);
console.log(study.length);

study[0] = "jun";
console.log(study[0]); // jun
console.log(study[3]); // undefined

study.push("gwan");
// jun jeongwon sayoon gwan
console.log(study[3]); // gwan
console.log(study.pop()); // gwan

// .pop을 사용하지 않고, 배열 마지막 원소 출력하기. 배열이 계속 바뀜.
console.log(study[2]);
console.log(study.length);
console.log(study[study.length - 1]);

// jun jeongwon sayoon
study.push("gwan");
study.push("gwan");
study.push("gwan");
// jun jeongwon sayoon gwan gwan gwan
console.log(study.length);
console.log(study[study.length - 1]);
study.join(", ")
console.log(study.length);
console.log(study.join(" 00 "));

// function myOperation(myNumber) {
//     console.log("myOperation 함수 실행!");
//     console.log(myNumber * 10);
//     return 999;
// }
// myOperation(10);
// console.log(myOperation(10));

const track = { name: "Intro", isActive: true};
const field = "name";

console.log(track.name);
console.log(track[field]);
console.log(track.field); //undefined

