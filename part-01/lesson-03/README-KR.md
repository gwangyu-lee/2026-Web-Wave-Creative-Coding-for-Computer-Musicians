# Lesson 3 · 값의 부재, 제어 흐름, 함수

Lesson 2에서는 배열과 객체에 값을 담았습니다. 이번에는 값이 비어 있을 때 처리하는 방법, 여러 값을 순회하는 방법, 조건에 따라 실행을 바꾸는 방법을 배웁니다. 마지막에는 반복해서 쓰는 코드를 함수로 묶습니다.

## 1. 값이 없을 때 처리하기 (`?.`, `??`)

JavaScript에서는 값이 없을 때 `null`이나 `undefined`를 자주 다룹니다. Lesson 2에서 본 `Map.get()`은 키가 없으면 `undefined`를 돌려줍니다. 프로퍼티를 읽으려는 대상이 비어 있을 가능성이 있다면 **옵셔널 체이닝** `?.`을 사용할 수 있습니다.

```js
{
  const tracks = new Map([[1, { name: "Intro" }]]);

  console.log(tracks.get(1)?.name); // "Intro"
  console.log(tracks.get(2)?.name); // undefined
  console.log(tracks.get(2)?.name ?? "제목 없음"); // "제목 없음"
}
```

`tracks.get(2)`는 `undefined`입니다. 뒤의 `?.name`은 값을 읽기 직전에 대상이 `null` 또는 `undefined`인지 확인하고, 그 경우 `undefined`를 돌려줍니다. `??`는 왼쪽 값이 `null` 또는 `undefined`일 때 오른쪽 값을 선택합니다.

### `??`와 `||`는 언제 다른가?

`0`과 빈 문자열은 거짓으로 해석되지만 값 자체는 존재합니다. `??`는 이 값들을 그대로 사용하고, `||`는 왼쪽 값이 거짓으로 해석되면 오른쪽을 선택합니다.

```js
console.log(0 ?? 10);     // 0
console.log(0 || 10);     // 10
console.log("" ?? "기본값"); // ""
console.log(null ?? 10);  // 10
```

## 2. 배열 순회하기 (`for...of`, `for`)

배열의 원소를 처음부터 하나씩 읽을 때는 `for...of`를 사용합니다. 반복할 때마다 `const name`에 다음 원소가 들어갑니다. 위치가 함께 필요하면 배열의 `entries()`를 사용하고, Lesson 2의 구조 분해로 인덱스와 원소를 각각 받습니다.

```js
{
  const tracks = ["Intro", "Verse", "Outro"];

  for (const name of tracks) {
    console.log(name);
  }

  for (const [index, name] of tracks.entries()) {
    console.log(`${index + 1}. ${name}`); // "1. Intro", "2. Verse", "3. Outro"
  }
}
```

`for...in`은 프로퍼티 이름을 순회할 때 쓰고, `for...of`는 배열의 원소를 순회할 때 씁니다.

반복 횟수나 인덱스 변화가 중요하면 `for (초기화; 조건; 갱신)` 형태를 씁니다. 아래 예제는 `index`를 `0`으로 만들고, 매번 조건을 검사한 뒤 본문을 실행합니다. 본문이 끝날 때마다 `index += 1`로 인덱스를 한 칸 올립니다.

```js
{
  const tracks = ["Intro", "Verse", "Outro"];

  for (let index = 0; index < tracks.length; index += 1) {
    console.log(tracks[index]); // "Intro", "Verse", "Outro"
  }
}
```

반복 횟수가 정해져 있다면 조건에 숫자를 직접 쓸 수 있습니다. 아래 반복문은 `i`가 `0`, `1`, `2`, `3`일 때 실행됩니다. 본문을 실행할 때마다 `i++`로 `1`을 더하고, `i`가 `4`가 되면 조건이 거짓이어서 멈춥니다.

```js
for (let i = 0; i < 4; i++) {
  console.log(i); // 0, 1, 2, 3
}
```

## 3. 조건이 유지되는 동안 반복하기 (`while`, `do...while`)

`while`은 조건을 먼저 검사합니다. 처음부터 조건이 거짓이면 본문은 한 번도 실행되지 않습니다. 반복이 끝나려면 본문에서 조건에 쓰인 값을 바꾸는 등 종료 조건에 도달해야 합니다.

```js
{
  let remaining = 3;
  while (remaining > 0) {
    console.log(remaining); // 3, 2, 1
    remaining -= 1;
  }
  console.log(remaining); // 0
}
```

`do...while`은 본문을 먼저 실행하고 조건을 검사합니다. 아래에서는 시작 값이 이미 `0`이지만 본문이 한 번 실행됩니다.

```js
{
  let remaining = 0;
  do {
    console.log(remaining); // 0, 한 번 출력
    remaining -= 1;
  } while (remaining > 0);
}
```

## 4. 조건에 따라 실행하기 (`if`, `else if`, `else`)

`if`는 괄호 안의 조건이 참으로 해석될 때 본문을 실행합니다. `else if`를 이어 쓰면 위에서부터 조건을 확인하고, 처음으로 맞은 분기 하나를 실행합니다. 끝까지 맞는 조건이 없으면 `else`를 실행합니다.

```js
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
```

각 조건을 독립적으로 검사하려면 `if`를 따로 씁니다. 예를 들어 `trackCount > 0`과 `trackCount > 1`을 별개의 `if`로 검사하면 `trackCount`가 `2`일 때 두 본문이 모두 실행됩니다.

### 중첩 반복문과 조건문

#### 대각선 그리기

```text
* - - - -
- * - - -
- - * - -
- - - * -
- - - - *
```

#### 체커보드로 바꾸기

```text
# . # . #
. # . # .
# . # . #
. # . # .
# . # . #
```

## 5. 값에 따라 분기하기 (`switch`)

`switch`는 괄호 안의 값을 각 `case`와 엄격하게 비교합니다. 같은 동작을 공유할 두 값은 `case`를 연달아 적을 수 있습니다. 일치하는 값이 없으면 `default`부터 실행합니다.

```js
{
  const command = "pause";

  switch (command) {
    case "play":
      console.log("재생");
      break;
    case "pause":
    case "stop":
      console.log("재생 멈춤"); // "pause"와 "stop"이 이 본문을 공유
      break;
    default:
      console.log("알 수 없는 명령");
  }
}
```

`break`는 `switch`를 빠져나옵니다. 일치한 `case`의 본문 뒤에 `break`를 생략하면 다음 `case`의 본문까지 이어서 실행할 수 있습니다. 이 동작을 **폴스루(fall-through)**라고 합니다.

## 6. 함수 선언과 호출 (`function`, `return`)

함수는 코드에 이름을 붙여 여러 번 실행할 수 있게 합니다. `return`은 함수를 끝내고 값을 호출한 곳으로 돌려줍니다. 함수가 반환값을 지정하지 않고 끝나면 결과는 `undefined`입니다.

| 용어 | 위치 | 역할 | 아래 예제 |
| --- | --- | --- | --- |
| 매개변수 (parameter) | 함수 선언의 괄호 안 | 함수 안에서 입력값을 사용할 이름 | `index`, `title` |
| 인수 (argument) | 함수 호출의 괄호 안 | 호출할 때 함수에 넘기는 값 | `0`, `"Intro"` |

```js
{
  function formatTrack(index, title) { // index와 title은 매개변수입니다.
    return `${index + 1}. ${title}`;
  }

  const label = formatTrack(0, "Intro"); // 0과 "Intro"는 인수입니다.
  console.log(label); // "1. Intro"
}
```

`formatTrack(0, "Intro")`를 호출하면 `index`가 `0`, `title`이 `"Intro"`가 됩니다. 함수는 문자열을 **돌려주고**, 함수 밖의 `console.log(label)`이 그 값을 **출력합니다**.

### 기본 매개변수와 나머지 매개변수

`title = "제목 없음"`처럼 쓰면 해당 인수를 생략하거나 `undefined`를 전달했을 때 기본값을 씁니다. `...titles`는 그 위치부터 남은 인수를 배열 하나로 받습니다. 나머지 매개변수는 목록의 마지막에 둡니다.

```js
{
  function makeLabel(title = "제목 없음") {
    return `트랙: ${title}`;
  }

  function countTracks(...titles) {
    return titles.length;
  }

  console.log(makeLabel());                   // "트랙: 제목 없음"
  console.log(makeLabel("Outro"));            // "트랙: Outro"
  console.log(countTracks("Intro", "Verse")); // 2
}
```

### 객체를 인수로 전달하기 (object parameter)

`formatTrack(0, "Intro")`처럼 위치로 값을 전달하면 매개변수의 순서를 기억해야 합니다. 호출하는 곳에서 각 값의 역할을 드러내고 싶으면 **객체 하나를 인수로 전달**하고, 함수의 매개변수에서 필요한 프로퍼티를 구조 분해합니다.

```js
{
  function formatTrack({ title, index = 0 }) {
    return `${index + 1}. ${title}`;
  }

  console.log(formatTrack({ title: "Intro", index: 0 })); // "1. Intro"
  console.log(formatTrack({ index: 1, title: "Verse" })); // "2. Verse"
  console.log(formatTrack({ title: "Outro" }));          // "1. Outro"
}
```

`{ title, index = 0 }`은 객체의 `title`과 `index`를 **프로퍼티 이름**으로 꺼냅니다. 그래서 호출할 때 두 키의 순서를 바꿔도 같은 이름에 값이 들어갑니다. 마지막 호출처럼 `index`가 없으면 기본값 `0`을 사용합니다.
