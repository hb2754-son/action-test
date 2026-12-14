# 1단계: 첫 workflow

## 목표
push하면 GitHub 컴퓨터가 인사말을 출력하게 합니다.

## 모양 익히기
```
workflow (파일 하나)
└─ on      : 언제 실행할지
└─ jobs    : 할 일 묶음 (job마다 새 컴퓨터를 받음)
   └─ steps: 순서대로 실행할 작업
```

## 따라 하기
`.github/workflows/hello.yml` 파일을 만들고 `____`를 채웁니다. 들여쓰기는 **공백 2칸**이고 탭은 쓸 수 없습니다.

```yaml
name: Hello

on: [____, workflow_dispatch]   # 코드를 올릴 때 실행

jobs:
  hello:
    runs-on: ubuntu-latest      # 빌려 쓸 컴퓨터
    steps:
      - run: ____               # "Hello, GitHub Actions!"를 출력하는 명령
      - run: echo "이번 실행의 이벤트는 ${{ github.event_name }} 입니다."
```

올리기:
```powershell
git add .github/workflows/hello.yml
git commit -m "hello workflow 추가"
git push
```

## 확인
1. 저장소의 **Actions** 탭 → Hello → 맨 위 실행을 클릭합니다.
2. `hello` job을 열어 각 step의 로그를 펼쳐 봅니다.
3. 왼쪽에서 Hello를 고르고 **Run workflow** 버튼으로 직접 실행해 봅니다. 이벤트 이름이 어떻게 달라지나요?

## 일부러 망가뜨리기
`steps:` 아래 한 줄의 들여쓰기를 한 칸 밀어서 push해 보세요. Actions 탭에 어떤 오류가 어느 줄이라고 나오나요? 확인했으면 고쳐서 다시 올립니다.

## 자주 나는 오류
- Actions 탭에 아무것도 없음 → 파일 위치가 `.github/workflows/`인지, 확장자가 `.yml`인지 확인하세요.
- `Invalid workflow file` → 들여쓰기 또는 `:` 뒤 공백 누락입니다.

## 용어
- **runner**: workflow를 실행해 주는 GitHub의 컴퓨터
- **`workflow_dispatch`**: 버튼으로 직접 실행하기

정답: [answers/01-hello.yml](../answers/01-hello.yml) · 다음: [2단계](02-lint.md)
