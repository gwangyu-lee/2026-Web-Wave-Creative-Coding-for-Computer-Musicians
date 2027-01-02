






const multiplyTen = (number) => number*10;
console.log(multiplyTen(10));


class Track {
    constructor(name = "Untitled", gain = 1.0, isMuted = false) {
        this.name = name;
        this.gain = gain;
        this.isMuted = isMuted;
    }

    rename(name) {
        console.log("Track: Rename")
        this.name = name;
    }
}

class MultiChannelTrack extends Track {
    constructor(name, gain, isMuted, channels) {
        super(name, gain, isMuted)
        this.channels = channels;
    }
}

let bass1 = new Track("bassDrum1", 0.5, false);
console.log(bass1.name);
console.log(bass1.gain);
console.log(bass1.isMuted);

let piano1 = new MultiChannelTrack("piano1", 0.8, false, 4);
console.log(piano1.gain);
console.log(piano1.channels);
console.log(piano1.name);
piano1.rename("piano-yamaha");
console.log(piano1.name);

let guitar1 = new Track("guitar1");
console.log(guitar1.gain);

// MARTE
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
        super(name, cohort)
        this.lecture = lecture
    }
}

let gwangyuLee = new MARTE("gwangyu lee", 18);
let junKim = new MARTEFaculty("Jun Kim", 0, "Computer Music");
console.log(junKim.lecture);

console.log(gwangyuLee.isGraduated);
gwangyuLee.graduate();
console.log(gwangyuLee.isGraduated);