# 2단계: 문법 검사

## 목표
push할 때마다 HTML과 JavaScript의 실수를 자동으로 찾습니다.

## 알아둘 것
runner는 **빈 컴퓨터**입니다. 내 코드도 없으므로, 먼저 코드를 내려받고 Node를 설치해야 합니다. 이런 흔한 작업은 남이 만들어 둔 action을 `uses:`로 가져다 씁니다.

| 쓰는 방법 | 뜻 |
|---|---|
| `uses: actions/checkout@v7` | 저장소 코드 내려받기 |
| `uses: actions/setup-node@v7` | Node.js 설치 |
| `run: ...` | 명령 직접 실행 |

## 따라 하기
`.github/workflows/lint.yml`:

```yaml
name: Lint

on: push

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: ____              # 코드 내려받기
      - uses: ____              # Node 설치
        with:
          node-version: 24
      - run: npm ci             # package-lock.json대로 도구 설치
      - run: ____               # 문법 검사 (package.json의 scripts를 보세요)
```

올리기:
```powershell
git add .github/workflows/lint.yml
git commit -m "lint workflow 추가"
git push
```

## 확인
Actions 탭에서 초록 체크가 뜨는지, step이 순서대로 실행됐는지 확인합니다.

## 일부러 망가뜨리기
`index.html`에서 `</h1>`을 지우고 push합니다. 빨간 X가 뜨면 로그에서 **파일 이름과 줄 번호**를 찾아보세요. 고쳐서 다시 올립니다.

올리기 전에 `npm run lint`로 같은 결과를 내 컴퓨터에서 볼 수도 있습니다.

## 자주 나는 오류
- `Could not read package.json` → checkout step이 빠졌습니다.

## 용어
- **action**: 다시 쓸 수 있게 만들어 둔 작업. `@v7`은 버전입니다.
- **lint**: 실행하지 않고 코드의 실수를 찾는 검사

정답: [answers/02-lint.yml](../answers/02-lint.yml) · 다음: [3단계](03-test.md)
