//function printCheckor(rowSize, colSize) {
  //console.log("Function: printCheckor");
  //for (let row = 0; row < rowSize; row++) {
    //let text = "";
    //for (let col = 0; col < colSize; col++) {
      //if ((col + row) % 2 == 0) {
        //text += "# ";
      //} else {
        //text += ". ";
      //}
   // }
    //console.log(text);
  //}
//}

const D = ["* ", ". ", ". ", ". ", "* "];
const E = [". ", "* ", ". ", "* ", ". "];
const F = [". ", ". ", "* ", ". ", ". "];

//2번반복
for (let i = 0; i < 2; i++) {
    if (i%2 == 0) {
    console.log(D.join(""));
    console.log(E.join(""));
    console.log(F.join(""));
  }
  else {
    console.log(E.join(""));
    console.log(D.join(""));
  }
}


const G = [". ", ". ", ". ", ". ", ". "];


for (let i = 0; i < 5; i++) {
    if (G[i] == ". ") {
      G[i] = "* ";
        console.log(G.join(" "));
    }

}

{
  const H = ["# ", "# ", "# ", "# ", "# "];
  const I = ["# ", ". ", ". ", ". ", "# "];
  
  for (let row = 0; row < 3; row++) {
    const isEven = row % 2 == 0;

    if (isEven) {
      console.log(H.join(" "));   
    } else {
     console.log(I.join(" "));     
     console.log(I.join(" "));  
     console.log(I.join(" "));  
    }
  }
}

// # . . # .
// row 1, 

for (let row = 0; row < 5; row++) {
  let text = "";
  for (let col = 0; col < 5; col++) {
    if ((row + col) % 3 === 0) {
      text += "# ";
    }
    else {
      text += ". ";
    }
  }
  console.log(text);

}

