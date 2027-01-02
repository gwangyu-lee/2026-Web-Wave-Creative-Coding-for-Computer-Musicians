const study = ["gwangyu", "jeongwon", "sayoon"];

let myNumber = 1;
console.log(myNumber); // 1

for (const name of study) {
  console.log(myNumber + "번: " + name);
  // myNumber++;
  myNumber += 1;
}
// 1번: gwangyu
// 2번: jeongwon
// 3번: sayoon
console.log(myNumber); // 4

for (const i in study) {
  console.log(Number(i) + 1 + "번: " + study[i]);
}
// 0
// 1
// 2

for (let i = 0; i <= 3; i += 2) {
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
  let remaining = -3;
  do {
    console.log("do-while");
    console.log(remaining);
    remaining -= 1;
  } while (remaining > 0);
}

const isChicken = false;

const chicken = 100;

if (chicken == 4) {
  console.log("if문 실행");
} else if (chicken == 3) {
  console.log("else if문 실행");
} else {
  console.log("else문 실행");
}

const score = 99;
// 95이상은 A+
// 90이상은 A
// 85이상은 B+
if (score >= 85) {
  console.log("B+");
} else if (score >= 90) {
  console.log("A");
} else if (score >= 95) {
  console.log("A+");
}

// 반복문과 if문을 중첩해서 사용
{
  let text = "";
  text += " *";
  console.log(text);
  text += " *";
  console.log(text);
  text += " *";
  console.log(text);
}

const A = ["*", "-", "-", "-", "-", "-", "-", "-", "-"];
console.log(A.join(" "));

for (let i = 0; i < A.length - 1; i++) {
  // console.log("loop" + i);
  if (A[i] == "*") {
    A[i] = "-";
    A[i + 1] = "*";
    console.log(A.join(" "));
  }
}

// if (A[0] == "*") {
//     A[0] = "-";
//     A[1] = "*";
//     console.log(A.join(" "));
// }
// if (A[1] == "*") {
//     A[1] = "-";
//     A[2] = "*";
//     console.log(A.join(" "));
// }
// if (A[2] == "*") {
//     A[2] = "-";
//     A[3] = "*";
//     console.log(A.join(" "));
// }
// if (A[3] == "*") {
//     A[3] = "-";
//     A[4] = "*";
//     console.log(A.join(" "));
// }

for (let j = 0; j < 10; j++) {
  let text = "";
  for (let i = 0; i < 10; i++) {
    if (i == j) {
      text += " 0";
    } else {
      text += " 1";
    }
  }
  console.log(text);
}

for (let row = 0; row < 5; row++) {
  let text = "";
  for (let col = 0; col < 5; col++) {
    if ((col + row) % 2 == 0) {
      text += " #";
    } else {
      text += " .";
    }
  }
  console.log(text);
}

let row = 3;
console.log(row % 2 == 0);

const command = "pauseTrack";

switch (command) {
  case "play":
    console.log("play");
    break;
  case "pause":
    console.log("pause");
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
console.log(twenty);

function printCheckor(rowSize, colSize) {
  console.log("Function: printCheckor");
  for (let row = 0; row < rowSize; row++) {
    let text = "";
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

// 3*3
printCheckor(3, 5);
// 5*5
printCheckor(5, 5);
// 8*8
printCheckor(8, 8);
