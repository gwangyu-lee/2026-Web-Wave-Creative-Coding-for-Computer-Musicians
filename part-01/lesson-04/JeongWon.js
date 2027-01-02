const study = ["gwangyu", "jeongwon", "sayoon"];
let myNumber = 1;
console.log(myNumber); //1
for (const name of study) {
    console.log(name);
    myNumber += 1;
}
//1번 2번 3번
console.log(myNumber); //4

for (const i in study) {
    console.log( (Number(i) + 1) + "번 : " + study[i]);
}// of는 통째로 In ggkskTlr

for (let i = 0; i < 3; i++) {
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
    let remaining = 0;
    do {
        console.log("do-while");
        console.log(remaining);
        remaining -= 1;
    } while (remaining > 0);
}

const isChicken = false;

const chicken = 4;

if (chicken == 3) {
    console.log("if문 실행");
} else if (chicken == 4) {
    console.log("else if문 실행")
} else {
    console.log("else문 실행");
}    //참일때만 if문 실행

const score = 90;
// 95이상 에이플 90 에이 85이상 비플러스도 가능하다

{
  let remaining = 4;
  while (remaining > 0) {
    console.log(remaining); // 3, 2, 1
    remaining -= 1;
  }
  console.log(remaining); // 0
}



 {
  const trackCount = 2;

  if (trackCount === 0) {
    console.log("트랙 없음");
  } else if (trackCount === 1) {
    console.log("트랙 1개");
  } else {
    console.log(`트랙 ${trackCount}개`); // "트랙 2개"
  }
}

{
  const tracks = ["Intro", "Verse", "Outro"];

  for (const name of tracks) {
    console.log(name);
  }

  for (const [index, name] of tracks.entries()) {
    console.log(`${index + 1}. ${name}`); // "1. Intro", "2. Verse", "3. Outro"
  }
}

{
  const tracks = new Map([[1, { name: "Intro" }]]);

  console.log(tracks.get(1)?.name); // "Intro"
  console.log(tracks.get(2)?.name); // undefined
  console.log(tracks.get(2)?.name ?? "제목 없음"); // "제목 없음"
}



{
  const textcount = 0;

  if (textcount === 0) {
    console.log("#");
  } else if (textcount === 1) {
    console.log(".");
  } else {
    console.log(`*`); 
  }

}


 // 스위프트플레이그라운드

 {
    console.log('# . # . #')
    console.log('. # . # .')
    console.log('# . # . #')
    console.log('. # . # .')
    console.log('# . # . #')   
 }

 {
  const tracksnumber = ["5"];

  for (const name of tracksnumber) {
    console.log(name);
  }
 }


 {
  const trackNames = new Map();
  trackNames.set(1, "# . # . #");
  trackNames.set(2, ". # . # .");

  console.log(trackNames.get(1));   
  console.log(trackNames.get(2)); 
  console.log(trackNames.get(1));   
  console.log(trackNames.get(2));  
  console.log(trackNames.get(1));    
 } 

console.log(8 % 2 === 0); // true
console.log(9 % 2 === 0); // false


{
  const emptyCount = 0;
  const trackCount = 2;

  const emptyLabel = emptyCount === 0 ? "트랙 없음" : "트랙 있음";
  const trackLabel = trackCount === 0 ? "트랙 없음" : "트랙 있음";

  console.log(emptyLabel); // "트랙 없음"
  console.log(trackLabel); // "트랙 있음"
}

{
  const score = 2 + 3;
  console.log(score);
  console.log(score > 3);
}

{
  const tracks = ["# . # . #", ". # . # ."];

  console.log(tracks[0]);                 // "Intro"
  console.log(tracks[1]);                 // "Verse"
  console.log(tracks[0]);                 // "Intro"
  console.log(tracks[1]); 
  console.log(tracks[0]);                 // "Intro"
}

{
  const tracks = ["# . # . #", ". # . # ."];

  for (let row = 0; row < 5; row += 1) {
    const isEven = row % 2 === 0;   // true 또는 false

    if (isEven) {
      console.log(tracks[0]);       // 짝수 줄
    } else {
      console.log(tracks[1]);       // 홀수 줄
    }
  }
}

for (let row = 0; row < 5; row ++) {
    let text = "";
    for (let col = 0; col < 5; col ++) {
        if ((col+row)%2 == 0) {
            text += "# ";
        } else {
            text += ". ";
        }
    }
    console.log(text);
  }

  let row = 3;
  console.log(row%2 == 0);

const command = "pause";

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

let ten  = 10; 
addTen(ten);

let twenty = addTen(ten);
console.log(twenty);

//function 중요
function printCheckor(rowSize, colSize) {
for (let row = 0; row < rowSize; row ++) {
    let text = "";
    for (let col = 0; col < colSize; col ++) {
        if ((col+row)%2 == 0) {
            text += "# ";
        } else {
            text += ". ";
        }
    }
    console.log(text);
  }

}

printCheckor(3, 3);
printCheckor(5, 5);
printCheckor(8, 8);

const multiplyTen = (number) => number*10;
console.log(multiplyTen(10));

//클라스는 대문자로 시작
class Track {
  constructor(name = "Untitled", gain = 1.0, isMuted = false) {
    this.name = name;
    this.gain = gain;
    this.isMuted = isMuted;  
  }

  rename(name) {
    console.log("Track: Rename");
    this.name = name;
  }
}

class MultiChannelTrack extends Track {
    constructor(name, gain, isMuted, channels) {
        super(name, gain, isMuted);
        this.channels = channels;
    }
}

let bass1 = new Track("BassDrum1", 0.5, false);
console.log(bass1.name);
console.log(bass1.gain);
console.log(bass1.isMuted);

let piano1 = new MultiChannelTrack("Piano1", 0.4, false, 4);
console.log(piano1.gain);
console.log(piano1.channels);
console.log(piano1.name);
piano1.rename("piano-yamaha");
console.log(piano1.name);

let guitar1 = new Track("guitar1");
console.log(guitar1.gain);

//MARTE
class MARTE {
  constructor(name = "Gildong Hong", cohort = 0, isGraduated = false) {
    this.name = name;
    this.cohort = cohort;
    this.isGraduated = isGraduated;
  }

  graduate() {
    this.isGraduated = true;
    console.log("졸업");
    return true;
  }
}

class MARTEFaculty extends MARTE {
  constructor(name, cohort, lecture = "Sound001") {
    super(name, cohort);
    this.lecture = lecture;
  }
}

let gwangyuLee = new MARTE("gwangyu", 18);
let junKim = new MARTEFaculty("jun kim", 0, "Computer Music");
console.log(junKim.lecture);

console.log(gwangyuLee.isGraduated);
gwangyuLee.graduate();
console.log(gwangyuLee.isGraduated);
