// Pseudo Coding

// 00 10 20 30 40
// 01 11 21 31 41
// 02 12 22 32 42
// 03 13 23 33 43
// x는 0일때 || x는 4(size-1)일때 || y는 0일때 || y는 4(size-1)일때

let size = 5;

for (let y = 0; y < size; y++) {
  let text = "";
  for (let x = 0; x < size; x++) {
    if (x == y || x + y == size-1) {
      text += " *";
    } else {
      text += " .";
    }
  }
  console.log(text);
}

for (let y = 0; y < size; y++) {
  let text = "";
  for (let x = 0; x < size; x++) {
    if (x <= y) {
        text += " *";
    } else {
      text += " .";
    }
  }
  console.log(text);
}

for (let y = 0; y < size; y++) {
  let text = "";
  for (let x = 0; x < size; x++) {
    if (x == 0 || y == 0 || x == (size-1) || y == (size-1)) {
        text += " *";
    } else {
      text += " .";
    }
  }
  console.log(text);
}

for (let y = 0; y < size; y++) {
  let text = "";
  for (let x = 0; x < size; x++) {
    if ((x + y)%3 == 0) {
        text += " *";
    } else {
      text += " .";
    }
  }
  console.log(text);
}

// Pseudo Coding
// 숫자가 하나씩 커지도록: 반복: 몇번? row * col 만큼.
// x값이 증가하고 한계에 다다르면 x값은 다시 0부터. 
// max = 3
// index: 0 1 2 3 4 5 6 7 ...
// x:     0 1 2 0 1 2 0 1 ...
// y:     0 0 0 1 1 1 2 2 ...
// index/max
// 0/3 1/3 2/3 3/3 4/3 ...
// 0
// 0.333
// 0.666
// 1
// 1.333
// x%max
// y값이 커지고
// x == max-3
// y++
// y = (x+1)/3
// y = index + (x%max)
// 힌트: 나누기

class Grid {
    constructor(xSize, ySize) {
        this.xSize = xSize;
        this.ySize = ySize;
    }
    
    printCoordinates() {
        let count = this.xSize * this.ySize;
        let text = "";
        
        console.log(count);
        console.log("Function: printCoordinates");

        for (let i = 0; i < count; i++) {
            // console.log(i%this.xSize);
            // console.log(Math.trunc(i/this.xSize));
            text += "(" + i%this.xSize + ", " + Math.trunc(i/this.xSize) + ") ";
            
        }

        console.log(text);
    }
}

let myMesh = new Grid(3, 2);
myMesh.printCoordinates();