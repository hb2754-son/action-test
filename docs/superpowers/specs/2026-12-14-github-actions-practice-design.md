# GitHub Actions 연습 프로젝트 설계

## 목적
GitHub Actions를 처음 접하는 사람이, 작은 HTML 앱에 workflow를 직접 하나씩 추가하며 익힌다.

## 목표 / 목표가 아닌 것
- 목표: 5단계를 마치면 workflow 파일을 읽고 쓸 수 있고, 실패 로그를 보고 원인을 찾을 수 있다.
- 목표 아님: 앱의 기능이나 디자인 완성도, 프레임워크 학습, 빌드 도구.
- 피해야 할 것: 정답이 먼저 실행되어 직접 쓸 일이 없어지는 것. 설명 없이 복사만 하게 되는 것.

## 제약
- Windows, Git, Node 24, GitHub CLI(로그인됨) 사용.
- `D:\HTML`은 비어 있고 git 저장소가 아니다.
- 무료 계정의 GitHub Pages는 public 저장소가 필요하다.

## 검토한 방식
| 방식 | 장단점 |
|---|---|
| A. 안내서 + 빈칸, 직접 작성 (**선택**) | 가장 잘 남음, 시간이 더 걸림 |
| B. 단계마다 함께 작성 | 덜 막힘, 혼자 쓰는 힘은 덜 생김 |
| C. 완성본 제공 | 빠름, 연습 효과 적음 |

## 구성
```
index.html, css/style.css
js/calc.js          계산 로직 (테스트 대상)
js/app.js           화면 동작
tests/calc.test.js
package.json, package-lock.json, .gitignore
guide/00-setup.md ~ guide/05-advanced.md   한국어 안내서
answers/*.yml       정답 (.github 밖에 두어 실행되지 않음)
README.md           시작 방법과 단계 목록
.github/workflows/  비워 둠. 학습자가 직접 만든다.
```

- 앱: 사칙연산 계산기. 0으로 나누기, 잘못된 입력 처리를 포함해 테스트할 거리를 둔다.
- `index.html`을 더블클릭해도 동작하도록 ES module을 쓰지 않는다. `calc.js`는 브라우저와 Node 양쪽에서 읽힌다.
- 테스트는 `node --test`, 검사는 `html-validate`와 ESLint. `npm test`, `npm run lint`로 실행한다.

## 단계
| 단계 | 만드는 것 | 배우는 것 | 일부러 망가뜨리기 |
|---|---|---|---|
| 0 준비 | git init, public 저장소 생성, 첫 push (학습자가 직접) | 저장소, push | - |
| 1 hello | 인사 출력 | `on`, `jobs`, `steps`, `workflow_dispatch`, 로그 | YAML 들여쓰기 틀리기 |
| 2 lint | 문법 검사 | checkout, setup-node, `npm ci` | 태그 안 닫기 |
| 3 test | 자동 테스트 | `pull_request`, matrix, 캐시 | 계산 로직 틀리게 고쳐 PR 열기 |
| 4 deploy | Pages 배포 | `needs`, `permissions`, artifact | 테스트 실패 시 배포가 멈추는지 확인 |
| 5 advanced | secrets, `schedule`, 태그 릴리스 | 비밀값 가림, cron(UTC), `GITHUB_TOKEN` | 권한을 빼고 릴리스 실패 보기 |

각 안내서는 목표, 따라 하기(빈칸), 확인 방법, 망가뜨리기 과제, 자주 나는 오류, 용어 설명 순서로 쓴다.

## 세부 결정
- 4단계는 `index.html`, `css`, `js`만 배포한다. 저장소 Settings → Pages → Source를 "GitHub Actions"로 바꾸는 절차를 안내한다.
- 5단계 secret은 연습용 가짜 값을 쓴다. `schedule`은 확인 후 끄도록 안내한다.

## 검증
- 로컬에서 `npm test`, `npm run lint` 통과, 브라우저에서 계산기 동작 확인.
- 정답 YAML은 로컬에서 문법을 검사한다. GitHub에서의 실제 실행은 학습자가 처음 하게 되며, 만드는 쪽에서는 저장소 생성이나 push를 하지 않는다.

## 만드는 사람에게 맡기는 것
화면 디자인, 안내서 문장, action의 버전(작성 시점의 최신 버전을 확인해서 사용).
