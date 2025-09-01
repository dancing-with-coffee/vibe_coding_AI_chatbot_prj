# AI 스터디 멘토 챗봇 MVP

직장인 자기계발러를 위한 실시간 Q&A 챗봇입니다. 학습 중 궁금한 점을 즉시 해결할 수 있도록 도와줍니다.

## 🎯 목표

- 학습 흐름을 끊지 않고 즉시 질문·답변을 주고받기
- 답변 도움 됨(Helpful) 표시율 60% 이상 달성
- 최초 배포 후 1주 내 20명의 직장인 테스트 사용자 확보

## 🚀 주요 기능

1. **실시간 Q&A 채팅 UI** - OpenAI API를 통한 즉시 답변
2. **답변 피드백 버튼** - "도움 됨 / 안 됨" 평가 시스템
3. **대화 세션 유지** - 브라우저 탭 단위로 이전 메시지 유지

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **UI Framework**: Bootstrap 5
- **AI Model**: OpenAI GPT-4o-mini
- **배포**: 정적 웹사이트 (Vercel/Netlify 지원)

## 📦 설치 및 실행

### 1. 프로젝트 클론
```bash
git clone <repository-url>
cd ai-study-mentor-chatbot
```

### 2. 의존성 설치 (선택사항)
```bash
npm install
```

### 3. 로컬 서버 실행
```bash
# npm 사용
npm run dev

# 또는 live-server 직접 사용
npx live-server --port=3000

# 또는 Python 사용
python -m http.server 3000
```

### 4. 브라우저에서 접속
```
http://localhost:3000
```

## 🔑 API 키 설정

1. [OpenAI Platform](https://platform.openai.com/api-keys)에서 API 키 발급
2. 웹페이지 우측 상단 설정 버튼 클릭
3. API 키 입력 후 저장

## 📊 성공 지표

- **North-Star Metric**: Helpful Rate ≥ 60%
- **부가 지표**: 
  - First Session Average Questions ≥ 3
  - Feedback 제출률 ≥ 50%

## 🎨 사용자 여정

1. 기술 학습 중 막힘
2. 웹 챗봇 접속
3. 질문 입력
4. 즉시 답변 확인
5. Helpful 버튼 클릭
6. 학습 재개

## 🔧 개발 정보

### 성능 모니터링
브라우저 개발자 도구 콘솔에서 다음 명령어로 성능 지표 확인:
```javascript
logPerformanceMetrics()
```

### 파일 구조
```
├── index.html          # 메인 HTML 파일
├── styles.css          # CSS 스타일
├── script.js           # JavaScript 로직
├── package.json        # 프로젝트 설정
└── README.md           # 프로젝트 문서
```

## 🚀 배포

### Vercel 배포
1. [Vercel](https://vercel.com) 계정 생성
2. GitHub 저장소 연결
3. 자동 배포 완료

### Netlify 배포
1. [Netlify](https://netlify.com) 계정 생성
2. GitHub 저장소 연결
3. 자동 배포 완료

## 📈 향후 계획

- [ ] 질문 히스토리 영구 저장·검색
- [ ] FAQ 자동 구축
- [ ] 맞춤 학습 플랜 생성
- [ ] 모바일 앱·슬랙 봇 등 멀티 채널 지원

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해주세요.

---

**AI 스터디 멘토 챗봇** - 직장인 자기계발러의 학습 동반자 🎓
