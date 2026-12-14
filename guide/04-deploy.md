# 4단계: 자동 배포

## 목표
테스트를 통과한 코드만 GitHub Pages(무료 웹사이트)에 올립니다.

## 먼저 설정하기
저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.

## 알아둘 것
- **`needs: test`**: test job이 성공해야 deploy job이 시작됩니다. 없으면 두 job이 동시에 실행됩니다.
- **`permissions`**: 배포하려면 workflow에 권한을 직접 줘야 합니다.
- **artifact**: 배포할 파일을 묶어 다음 단계로 넘기는 꾸러미입니다.

## 따라 하기
`.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: ____                   # read와 write 중?
  id-token: write

concurrency:                    # 배포가 겹치지 않게 차례로 실행
  group: pages
  cancel-in-progress: false

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm test

  deploy:
    needs: ____                 # 먼저 성공해야 하는 job
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7
      - run: |                  # 사이트에 필요한 파일만 모으기
          mkdir _site
          cp -r index.html css js _site/
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with:
          path: ____            # 위에서 만든 폴더
      - id: deployment
        uses: actions/deploy-pages@v5
```

올리기:
```powershell
git add .github/workflows/deploy.yml
git commit -m "deploy workflow 추가"
git push
```

## 확인
- Actions 실행 화면에서 `test → deploy` 순서가 그림으로 보입니다.
- deploy 상자의 주소를 눌러 내 계산기가 열리는지 확인합니다.
- `index.html`의 제목을 바꿔 push하면 사이트도 바뀌나요?

## 일부러 망가뜨리기
`js/calc.js`의 `x + y`를 `x - y`로 바꿔 main에 push합니다.
- deploy job은 어떻게 되나요?
- 사이트는 고장 났나요, 이전 모습 그대로인가요?

되돌리기:
```powershell
git revert --no-edit HEAD
git push
```

## 자주 나는 오류
- `Get Pages site failed` → 위의 "먼저 설정하기"를 하지 않았습니다. 설정 후 **Re-run jobs**를 누르세요.

## 용어
- **배포(deploy)**: 사용자가 볼 수 있는 곳에 올리기
- **CD**: 배포까지 자동으로 하는 것

정답: [answers/04-deploy.yml](../answers/04-deploy.yml) · 다음: [5단계](05-advanced.md)
