# Lesson 2 · 형 변환, 불리언, 컬렉션

Lesson 1에서는 리터럴을 읽고 값에 이름을 붙였습니다. 이번에는 값의 Type을 바꾸고, 순서·중복 여부·이름에 따라 여러 값을 담는 방법을 살펴봅니다.

## 1. 형 변환 (type conversion)

Lesson 1에서 `120`은 `number`, `"120"`은 `string`이었습니다. 따옴표 안에 숫자 모양의 글자가 있어도 문자열입니다. 덧셈 전에 문자열을 숫자로 바꾸려면 `Number()`를 사용합니다. 반대로 숫자를 문자열로 만들려면 `String()`을 사용합니다.

```js
console.log("12" + 3);         // "123"
console.log(Number("12") + 3); // 15
console.log(Number("3.5"));    // 3.5
console.log(typeof String(12)); // "string"
```

### 빈 문자열과 변환 실패

`Number()`는 문자열 전체를 숫자로 해석합니다. `"12px"`의 끝에는 숫자로 해석할 수 없는 문자가 있어 결과가 `NaN`입니다. 빈 문자열이나 공백만 있는 문자열은 `0`이 됩니다. 입력에서 빈 값과 실제 `0`을 구분하려면 변환 전에 문자열을 확인해야 합니다.

```js
console.log(Number("12px"));                // NaN
console.log(Number(""));                    // 0
console.log(Number("   "));                 // 0
console.log(typeof Number("12px"));         // "number"
console.log(Number.isNaN(Number("12px")));  // true
```

`NaN`은 숫자로 유효한 결과를 얻지 못했을 때 나타나는 특별한 `number` 값입니다. 그래서 Type은 `typeof`로, 값이 `NaN`인지는 `Number.isNaN()`으로 확인합니다.

### 올림, 내림, 버림, 반올림

| 함수 | 기준 | `3.2`의 결과 | `-3.2`의 결과 |
| --- | --- | --- | --- |
| `Math.ceil()` | 올림. 입력값보다 크거나 같은 정수 중 가장 작은 값 | `4` | `-3` |
| `Math.floor()` | 내림. 입력값보다 작거나 같은 정수 중 가장 큰 값 | `3` | `-4` |
| `Math.trunc()` | 소수 부분을 버림 | `3` | `-3` |
| `Math.round()` | 가장 가까운 정수로 반올림 | `3` | `-3` |

`ceil`은 **ceiling**의 줄임말입니다. 수직선에서 올림은 값이 커지는 방향이므로 `Math.ceil(-3.2)`는 `-3`이 됩니다. 네 함수 모두 이미 정수인 입력값은 그대로 돌려주며, 결과의 Type은 `number`입니다. `Math.round()`는 입력값이 두 정수의 정확한 중간에 있으면 더 큰 쪽을 선택합니다.

```js
console.log(Math.ceil(3.2));   // 4
console.log(Math.ceil(-3.2));  // -3
console.log(Math.ceil(3));     // 3
console.log(Math.floor(3.2));  // 3
console.log(Math.floor(-3.2)); // -4
console.log(Math.trunc(3.9));  // 3
console.log(Math.trunc(-3.9)); // -3
console.log(Math.round(3.9));  // 4
console.log(Math.round(-3.5)); // -3
```

### 문자열 보간 (string interpolation)

문자열 보간은 문자열 안에 변수나 표현식의 값을 끼워 넣는 방식입니다. JavaScript에서는 백틱(`` ` ``)으로 감싸는 **템플릿 리터럴(template literal)** 안에 `${표현식}`을 쓰면 평가된 값이 문자열의 일부가 됩니다. 작은따옴표나 큰따옴표를 쓰면 `${...}`가 글자 그대로 들어갑니다.

```js
{
  const trackName = "Intro";
  const trackCount = 2;

  console.log(`${trackName}: ${trackCount}개`);       // "Intro: 2개"
  console.log(`추가 후: ${trackCount + 1}개`);        // "추가 후: 3개"
  console.log("${trackName}: ${trackCount}개");      // "${trackName}: ${trackCount}개"
}
```

## 2. 불리언 (boolean)

불리언은 `true`와 `false` 두 값을 가집니다. 비교 표현식은 불리언을 돌려줍니다. `!`는 참과 거짓을 뒤집습니다. 양쪽 값이 불리언일 때 `&&`는 둘 다 참이면 참, `||`는 한쪽 이상이 참이면 참입니다.

```js
{
  const hasName = "Intro".length > 0;
  const hasTracks = 2 > 0;

  console.log(hasName);             // true
  console.log(!hasTracks);          // false
  console.log(hasName && hasTracks); // true
  console.log(false || hasTracks);  // true
}
```

### `"false"`를 불리언으로 바꾸면?

`Boolean()`은 어떤 값을 참이나 거짓으로 해석하는지 보여 줍니다. `0`, 빈 문자열, `NaN`, `null`, `undefined`는 거짓으로 해석되는 값의 예입니다. `"false"`와 `"0"`은 글자가 들어 있는 문자열이므로 둘 다 참으로 해석됩니다. 입력이 정확히 `"false"`인지 확인하려면 `===`로 글자를 비교합니다.

```js
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean("0"));      // true
console.log(Boolean("false"));  // true
console.log("false" === false); // false
```

## 3. 배열 (array)

배열은 값을 순서대로 담습니다. 대괄호로 만들고, 각 값을 **원소**라고 부릅니다. 원소의 위치를 뜻하는 **인덱스**는 `0`부터 시작합니다. 배열에 같은 값이 여러 번 들어갈 수도 있습니다.

```js
{
  const tracks = ["Intro", "Verse", "Intro"];

  console.log(tracks[0]);                 // "Intro"
  console.log(tracks[1]);                 // "Verse"
  console.log(tracks.length);             // 3
  console.log(tracks[tracks.length - 1]);  // "Intro"
  console.log(tracks[3]);                 // undefined
}
```

원소가 셋이면 인덱스는 `0`, `1`, `2`입니다. 위 예제에서 `length`는 `3`이므로 마지막 원소는 `tracks[2]`입니다.

### 배열 원소 바꾸기

`push()`는 끝에 원소를 추가하고, `pop()`은 끝 원소를 꺼내 돌려줍니다. 인덱스에 대입하면 그 위치의 값을 바꿀 수 있습니다. `const`로 선언한 이름은 계속 같은 배열을 가리키며, 배열 안의 원소는 바꿀 수 있습니다.

```js
{
  const tracks = ["Intro", "Verse"];
  tracks[1] = "Chorus";
  tracks.push("Outro");

  console.log(tracks.join(", ")); // "Intro, Chorus, Outro"
  console.log(tracks.pop());      // "Outro"
  console.log(tracks.length);     // 2
}
```

### 같은 배열을 참조하기와 새 배열 만들기

`const alias = tracks;`로 대입하면 두 이름이 같은 배열을 가리킵니다. 그래서 `alias`로 원소를 추가한 뒤 `tracks`를 읽어도 추가한 원소가 보입니다. `[...tracks]`는 원소를 펼쳐 **새 배열**을 만듭니다. 이 복사는 한 층만 이루어져서, 원소 자체가 객체나 배열이면 그 원소는 두 배열에서 함께 참조합니다.

```js
{
  const tracks = ["Intro"];
  const alias = tracks;
  alias.push("Verse");

  const copy = [...tracks];
  copy.push("Outro");

  console.log(tracks.join(", ")); // "Intro, Verse"
  console.log(copy.join(", "));   // "Intro, Verse, Outro"
  console.log(alias === tracks);  // true
  console.log(copy === tracks);   // false
}
```

## 4. 순서가 정해진 값과 구조 분해 (destructuring)

배열로 관련된 값을 정해진 순서에 담아 함께 전달할 수 있습니다. 아래 예제에서는 첫 번째 자리에 트랙 이름을, 두 번째 자리에 활성 여부를 넣습니다. 배열에 값을 담는 코드와 값을 읽는 코드는 각 자리의 의미와 Type을 같은 규칙으로 다뤄야 합니다.

```js
{
  const track = ["Intro", true];
  const [name, isActive] = track;

  console.log(name);     // "Intro"
  console.log(isActive); // true
}
```

`const [name, isActive] = track;`은 **배열 구조 분해 선언**입니다. 배열의 인덱스 `0`에 있는 값을 `name`에, 인덱스 `1`에 있는 값을 `isActive`에 넣습니다.

## 5. 집합 (Set)

`Set`은 같은 값을 한 번만 저장합니다. 배열로부터 `Set`을 만들면 처음 등장한 순서를 유지하면서 중복을 없앨 수 있습니다. 원소 수는 `size`로 확인합니다.

```js
{
  const names = new Set(["Intro", "Verse", "Intro"]);

  console.log(names.size);         // 2
  console.log(names.has("Intro")); // true

  names.add("Outro");
  names.add("Intro");
  console.log(names.size);         // 3

  names.delete("Verse");
  console.log(names.has("Verse")); // false
}
```

`has()`는 특정 값이 있는지 확인합니다. 이미 있는 `"Intro"`를 `add()`해도 개수는 그대로입니다. 순서대로 같은 값을 여러 번 담으려면 배열을, 각 값을 한 번씩 담으려면 `Set`을 사용합니다.

### 추가 순서와 인덱스 접근

`Set`을 순회하면 값을 추가한 순서대로 꺼낼 수 있습니다. 원소를 인덱스로 직접 읽을 수는 없어서 아래 예제에서 `names[0]`은 `undefined`입니다. 위치로 접근하려면 `[...names]`로 같은 순서의 배열을 만든 뒤 인덱스를 사용합니다.

```js
{
  const names = new Set(["Verse", "Intro", "Verse"]);
  const namesArray = [...names];

  console.log(names[0]);     // undefined
  console.log(namesArray);   // ["Verse", "Intro"]
  console.log(namesArray[0]); // "Verse"
}
```

## 6. 키로 값 찾기 (Object, Map)

객체 리터럴은 `{ 이름: 값 }`의 형태로 **프로퍼티**를 묶습니다. 트랙 하나의 이름과 활성 여부처럼 각 값의 역할에 이름을 붙일 때 사용할 수 있습니다. 프로퍼티 이름을 코드에 직접 쓸 때는 점 표기법을, 변수에 들어 있는 이름으로 찾을 때는 대괄호 표기법을 사용합니다.

```js
{
  const track = { name: "Intro", isActive: true };
  const field = "name";

  console.log(track.name);      // "Intro"
  console.log(track[field]);    // "Intro"
  console.log(track["isActive"]); // true
}
```

### 키와 값의 목록을 만드는 `Map`

JavaScript의 `Map`은 **딕셔너리(dictionary)** 역할을 합니다. **키**와 **값**을 한 쌍으로 저장하고, 키를 주면 연결된 값을 찾을 수 있는 컬렉션입니다. `set(키, 값)`으로 항목을 저장하고, `get(키)`로 값을 읽습니다. `Map`에서는 문자열뿐 아니라 숫자도 키로 사용할 수 있습니다. 예를 들어 숫자 `1`과 문자열 `"1"`은 서로 다른 키입니다.

```js
{
  const trackNames = new Map();
  trackNames.set(1, "Intro");
  trackNames.set(2, "Verse");
  trackNames.set(2, "Chorus");

  console.log(trackNames.get(2));   // "Chorus"
  console.log(trackNames.get("2")); // undefined
  console.log(trackNames.has(2));   // true
  console.log(trackNames.size);     // 2
}
```

같은 키에 다시 `set()`을 호출하면 그 키의 값이 바뀝니다. 없는 키를 `get()`하면 `undefined`가 나옵니다. 값으로 `undefined`를 저장할 수도 있으므로 키가 실제로 있는지는 `has()`로 확인합니다.

### `undefined`와 `null`

없는 배열 원소나 없는 `Map` 키를 읽으면 `undefined`를 얻습니다. 값이 비어 있는 상태를 코드에서 명시하고 싶을 때는 `null`을 값으로 저장할 수 있습니다. 예를 들어 트랙 이름을 아직 정하지 않았다면 그 키에 `null`을 저장할 수 있습니다.

```js
{
  const trackNames = new Map();
  trackNames.set(1, null);
  trackNames.set(2, undefined);

  console.log(trackNames.get(1), trackNames.has(1)); // null true
  console.log(trackNames.get(2), trackNames.has(2)); // undefined true
  console.log(trackNames.get(3), trackNames.has(3)); // undefined false
}
```

키 `2`와 키 `3`은 모두 `get()`이 `undefined`를 돌려줍니다. `has()`는 키 `2`가 저장되어 있다는 차이를 보여 줍니다.
