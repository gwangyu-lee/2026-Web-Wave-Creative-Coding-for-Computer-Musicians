# Lesson 2 · 버튼을 눌러 화면 바꾸기

`index.html`은 `Play` 버튼과 상태 문구를 표시합니다.

```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <title>재생 컨트롤</title>
    <script src="script.js" defer></script>
  </head>
  <body>
    <h1>재생 컨트롤</h1>
    <button id="play-button" type="button">Play</button>
    <p id="play-status">정지 중</p>
  </body>
</html>
```

- **`id="play-button"`**은 버튼을 식별하는 이름입니다. 같은 `id` 값은 한 페이지에서 한 번만 사용합니다. JavaScript에서는 `document.querySelector('#play-button')`로 이 버튼을 찾습니다. 여기서 `#`은 ID로 요소를 찾는다는 뜻입니다.
- **`type="button"`**은 버튼을 눌렀을 때 브라우저가 수행할 기본 동작을 정합니다. 이 유형에는 기본 동작이 없으므로 아래 예제처럼 JavaScript로 클릭 동작을 정할 수 있습니다. `type="submit"`은 폼을 제출합니다. `<form>` 안에서 `type`을 생략하면 버튼은 기본적으로 폼을 제출합니다.

## 스크립트를 연결하는 위치

`<script>` 태그의 위치와 `defer` 사용 여부에 따라 `script.js`가 실행될 때 브라우저가 HTML을 어디까지 읽었는지가 달라집니다.

| 스크립트를 연결하는 위치 | 실행 시점 |
| --- | --- |
| `<head>`에 `<script src="script.js"></script>` | 브라우저가 HTML 읽기를 멈추고 스크립트를 불러와 실행합니다. 아직 버튼을 읽기 전이므로 `querySelector()`로 버튼을 찾으면 `null`이 반환됩니다. |
| `</body>` 바로 앞에 `<script src="script.js"></script>` | 브라우저가 위에 있는 버튼과 상태 문구를 이미 읽었으므로 `querySelector()`로 두 요소를 찾을 수 있습니다. |
| `<head>`에 `<script src="script.js" defer></script>` | 브라우저가 HTML을 읽는 동안 스크립트를 불러오고, HTML을 모두 읽은 뒤 실행합니다. |

이 예제에서는 `<head>`에서 `defer`를 사용합니다. 스크립트가 실행될 때는 버튼과 상태 문구가 준비되어 있습니다.

`script.js`는 `index.html`과 같은 폴더에 있고, 버튼의 클릭 동작을 정의합니다.

```js
const playButton = document.querySelector('#play-button');
const playStatus = document.querySelector('#play-status');

playButton.addEventListener('click', () => {
  console.log("Event: Play Button");
  playStatus.textContent = '재생 중';
});
```

`querySelector()`는 ID로 요소를 찾습니다. `addEventListener()`에 등록한 함수는 버튼을 누를 때마다 실행됩니다. `console.log()`는 브라우저의 개발자 콘솔에 `Event: Play Button`을 출력합니다.

`textContent`는 HTML 요소 안의 글을 읽거나 바꿀 수 있는 속성입니다. `playStatus.textContent`를 읽으면 `<p id="play-status">`에 들어 있는 현재 문구를 얻습니다. 여기에 `'재생 중'`을 대입하면 문단에 표시되는 글이 바뀝니다.

`Play`를 누르면 상태 문구가 `정지 중`에서 `재생 중`으로 바뀌고, 개발자 콘솔에는 `Event: Play Button`이 출력됩니다. Part 3에서는 Web Audio API로 버튼에 소리 재생을 연결합니다.
