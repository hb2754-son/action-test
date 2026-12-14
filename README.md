# GitHub Actions 연습

작은 계산기 앱에 workflow를 직접 하나씩 추가하면서 GitHub Actions를 익힙니다.

## 진행 순서

| 단계 | 안내서 | 배우는 것 |
|---|---|---|
| 0 | [준비](guide/00-setup.md) | 저장소 만들고 push |
| 1 | [첫 workflow](guide/01-hello.md) | workflow의 기본 모양, 로그 |
| 2 | [문법 검사](guide/02-lint.md) | 남이 만든 action 쓰기 |
| 3 | [자동 테스트](guide/03-test.md) | Pull Request, matrix, 캐시 |
| 4 | [자동 배포](guide/04-deploy.md) | GitHub Pages, `needs`, 권한 |
| 5 | [심화](guide/05-advanced.md) | secrets, 예약 실행, 릴리스 |

## 규칙

- workflow 파일은 `.github/workflows/` 안에 **직접** 만듭니다.
- 막히면 먼저 Actions 탭의 로그를 읽고, 그래도 안 되면 `answers/`의 정답을 봅니다.
- 단계마다 있는 "일부러 망가뜨리기"를 꼭 해 보세요. 마친 뒤에는 원래대로 되돌립니다.

## 내 컴퓨터에서 확인하기

```powershell
npm ci          # 처음 한 번
npm test        # 테스트
npm run lint    # 문법 검사
```

앱은 `index.html`을 더블클릭하면 열립니다.
