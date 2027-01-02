






const B = ["*", ".", ".", ".", "."];
console.log(B.join(" "));

for (let i = 0; i < B.length - 1; i++) {
  // console.log("loop" + i);
  if (B[i] == "*") {
    B[i + 1] = "*";
    console.log(B.join(" "));
  }
}







{
  const tracks = ["# # # # #", "#  .  .  .  #"];

  for (let row = 0; row < 3; row += 1) {
    const isEven = row % 2 === 0;

    if (isEven) {
      console.log(tracks[0]);       
    } else {
      console.log(tracks[1]);
      console.log(tracks[1]);
      console.log(tracks[1]);       
    }
  }
}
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


const study = ["gwangyu", "jeongwon", "sayoon"];

let myNumber = 1;

for (let i = 0; i <= 4; i += 1) {
  console.log(i);
}


{
  const tracks = ["# .  .  #  .", ".  .  #  .  .", ".  #  .  .  #"];

  for (let row = 0; row < 4; row += 1) {
    const i = (row + 3) % 3;

    if (i == 0) {
      console.log(tracks[0]);       
    } else if (i == 1) {
      console.log(tracks[1]);
    } else (i == 2); {
      console.log(tracks[2]);
    }
  }
}