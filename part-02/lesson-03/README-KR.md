# Lesson 3 · HTML 입력 요소와 폼

HTML에는 글자를 입력하거나, 항목과 파일을 선택하거나, 값을 조절하는 기본 컨트롤이 있습니다. `index.html` 예제에는 세션 이름 입력칸과 볼륨 슬라이더 등이 들어 있습니다. 슬라이더를 움직이면 현재 볼륨이 숫자로 표시됩니다.

## 1. 기본 입력 요소

`<form>`은 같은 양식에 속하는 입력 요소를 묶습니다. 이 예제의 `초기화` 버튼은 볼륨을 50으로 되돌리는 등 폼의 초기값을 복원합니다. `type="submit"` 버튼은 각 입력 요소의 `name`을 키로 사용해 폼의 값을 제출할 수 있습니다.

```html
<form>
  <label for="session-name">세션 이름</label>
  <input id="session-name" name="sessionName" type="text" placeholder="작업 노트">

  <label for="volume">볼륨</label>
  <input id="volume" name="volume" type="range" min="0" max="100" step="1" value="50">

  <label for="tempo">템포 (BPM)</label>
  <input id="tempo" name="tempo" type="number" min="30" max="300" step="1" value="120">

  <label for="reverb">리버브</label>
  <input id="reverb" name="effects" type="checkbox" value="reverb">
  <label for="delay">딜레이</label>
  <input id="delay" name="effects" type="checkbox" value="delay">

  <label for="mono">모노</label>
  <input id="mono" name="channels" type="radio" value="mono">
  <label for="stereo">스테레오</label>
  <input id="stereo" name="channels" type="radio" value="stereo" checked>

  <label for="track-color">트랙 색상</label>
  <input id="track-color" name="trackColor" type="color" value="#244a78">

  <input id="play-button" type="button" value="Play">
  <input type="reset" value="초기화">
</form>
```

- `type`은 입력 요소의 종류를 정합니다. `text`는 한 줄 입력칸을 만들고, `range`는 슬라이더를 만듭니다.
- `<label>`의 `for`와 입력 요소의 `id`를 같은 값으로 지정하면 화면 읽기 프로그램에서도 어떤 이름이 어느 입력 요소에 연결되는지 알 수 있습니다. 같은 `id` 값은 한 페이지에서 한 번만 사용합니다.
- `name`은 폼을 제출할 때 입력값에 붙는 이름입니다. 이 예제에서 `value`는 초기값을 정합니다. `placeholder`는 입력칸이 비었을 때 나타나는 힌트이며, 입력칸의 이름은 화면에 보이는 `<label>`로 표시합니다.
- `min`과 `max`는 슬라이더의 최솟값과 최댓값입니다. `step="1"`은 값을 1씩 움직이게 하고, `value="50"`은 50에서 시작하게 합니다.
- 체크박스는 항목마다 하나씩 만듭니다. `리버브`와 `딜레이`는 `name="effects"`를 공유하고 각각 다른 `value`를 가집니다. 두 항목을 동시에 선택할 수 있습니다.
- `checked`를 붙인 `스테레오`는 페이지를 열 때 선택되어 있습니다. 두 라디오 버튼의 `name`이 `channels`로 같으므로 한 번에 하나만 선택할 수 있습니다.
- `button`과 `reset`의 `value`는 버튼에 표시할 문구입니다. `Play`는 JavaScript로 클릭 동작을 정할 수 있습니다.

## 2. `<input>`의 모든 유형

| 용도 | `type` | 동작 |
| --- | --- | --- |
| 텍스트 | `text` | 한 줄의 텍스트를 입력합니다. `type`을 생략하면 기본으로 적용됩니다. |
| 텍스트 | `search` | 검색어를 입력합니다. 브라우저에 따라 입력값을 지우는 버튼이 표시됩니다. |
| 텍스트 | `email` | 이메일 주소를 입력합니다. 브라우저가 폼 입력값을 검증할 때 주소 형식을 확인합니다. |
| 텍스트 | `url` | 웹 주소를 입력합니다. 브라우저가 입력값을 검증할 때 URL 형식을 확인합니다. |
| 텍스트 | `tel` | 전화번호를 입력합니다. 기기에 따라 전화번호 키패드가 표시됩니다. 특정 형식이 필요하면 `pattern`으로 지정합니다. |
| 텍스트 | `password` | 입력하는 글자를 가려서 표시합니다. |
| 숫자 | `number` | BPM 같은 숫자를 입력합니다. `min`, `max`, `step`을 지정할 수 있습니다. |
| 숫자 | `range` | 볼륨처럼 범위가 정해진 값을 슬라이더로 조절합니다. |
| 선택 | `checkbox` | 항목을 켜거나 끕니다. 여러 체크박스를 각각 선택할 수 있습니다. |
| 선택 | `radio` | 그룹에서 한 항목을 고릅니다. 같은 그룹은 `name`을 같게 하고 각 항목의 `value`는 다르게 지정합니다. |
| 선택 도구 | `color` | 색상 선택기를 엽니다. |
| 선택 도구 | `file` | 기기에 있는 파일을 선택합니다. `accept="audio/*"`는 오디오 파일을 보여 주도록 힌트를 주고, `multiple`은 여러 파일을 선택할 수 있게 합니다. |
| 날짜와 시간 | `date` | 달력에서 날짜를 선택합니다. |
| 날짜와 시간 | `time` | 하루 중 시각을 선택합니다. |
| 날짜와 시간 | `datetime-local` | 시간대 정보 없이 날짜와 시각을 선택합니다. |
| 날짜와 시간 | `month` | 연도와 월을 선택합니다. |
| 날짜와 시간 | `week` | 연도와 주차를 선택합니다. |
| 버튼 | `button` | 클릭 동작을 JavaScript로 정할 수 있는 버튼을 만듭니다. |
| 버튼 | `submit` | 폼 입력값이 유효하면 폼을 제출합니다. |
| 버튼 | `reset` | 폼의 입력 요소를 초기값으로 되돌립니다. |
| 버튼 | `image` | 이미지로 폼 제출 버튼을 만듭니다. `src`로 이미지를 지정하고 `alt`에 버튼의 역할을 적습니다. |
| 폼 데이터 | `hidden` | 입력 요소를 화면에 표시하지 않고 제출할 데이터에 값을 포함합니다. 이 값은 페이지 소스나 개발자 도구에서 확인할 수 있습니다. |

선택 도구의 모양은 브라우저와 기기에 따라 다릅니다. 일부 브라우저는 지원하지 않는 유형을 일반 텍스트 입력칸으로 표시합니다.

## 3. 함께 쓰는 폼 요소

| 요소 | 용도 |
| --- | --- |
| `<form>` | 값을 함께 제출할 입력 요소를 묶습니다. |
| `<label>` | 화면에 보이는 이름을 입력 요소에 연결합니다. |
| `<fieldset>`과 `<legend>` | 관련 입력 요소를 한 그룹으로 묶고 그룹에 제목을 붙입니다. 라디오 버튼 그룹에 쓸 수 있습니다. |
| `<textarea>` | 작업 기록처럼 여러 줄의 글을 입력합니다. |
| `<select>`와 `<option>` | 정해진 목록에서 항목을 고릅니다. `<select>`에 `multiple`을 붙이면 여러 항목을 선택할 수 있습니다. |
| `<optgroup>` | `<select>` 안의 관련 항목을 그룹으로 묶습니다. |
| `<datalist>` | 입력값 후보를 보여 줍니다. `<input>`의 `list`와 `<datalist>`의 `id`를 연결하면 후보를 고르거나 직접 입력할 수 있습니다. |
| `<button>` | 태그 사이에 문구를 넣어 버튼을 만듭니다. `type`에 `button`, `submit`, `reset`을 지정할 수 있습니다. |
| `<output>` | 슬라이더의 현재 값처럼 입력이나 계산의 결과를 표시합니다. |
| `<progress>` | 작업이 얼마나 진행됐는지 표시합니다. 진행량을 모르면 `value`를 생략합니다. |
| `<meter>` | 0부터 100까지의 레벨처럼 정해진 범위 안의 측정값을 표시합니다. |

## 4. JavaScript로 현재 값 읽기

이 코드는 1절의 폼과 같은 HTML 파일에서 `</body>` 바로 앞의 `<script>` 안에 들어갑니다. `Play`를 누르면 그 시점의 입력값이 브라우저 개발자 콘솔에 출력됩니다.

```js
const playButton = document.querySelector('#play-button');

playButton.addEventListener('click', () => {
  const sessionName = document.querySelector('#session-name').value;
  const volume = document.querySelector('#volume').valueAsNumber;
  const tempo = document.querySelector('#tempo').valueAsNumber;
  const reverb = document.querySelector('#reverb').checked;
  const delay = document.querySelector('#delay').checked;
  const channels = document.querySelector('input[name="channels"]:checked').value;
  const trackColor = document.querySelector('#track-color').value;

  console.log({ sessionName, volume, tempo, reverb, delay, channels, trackColor });
});
```

스크립트는 `playButton`을 먼저 찾고, 그 버튼에 `addEventListener()`로 클릭 이벤트 함수를 한 번 등록합니다. 함수 안의 코드는 버튼을 누를 때마다 실행되므로 그때 사용자가 정한 입력값을 읽습니다.

슬라이더 요소도 함수 밖에서 미리 찾을 수 있습니다. `.valueAsNumber`로 값을 읽는 코드는 클릭 함수 안에 둡니다. 클릭 함수를 등록하기 전에 숫자를 읽어 저장하면 슬라이더를 움직여도 저장된 숫자는 스크립트가 처음 실행됐을 때의 값으로 남습니다.

- `.value`는 현재 값을 문자열로 읽습니다. 예를 들어 `trackColor`는 `'#244a78'`일 수 있습니다.
- `.valueAsNumber`는 슬라이더나 숫자 입력칸의 값을 숫자로 읽습니다. 템포 입력칸을 비우면 `NaN`을 반환합니다.
- `.checked`로 각 체크박스의 선택 여부를 `true` 또는 `false`로 읽습니다. 라디오 버튼을 찾는 코드의 `:checked`는 `channels` 그룹에서 선택된 항목을 찾고, `.value`는 그 항목의 값인 `'mono'` 또는 `'stereo'`를 읽습니다. HTML에서는 `스테레오`를 초기값으로 선택했습니다.

### 슬라이더를 움직이면서 값 읽기

같은 `<script>`에서 슬라이더의 `input` 이벤트도 처리할 수 있습니다. 드래그하거나 방향키로 조절할 때 값이 바뀌면 이벤트 함수가 `.valueAsNumber`를 읽어 콘솔에 출력합니다.

```js
const volumeSlider = document.querySelector('#volume');

volumeSlider.addEventListener('input', () => {
  console.log(volumeSlider.valueAsNumber);
});
```

`index.html` 브라우저 예제에서도 같은 `input` 이벤트를 사용해 현재 값을 화면의 `<output>` 요소에 표시합니다.
