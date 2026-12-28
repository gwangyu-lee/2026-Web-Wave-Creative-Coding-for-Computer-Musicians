console.log(12 + "3"); // 123
console.log(12 + Number("3")); // 문자열을 숫자로 변환
console.log(12 + String(3)); // 숫자를 문자열로 변환

// 순서가 있는 값의 집합
const study = ["Gwangyu", "Jeoungwon", "Sayoon"];
console.log(study[0]);
console.log(study.length); // 배열의 길이 = 3
console.log(study[3]); // undefined

study[0] = "Jun";
console.log(study[0]); // Jun
study.push("gwan"); // 배열의 마지막에 값 추가
console.log(study[3]); // gwan

console.log(study.pop()); // 배열의 마지막 값 뱉어내고 제거

// .pop을 사용하지 않고, 배열 마지막 원소 출력하기.
console.log(study[study.length - 1]); // 배열의 마지막 원소 출력

study.join(" 0 "); // 배열의 원소들을 문자열로 합치기
console.log(study.join(" 0 ")); // 배열의 원소들을 문자열로 합치기


const track = { name: "Intro", isActive: true};
const field = "name";

console.log(track.name); // Intro
console.log(track["name"]);
console.log(track[field]); // Intro
console.log(track.field); // undefined
// field라는 key가 track에 없기 때문에

