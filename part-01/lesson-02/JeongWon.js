console.log(12 + "3");
console.log(12 + Number("3") );
console.log( String(12) + "3" );

// 모든 대괄호 배열, 순서가 있는 값의 집합
const study = ["gwangyu", "jeongwon", "sayoon"];
console.log(study[2]);
console.log(study.length);

study[0] = "jun"
console.log(study[0]);
console.log(study[3]); //undefined

study.push("gwan");
console.log(study[3]);
console.log(study.pop()); //끝에 있는 사람

// .pop 사용하지 않고, 배열 마지막 원소 출력하기
console.log(study[2]);
console.log(study.length);
console.log(study[study.length - 1]);
study.join(",")

const track = { name: "Intro" , isActive: true};
const field = "name";

console.log(track.name); //변수로 접근 할때는 대괄호 네임은 했으니 대괄호가 필요없다
console.log(track[field]);
//중요한거 배열이다

