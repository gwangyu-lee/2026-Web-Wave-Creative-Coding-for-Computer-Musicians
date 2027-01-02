





const A = ["*", ".", ".", ".", "."];
console.log(A.join(" "));

for (let i = 0; i < A.length - 1; i++) {
  // console.log("loop" + i);
  if (A[i] == "*") {
    A[i] = "*";
    A[i + 1] = "*";
    console.log(A.join(" "));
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