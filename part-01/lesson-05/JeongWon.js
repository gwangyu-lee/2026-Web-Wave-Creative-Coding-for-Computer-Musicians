















const B = ["*", ".", ".", ".", "."];
console.log(B.join(" "));
// * . . . .
// B.length = 5, 5번 반복
for (let i = 0; i < B.length - 1; i++) {
  if (B[i] == "*") {
    B[i + 1] = "*";
    console.log(B.join(" "));
  }
}

{
  const tracks = ["# # # # #", "#  .  .  .  #"];

  // 3번 반복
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

// 0: # ..
// 1: .. #
// 2: . #
{
  const tracks = ["# .  .  #  .", ".  .  #  .  .", ".  #  .  .  #"];

  for (let row = 0; row < 5; row += 1) {
    const i = row % 3;
    // console.log(i);
    if (i == 0) {
      console.log(tracks[0]);
    } else if (i == 1) {
      console.log(tracks[1]);
    } else if (i == 2) {
      console.log(tracks[2]);
    }
  }
}
