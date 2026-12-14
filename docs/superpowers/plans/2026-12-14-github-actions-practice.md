# GitHub Actions 연습 프로젝트 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Actions 초보자가 workflow를 직접 작성하며 익히는 계산기 앱 + 한국어 안내서를 만든다.

**Architecture:** 빌드 없는 정적 페이지. 계산 로직(`js/calc.js`)만 Node에서 테스트한다. 정답은 `answers/`에 두어 실행되지 않게 한다.

**Tech Stack:** HTML/CSS/JS, `node --test`, ESLint 10, html-validate 11, GitHub Actions

**Spec:** `docs/superpowers/specs/2026-12-14-github-actions-practice-design.md`

## Global Constraints
- ES module을 쓰지 않는다. `index.html`은 더블클릭으로 동작해야 한다.
- `git init`, commit, 저장소 생성, push를 하지 않는다 (학습자의 0단계). 그래서 이 계획에는 commit 단계가 없다.
- `.github/workflows/`에는 workflow 파일을 두지 않는다.
- action 버전: `actions/checkout@v7`, `actions/setup-node@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`
- Node matrix는 `[22, 24]`. 안내서와 화면 문구는 한국어.

## Review Focus
- 빈 입력: `Number("")`가 0이 되므로 오류 메시지를 내야 한다 (Task 1 테스트).
- 숫자가 아닌 입력, 결과가 Infinity인 계산: 오류 메시지 (Task 1 테스트).
- `0.1 + 0.2`: `0.3`으로 보여야 한다 (Task 1 테스트).
- workflow 파일 push가 `workflow` 권한 부족으로 거부됨: 0단계에 해결 명령 (Task 3).
- 기본 브랜치가 `master`라 `main` 트리거가 안 걸림: `git init -b main` (Task 3).

### Task 1: 계산기 앱과 검사 도구
**Files:** Create `js/calc.js`, `js/app.js`, `index.html`, `css/style.css`, `tests/calc.test.js`, `package.json`, `package-lock.json`, `eslint.config.js`, `.gitignore`, `.github/workflows/.gitkeep`

**Interfaces:**
- Produces: `calculate(a: string, op: '+'|'-'|'*'|'/', b: string): number`, 실패 시 `Error(한국어 메시지)`. 브라우저에서는 전역, Node에서는 `module.exports = { calculate }`.
- Produces: `npm test` = `node --test`, `npm run lint` = `html-validate index.html && eslint .`

- [ ] **Step 1: 실패하는 테스트 작성** (`tests/calc.test.js`)
  - `calculate('6','+','2') === 8`, `-` → 4, `*` → 12, `/` → 3
  - `calculate('0.1','+','0.2') === 0.3`
  - throws `/0으로/`: `('1','/','0')`
  - throws `/숫자/`: `('','+','1')`, `('  ','+','1')`, `('abc','+','1')`
  - throws `/범위/`: `('1e308','*','10')`
  - throws `/연산자/`: `('1','%','2')`
- [ ] **Step 2:** `node --test` → FAIL (모듈 없음)
- [ ] **Step 3:** `calculate` 구현. 결과는 `Number(x.toPrecision(12))`로 반올림.
- [ ] **Step 4:** `node --test` → 전부 PASS
- [ ] **Step 5:** 화면 작성. 입력 2개, 연산자 select, 버튼, 결과 `<output>`. `app.js`는 form submit에서 `calculate`를 부르고 오류 메시지를 결과 자리에 표시.
- [ ] **Step 6:** `npm i -D eslint@^10 @eslint/js@^10 globals@^17 html-validate@^11`, 설정 작성. `npm run lint && npm test` → 종료 코드 0
- [ ] **Step 7:** 브라우저에서 계산, 0 나누기, 빈 입력 확인

### Task 2: 정답 workflow
**Files:** Create `answers/01-hello.yml`, `02-lint.yml`, `03-test.yml`, `04-deploy.yml`, `05-secret.yml`, `05-schedule.yml`, `05-release.yml`

**Interfaces:** Consumes: `npm test`, `npm run lint`. Produces: 파일 이름과 내용을 안내서가 그대로 참조.

- [ ] **Step 1:** 작성
  - 01: `on: [push, workflow_dispatch]`, echo
  - 02: `on: push`, checkout → setup-node 24 → `npm ci` → `npm run lint`
  - 03: `on: [push, pull_request]`, matrix, `cache: npm`, `npm test`
  - 04: `push` to `main` + 수동. `test` job → `deploy` job(`needs: test`). permissions `contents: read, pages: write, id-token: write`, environment `github-pages`, `index.html css js`만 `_site`에 복사
  - 05-secret: 수동, `secrets.PRACTICE_SECRET`을 env로 받아 설정 여부와 로그 가림 확인
  - 05-schedule: `cron: '0 0 * * *'` + 수동
  - 05-release: `push` tags `v*`, `contents: write`, `gh release create "$GITHUB_REF_NAME" --generate-notes`
- [ ] **Step 2:** `npx --yes js-yaml <파일>` 7개 모두 종료 코드 0
- [ ] **Step 3:** `gh api repos/<action>/git/ref/tags/<vN>`로 action 태그 5개 존재 확인

### Task 3: 안내서와 README
**Files:** Create `README.md`, `guide/00-setup.md`, `01-hello.md`, `02-lint.md`, `03-test.md`, `04-deploy.md`, `05-advanced.md`

**Interfaces:** Consumes: `answers/*.yml`, npm scripts.

- [ ] **Step 1:** 0단계: `git init -b main`, 커밋 이메일 공개 주의(noreply 주소), `gh auth refresh -h github.com -s workflow`, `gh repo create github-actions-practice --public --source . --push`
- [ ] **Step 2:** 1~5단계: 목표, 따라 하기(빈칸), 확인 방법, 망가뜨리기, 자주 나는 오류, 용어. 명령은 PowerShell에서 동작해야 한다.
- [ ] **Step 3:** 빈칸을 채운 결과가 `answers/`와 일치하는지 대조
- [ ] **Step 4:** `npm run lint && npm test` 통과, `.github/workflows/`에 yml 없음, `.git` 없음 확인
