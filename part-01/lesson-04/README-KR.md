# Lesson 4 · 클로저, 클래스, 오류 처리

Lesson 3에서는 함수를 선언하고 호출했습니다. 이번에는 함수를 값으로 넘기고, 함수가 바깥 변수를 기억하는 방식을 살펴봅니다. 이어 객체의 데이터와 동작을 묶고, 반복을 중단하거나 오류를 처리하는 방법을 배웁니다.

## 1. 함수를 값으로 쓰기와 클로저 (closure)

JavaScript에서는 함수를 변수에 담거나, 다른 함수에 전달하거나, 함수의 결과로 돌려줄 수 있습니다. 아래에서 `function (name) { ... }`과 `(name) => ...`는 모두 함수 값을 만드는 표현식입니다. 화살표 함수의 본문이 표현식 하나이면 그 값을 바로 반환합니다.

```js
{
  const formatName = function (name) {
    return `트랙: ${name}`;
  };
  const normalizeName = (name) => name.trim();

  console.log(formatName("Intro"));           // "트랙: Intro"
  console.log(normalizeName("  Verse  "));    // "Verse"
  console.log(["Intro", "Verse"].map(formatName).join(", ")); // "트랙: Intro, 트랙: Verse"
}
```

`trim()`은 문자열 양끝의 공백을 제거한 문자열을 돌려줍니다. `map()`은 배열의 원소마다 전달받은 함수를 호출해 그 반환값들을 새 배열에 담습니다. 이렇게 다른 함수에 전달해 나중에 호출하게 하는 함수를 **콜백**이라고 합니다.

### 호출이 끝난 뒤에도 남는 변수

함수가 자신이 만들어진 위치의 변수에 계속 접근할 수 있는 것을 **클로저**라고 부릅니다. 아래에서 안쪽 함수는 `makeCounter()`의 지역 변수 `count`를 사용합니다. `makeCounter()`가 실행을 끝낸 뒤에도 반환된 함수로 `count`를 읽고 바꿀 수 있습니다.

```js
{
  function makeCounter() {
    let count = 0;

    return function () {
      count += 1;
      return count;
    };
  }

  const countIntro = makeCounter();
  const countVerse = makeCounter();

  console.log(countIntro()); // 1
  console.log(countIntro()); // 2
  console.log(countVerse()); // 1
}
```

`makeCounter()`를 호출할 때마다 지역 변수 `count`가 새로 만들어집니다. 그래서 두 함수는 각자의 카운트를 따로 유지합니다.

## 2. 클래스, 인스턴스, 상속 (`class`)

클래스는 같은 종류의 객체가 가질 데이터와 동작을 정의합니다. `new Track("Intro")`처럼 호출하면 새 **인스턴스**가 생기고, `constructor()`가 초기값을 설정합니다. 아래의 `track.rename(...)`처럼 객체를 통해 메서드를 호출하면 메서드 안의 `this`가 그 객체를 가리킵니다.

```js
{
  class Track {
    constructor(name) {
      this.name = name;
    }

    rename(name) {
      this.name = name;
    }

    describe() {
      return `트랙: ${this.name}`;
    }
  }

  class TaggedTrack extends Track {
    constructor(name, tag) {
      super(name);
      this.tag = tag;
    }
  }

  const track = new TaggedTrack("Intro", "demo");
  track.rename("Verse");
  console.log(track.describe()); // "트랙: Verse"
  console.log(track.tag);        // "demo"
}
```

`extends`는 기존 클래스를 상속합니다. 위 예제의 `TaggedTrack`은 `rename()`과 `describe()`를 물려받고 `tag`를 추가합니다. 자식 클래스의 생성자에서는 `super(name)`으로 부모 생성자를 호출한 다음 `this.tag`를 설정합니다.

### 생성자 매개변수의 기본값

일반 함수처럼 생성자에도 매개변수 기본값을 지정할 수 있습니다. `constructor(name = "Untitled", level = 50)`에서 인수를 생략하거나 `undefined`를 넘기면 해당 매개변수의 기본값이 사용됩니다. `0`이나 `null`을 넘기면 전달한 값이 그대로 저장됩니다.

```js
{
  class Track {
    constructor(name = "Untitled", level = 50) {
      this.name = name;
      this.level = level;
    }
  }

  const defaultTrack = new Track();
  const intro = new Track("Intro");
  const silentTrack = new Track("Intro", 0);
  const unnamedTrack = new Track(undefined, 25);
  const unsetTrack = new Track("Intro", null);

  console.log(defaultTrack.name, defaultTrack.level); // Untitled 50
  console.log(intro.name, intro.level);                // Intro 50
  console.log(silentTrack.level);                      // 0
  console.log(unnamedTrack.name, unnamedTrack.level);  // Untitled 25
  console.log(unsetTrack.level);                       // null
}
```

### 클래스 필드의 초기값

모든 인스턴스가 같은 값으로 시작하게 하려면 클래스 본문에 `level = 50`처럼 필드 초기값을 적을 수 있습니다. 새 인스턴스마다 해당 프로퍼티가 생깁니다. 아래에서 `intro.level`을 `75`로 바꿔도 `verse.level`은 처음 설정한 `50`입니다.

```js
{
  class Track {
    level = 50;
    isMuted = false;
  }

  const intro = new Track();
  const verse = new Track();

  intro.level = 75;

  console.log(intro.level); // 75
  console.log(verse.level); // 50
  console.log(verse.isMuted); // false
}
```

### 필드 초기화와 생성자 대입 순서

상속이 없는 클래스에서는 인스턴스 필드를 먼저 초기화한 뒤 생성자 본문을 실행합니다. 아래에서 `level = 50`으로 초기화되므로 생성자에 들어왔을 때 `this.level`은 이미 `50`입니다. 생성자가 같은 프로퍼티에 인수로 받은 값을 다시 대입하므로 `new Track(75)`로 만든 객체의 최종 `level`은 `75`입니다.

```js
{
  class Track {
    level = 50;

    constructor(level) {
      console.log(this.level); // 50
      this.level = level;
    }
  }

  const intro = new Track(75);
  console.log(intro.level); // 75
}
```

### 호출 방식에 따라 달라지는 `this`

일반 함수와 메서드의 `this`는 호출 방식으로 정해집니다. `intro.describe()`에서는 점 왼쪽의 `intro`가 `this`입니다. 메서드를 변수에 담아 `describe()`로 호출하면 함수만 전달되므로, 클래스 메서드 안의 `this`는 `undefined`가 됩니다. 클래스 메서드는 항상 엄격 모드로 실행되며, 이 상태에서 `this.name`을 읽으면 `TypeError`가 납니다.

```js
{
  class Track {
    constructor(name) {
      this.name = name;
    }

    describe() {
      return `트랙: ${this.name}`;
    }
  }

  const intro = new Track("Intro");
  const verse = new Track("Verse");
  const describe = intro.describe;

  console.log(intro.describe());       // "트랙: Intro"
  // console.log(describe());          // TypeError
  console.log(describe.call(verse));   // "트랙: Verse"

  const describeIntro = describe.bind(intro);
  console.log(describeIntro());        // "트랙: Intro"
}
```

`call(verse)`는 이번 호출의 `this`를 `verse`로 지정해 함수를 바로 실행합니다. `bind(intro)`는 이후 호출에서 `this`가 `intro`로 고정되는 새 함수를 돌려줍니다. 주석 처리한 줄을 활성화하면 변수에 담은 클래스 메서드를 단독으로 호출할 때 생기는 오류를 확인할 수 있습니다.

### 화살표 함수와 바깥의 `this`

화살표 함수는 자신이 만들어진 위치의 바깥 `this`를 사용합니다. 아래의 `intro.makeNameReader()`를 실행할 때 메서드 안의 `this`는 `intro`입니다. 메서드가 반환한 화살표 함수는 나중에 변수에서 호출해도 그 `this`로 이름을 읽습니다.

```js
{
  const intro = {
    name: "Intro",
    makeNameReader() {
      return () => this.name;
    }
  };
  const verse = { name: "Verse" };

  const readName = intro.makeNameReader();
  console.log(readName());           // "Intro"
  console.log(readName.call(verse)); // "Intro"
}
```

위의 화살표 함수에 `call(verse)`를 써도 함수 바깥에서 가져온 `this`가 유지됩니다. 객체 리터럴의 프로퍼티에 화살표 함수를 바로 넣는 경우에도, `this`는 그 객체 리터럴을 둘러싼 코드에서 가져옵니다.

## 3. 객체 모양과 공통 메서드

객체 리터럴을 쓰면 이름과 위치를 하나의 값으로 묶을 수 있습니다. 같은 구성을 여러 번 만들려면 객체를 반환하는 함수를 정의합니다. 아래의 `makeMarker()`를 호출할 때마다 새 객체가 생깁니다. 이렇게 객체를 만드는 함수를 **팩토리 함수**라고 합니다.

```js
{
  function makeMarker(name, position) {
    return { name: name, position: position };
  }

  const intro = makeMarker("Intro", 0);
  const verse = makeMarker("Verse", 8);
  verse.position = 12;

  console.log(intro.position); // 0
  console.log(verse.position); // 12
}
```

서로 다른 객체도 같은 이름의 메서드로 공통된 동작을 제공할 수 있습니다. 예를 들어 `describe()`를 호출하는 코드는 호출 가능한 `describe()` 메서드를 가진 여러 객체에 같은 방식으로 쓸 수 있습니다.

```js
{
  function printDescription(item) {
    console.log(item.describe());
  }

  const track = { describe: () => "트랙: Intro" };
  const marker = { describe: () => "마커: 시작" };

  printDescription(track);  // "트랙: Intro"
  printDescription(marker); // "마커: 시작"
}
```

공통 메서드의 존재는 호출 시 확인됩니다. `describe()`가 없는 객체를 넘기면 실행 시 `TypeError`가 발생합니다.

## 4. 정해진 상태 이름 묶기 (`Object.freeze()`)

정해진 상태 이름을 객체 하나에 모아 사용합니다. `Object.freeze()`로 객체를 동결하면 이 객체의 프로퍼티를 추가하거나 바꿀 수 없습니다. 아래에서는 `PlayState.Playing`처럼 이름으로 상태값을 가져옵니다.

```js
{
  const PlayState = Object.freeze({
    Idle: "idle",
    Playing: "playing",
    Paused: "paused"
  });

  let state = PlayState.Idle;
  state = PlayState.Playing;
  console.log(state === PlayState.Playing); // true
  console.log(state === PlayState.Paused);  // false
}
```

이 방식에서 `state`는 평범한 변수이므로 상태 목록 밖의 값이 대입되는 것까지 자동으로 검사하지는 않습니다. 상태 이름을 한곳에 모아 같은 값을 일관되게 사용하는 데 도움이 됩니다.

## 5. 반복을 건너뛰거나 끝내기 (`continue`, `break`)

`continue`는 현재 반복의 남은 코드를 건너뛰고 다음 반복으로 넘어갑니다. `break`는 가장 가까운 반복문이나 `switch`를 끝냅니다. `return`은 함수 전체를 끝내고 호출한 곳으로 돌아갑니다.

```js
{
  const names = ["Intro", "", "Verse", "STOP", "Outro"];

  for (const name of names) {
    if (name === "") {
      continue;
    }
    if (name === "STOP") {
      break;
    }
    console.log(name); // "Intro", "Verse"
  }
}
```

빈 이름을 만나면 출력만 건너뜁니다. `"STOP"`을 만나면 반복이 종료되어 뒤의 `"Outro"`까지 진행하지 않습니다.

## 6. 유효한 입력만 끝까지 처리하기 (early return)

함수 시작 부분의 `if`에서 입력을 검사합니다. 입력이 유효하지 않으면 해당 분기에서 처리하고 `return`으로 함수 호출을 끝냅니다. 이 방식을 **조기 반환**이라고 합니다.

```js
{
  function formatName(value) {
    if (typeof value !== "string") {
      return "제목 없음";
    }

    const name = value.trim();
    if (name === "") {
      return "제목 없음";
    }

    return `트랙: ${name}`;
  }

  console.log(formatName(undefined));  // "제목 없음"
  console.log(formatName("   "));      // "제목 없음"
  console.log(formatName("  Intro ")); // "트랙: Intro"
}
```

Type을 먼저 검사하므로 `undefined`에 `trim()`을 호출하는 상황을 피할 수 있습니다. 빈 입력에 어떤 값을 반환할지 정해 둔 함수의 예입니다.

## 7. 오류를 알리고 처리하기 (`throw`, `try...catch`)

잘못된 입력을 호출한 쪽에서 알아야 한다면 `throw`로 오류를 던질 수 있습니다. `try`에서 실행한 코드가 오류를 던지면 남은 `try` 코드를 건너뛰고 `catch`로 이동합니다. `catch (error)`의 `error`에서 오류 이름과 메시지를 확인할 수 있습니다.

```js
{
  function requireTrackName(value) {
    if (typeof value !== "string") {
      throw new TypeError("트랙 이름은 문자열이어야 합니다.");
    }
    return value;
  }

  console.log(requireTrackName("Intro")); // "Intro"

  try {
    console.log(requireTrackName(null));
    console.log("이 줄은 실행되지 않습니다.");
  } catch (error) {
    console.log(error.name);    // "TypeError"
    console.log(error.message); // "트랙 이름은 문자열이어야 합니다."
  }

  console.log("다음 작업"); // "다음 작업"
}
```

앞 절의 함수는 입력이 비었을 때 정해 둔 대체값을 반환했습니다. 이 절의 함수는 호출한 쪽이 잘못된 입력을 구분해 처리하도록 오류를 던집니다.
