# 5단계: 심화

세 가지를 따로따로 해 봅니다.

## 5-1. secrets (비밀값)

### 목표
비밀번호 같은 값을 코드에 적지 않고 workflow에 전달합니다.

### 따라 하기
1. **Settings → Secrets and variables → Actions → New repository secret**
   - Name: `PRACTICE_SECRET`
   - Secret: 아무 가짜 값 (예: `banana-1234`). **실제 비밀번호는 쓰지 마세요.**
2. `.github/workflows/secret.yml`:

```yaml
name: Secret

on: workflow_dispatch

jobs:
  secret:
    runs-on: ubuntu-latest
    env:
      PRACTICE_SECRET: ${{ ____.PRACTICE_SECRET }}   # 비밀값 모음의 이름
    steps:
      - name: 값이 등록되어 있는지 확인
        run: |
          if [ -z "$PRACTICE_SECRET" ]; then
            echo "PRACTICE_SECRET이 등록되어 있지 않습니다."
            exit 1
          fi
      - name: 로그에서 가려지는지 확인
        run: echo "비밀값은 $PRACTICE_SECRET 입니다."
```

3. commit하고 push한 뒤 Actions 탭에서 **Run workflow**를 누릅니다.

### 확인
로그에 값 대신 `***`가 보이면 성공입니다.

### 일부러 망가뜨리기
secret 이름을 `PRACTICE_SECRETT`로 바꿔 실행합니다. 오류 없이 빈 값이 되는 것을 확인하고, `exit 1`이 왜 필요한지 생각해 보세요.

정답: [answers/05-secret.yml](../answers/05-secret.yml)

## 5-2. schedule (예약 실행)

### 따라 하기
`.github/workflows/schedule.yml`:

```yaml
name: Schedule

on:
  schedule:
    - cron: '0 ____ * * *'      # 한국 시간 오전 9시 (UTC는 9시간 느림)
  workflow_dispatch:

jobs:
  now:
    runs-on: ubuntu-latest
    steps:
      - run: date -u
      - run: TZ=Asia/Seoul date
```

cron은 `분 시 일 월 요일` 순서이고 **UTC 기준**입니다.

### 확인
먼저 **Run workflow**로 실행해 봅니다. 예약 실행은 기본 브랜치에서만 동작하며, 몇 분에서 몇십 분 늦을 수 있습니다.

확인이 끝나면 Actions 탭 → Schedule → `···` → **Disable workflow**로 꺼 두세요.

정답: [answers/05-schedule.yml](../answers/05-schedule.yml)

## 5-3. 태그로 릴리스 만들기

### 목표
`v1.0.0` 태그를 올리면 릴리스가 자동으로 만들어지게 합니다.

### 따라 하기
`.github/workflows/release.yml`:

```yaml
name: Release

on:
  push:
    tags: ['____']              # v로 시작하는 모든 태그

permissions:
  contents: ____                # 릴리스를 만들려면?

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: gh release create "$GITHUB_REF_NAME" --generate-notes
        env:
          GH_TOKEN: ${{ github.token }}
```

파일을 **먼저 push한 다음** 태그를 올립니다.
```powershell
git add .github/workflows/release.yml
git commit -m "release workflow 추가"
git push
git tag v1.0.0
git push origin v1.0.0
```

### 확인
저장소 첫 화면 오른쪽의 **Releases**에 `v1.0.0`이 생깁니다.

### 일부러 망가뜨리기
`permissions:` 두 줄을 지우고 commit, push한 뒤 태그 `v1.0.1`을 올려 보세요. 로그의 `403`이 무슨 뜻일까요? 고친 뒤에는 태그 `v1.0.2`로 확인합니다.

### 용어
- **`github.token`**: 실행할 때마다 GitHub가 자동으로 만들어 주는 임시 열쇠
- **tag**: 특정 커밋에 붙이는 이름표

정답: [answers/05-release.yml](../answers/05-release.yml)

---

모두 마쳤습니다. 이제 자신의 다른 프로젝트에 테스트 workflow를 붙여 보세요.
