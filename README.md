# ReactNativeLab

React Native로 iOS와 Android 앱을 만들어보는 크로스플랫폼 실습 모음입니다. 공통 화면은 TypeScript로 작성하고, 각 플랫폼의 네이티브 프로젝트를 빌드해 동작을 확인합니다.

## 폴더 구조

```text
ReactNativeLab/
├── README.md
└── RNPractice/
    ├── README.md
    ├── App.tsx
    ├── ios/
    └── android/
```

[RNPractice](RNPractice/)는 React Native Community CLI로 앱을 생성하고, Xcode에서 iOS 앱을 빌드해 기본 화면을 띄우는 첫 실습입니다. iPhone 18 Pro Max Simulator에서 React Native 기본 화면이 표시되는 것을 확인했습니다.

- `App.tsx`에서 iOS와 Android가 공유하는 화면을 작성합니다.
- `ios/`에는 Xcode 프로젝트와 CocoaPods 설정이 있습니다.
- `android/`에는 Android 네이티브 프로젝트와 Gradle 설정이 있습니다.

설치와 실행 방법은 [RNPractice README](RNPractice/README.md)를 참고하세요.
