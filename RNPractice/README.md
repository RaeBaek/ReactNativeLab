# RNPractice

React Native Community CLI로 생성한 첫 실습 앱입니다. TypeScript로 작성한 화면을 네이티브 앱에서 렌더링하는 흐름을 실습합니다.

## 개발 환경

- Node.js 22.11.0 이상과 npm
- iOS 실행에 필요한 macOS, Xcode, iOS Simulator 런타임, Ruby와 Bundler
- Android 실행 시 Android Studio, Android SDK와 에뮬레이터 또는 연결된 기기

플랫폼별 설치 방법은 [React Native 개발 환경 설정](https://reactnative.dev/docs/set-up-your-environment)을 참고하세요.

## 시작하기

이 문서의 명령은 `RNPractice/`에서 실행합니다. 저장소 루트에 있다면 먼저 `cd RNPractice`로 이동하세요.

### 1. 의존성 설치

```sh
npm ci
```

iOS를 처음 실행하거나 네이티브 의존성이 바뀌었을 때는 CocoaPods 의존성도 설치합니다.

```sh
bundle install
(cd ios && bundle exec pod install)
```

### 2. Metro 시작

Metro는 개발 중 React Native 앱에 JavaScript 번들을 제공하는 개발 서버입니다. 터미널에서 다음 명령을 실행하고 앱을 개발하는 동안 켜 둡니다.

```sh
npm start
```

작업이 끝나면 Metro를 실행한 터미널에서 `Ctrl+C`로 종료합니다.

### 3. 앱 실행

**iOS**는 다른 터미널에서 워크스페이스를 엽니다.

```sh
open ios/RNPractice.xcworkspace
```

Xcode에서 `RNPractice` 스킴과 iPhone Simulator를 선택하고 **⌘R**을 누릅니다. 터미널에서 실행하려면 `npm run ios`를 사용합니다.

**Android**는 Android Emulator를 시작하거나 기기를 연결한 뒤 다른 터미널에서 실행합니다. Android Studio에서도 빌드하고 실행할 수 있습니다.

```sh
npm run android
```

## 화면 수정

`App.tsx`를 수정하고 저장하면 [Fast Refresh](https://reactnative.dev/docs/fast-refresh)가 변경 사항을 실행 중인 앱에 반영합니다. 앱을 다시 로드하려면 React Native 개발자 메뉴에서 **Reload**를 선택하세요.

## 문제 해결

- 폴더를 이동하거나 이름을 바꾼 뒤 Xcode의 `Generate Specs`에서 이전 경로를 찾는다면, 새 경로에서 `(cd ios && bundle exec pod install)`을 실행하고 새 위치의 `RNPractice.xcworkspace`를 다시 엽니다.
- 폴더 이동 전에 켜 둔 Metro가 이전 경로의 모듈을 찾는다면, 기존 서버를 종료하고 새 `RNPractice/` 경로에서 `npm start`로 다시 시작합니다.

다른 실행 문제는 [React Native 문제 해결 가이드](https://reactnative.dev/docs/troubleshooting)를 참고하세요. 기존 네이티브 앱에 React Native를 추가하는 방식은 [기존 앱에 통합하기](https://reactnative.dev/docs/integration-with-existing-apps)에서 볼 수 있습니다.
