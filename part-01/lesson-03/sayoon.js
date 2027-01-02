const study = ["gwangyu", "jeongwon", "sayoon"];
let myNumber = 1;
console.log(myNumber);
for (const name of study) {
  console.log(myNumber + "번 : " + name);
  myNumber += 1;
}
// 1번 : gwangyu
// 2번 : jeongwon
// 3번 : sayoon
console.log(myNumber); // 4

for (const i in study) {
  console.log(Number(i) + 1 + "번 : " + study[i]);
}
// 0
// 1
// 2

for (let i = 0; i <= 3; i++) {
  console.log("loop");
  console.log(i);
}

{
  let remaining = 3;
  while (remaining > 0) {
    console.log("while");
    console.log(remaining);
    remaining -= 1;
  }
}

{
  let remaining = 3;
  do {
    console.log("do-while");
    console.log(remaining);
    remaining -= 1;
  } while (remaining > 0);
}

const isChicken = true;
const Chicken = 10;
if (Chicken == 3) {
  console.log("if문 실행");
} else if (Chicken == 4) {
  console.log("else if문 실행");
} else {
  //모든 조건에 부합하지 않을때
  console.log("else문 실행");
}

const score = 90;
// 95 이상은 A+
// 90 이상은 A
// 85 이상은 B+

if (score >= 95) {
  console.log("A+");
} else if (score >= 90) {
  console.log("A");
} else if (score >= 85) {
  console.log("B+");
}

// 반복문과 if문을 중첩해서 사용

const A = ["*", "-", "-", "-", "-"];
console.log(A.join(" "));

for (let i = 0; i < A.length - 1; i++) {
  // console.log(A.join(" "));

  if (A[i] == "*") {
    A[i] = "-";
    A[i + 1] = "*";
    console.log(A.join(" "));
  }
}

const B = ["#", ".", "#", ".", "#"];
const C = [".", "#", ".", "#", "."];
//console.log(B.join(" "));
//console.log(C.join(" "));

for (let i = 0; i < 2; i++) {
  if (B[4] == "#") {
    console.log(B.join(" "));
<<<<<<< Updated upstream
    console.log(C.join(" "));
  }
}
console.log(B.join(" "));
=======

for (let row = 0; row < 5; row++) {
    let text = " ";
    for (let col = 0; col < 5; col++) {
        if ((col + row) % 2 == 0) {
    
            text += "# ";
        } else {
            text += ". ";
        }
    }
    console.log(text);
}

const command = "pause";
switch (command) {
    case "play":
        console.log("play");
        break;
    case "pause":
        console.log("pause");
        //break;
    case "stop":
        console.log("stop");
        break;
    default:
        console.log("default");
}

function addTen(number) {
    console.log("Function: addTen");
    console.log(number + 10);
    return number + 10;
}
let ten = 10;
addTen(ten);

let twenty = addTen(ten);
console.log(twenty); // undefined


function printChecker ({rowSize, colSize}) {
    console.log("Function: printChecker");
    for (let row = 0; row < rowSize; row++) {
        let text = " ";
        for (let col = 0; col < colSize; col++) {
            if ((col + row) % 2 == 0) {
                text += "# ";
            } else {
                text += ". ";
            }
        }
        console.log(text);
    }
}
printChecker(5, 5);

printChecker({ rowSize: 5, colSize: 3 });


>>>>>>> Stashed changes
