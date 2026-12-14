# 0단계: 준비

## 목표
이 폴더를 GitHub 저장소에 올립니다. Actions는 GitHub에 올라간 코드로만 동작합니다.

## 따라 하기
VS Code에서 `D:\HTML`을 열고 터미널(PowerShell)에서 한 줄씩 실행합니다.

**1. 내 컴퓨터에서 먼저 확인**
```powershell
npm ci
npm test
```

**2. git 저장소 만들기**
```powershell
git init -b main
```

**3. 커밋에 남을 이메일 정하기**
public 저장소의 커밋 이메일은 누구나 볼 수 있습니다. 실제 이메일 대신 GitHub가 주는 noreply 주소를 쓰세요. 주소는 https://github.com/settings/emails 의 "Keep my email addresses private" 아래에 있습니다.
```powershell
git config user.email "<noreply 주소>"
```

**4. 첫 커밋**
```powershell
git add .
git commit -m "연습 시작"
```

**5. workflow 파일을 올릴 권한 받기**
```powershell
gh auth refresh -h github.com -s workflow
gh auth setup-git
```
화면에 나오는 코드를 브라우저에 입력하면 됩니다.

**6. GitHub에 public 저장소를 만들고 올리기**
```powershell
gh repo create github-actions-practice --public --source . --push
```
public이면 폴더 안의 안내서와 `docs/`도 모두 공개됩니다. 공개하고 싶지 않은 파일은 4번 전에 빼 두세요.

## 확인
```powershell
gh repo view --web
```
브라우저에 파일 목록이 보이면 성공입니다.

## 자주 나는 오류
- `npm : 이 시스템에서 스크립트를 실행할 수 없으므로...` → `npm` 대신 `npm.cmd`를 쓰세요.
- `refusing to allow an OAuth App to create or update workflow` → 5번을 실행하지 않은 것입니다.

## 용어
- **저장소(repository)**: 코드와 변경 기록을 담는 곳
- **commit**: 변경 내용을 기록으로 남기기
- **push**: 내 컴퓨터의 커밋을 GitHub로 보내기

다음: [1단계](01-hello.md)
