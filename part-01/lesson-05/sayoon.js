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

