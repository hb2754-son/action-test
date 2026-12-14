# 3단계: 자동 테스트

## 목표
Pull Request를 열면 테스트가 자동으로 돌아, 고장 난 코드를 합치기 전에 알 수 있게 합니다.

## 알아둘 것
- **matrix**: 같은 job을 값만 바꿔 여러 번 동시에 실행합니다. 여기서는 Node 22와 24입니다.
- **cache**: 내려받은 패키지를 저장해 두었다가 다음 실행에 재사용합니다.

## 따라 하기
`.github/workflows/test.yml`:

```yaml
name: Test

on:
  push:
    branches: [main]
  ____:                         # Pull Request가 열리거나 갱신될 때

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node: [____, ____]      # 확인할 Node 버전 두 개
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: ${{ matrix.node }}
          cache: ____           # 패키지 관리자 이름
      - run: npm ci
      - run: ____               # 테스트 실행
```

올리기:
```powershell
git add .github/workflows/test.yml
git commit -m "test workflow 추가"
git push
```

## 확인
- job이 두 개 생겼나요?
- 두 번째 실행부터 setup-node 로그에 `Cache restored`가 보이나요?

## 일부러 망가뜨리기: Pull Request
**1. 새 브랜치 만들기**
```powershell
git switch -c break-test
```
**2.** `js/calc.js`에서 `result = x + y`를 `result = x - y`로 바꿉니다.

**3. 올리고 Pull Request 열기**
```powershell
git commit -am "일부러 고장 내기"
git push -u origin break-test
gh pr create --base main --title "테스트 연습" --body "빨간 X 보기"
gh pr view --web
```
PR 화면 아래에 실패 표시가 뜹니다. **Details**를 눌러 어떤 테스트가 어떤 값 때문에 실패했는지 찾아보세요.

**4. 고치기**: `x + y`로 되돌린 뒤
```powershell
git commit -am "고치기"
git push
```
초록으로 바뀌면 PR 화면에서 merge하고, 내 컴퓨터도 맞춥니다.
```powershell
git switch main
git pull
```

## 자주 나는 오류
- `Dependencies lock file is not found` → `package-lock.json`이 커밋되지 않았습니다.

## 용어
- **Pull Request(PR)**: 내 브랜치의 변경을 main에 합쳐 달라는 요청
- **CI**: 코드를 합칠 때마다 자동으로 검사하는 것

정답: [answers/03-test.yml](../answers/03-test.yml) · 다음: [4단계](04-deploy.md)
