# BeautyShield AI - K-Beauty 광고 법규 검증 플랫폼

AI 기반 K-Beauty 화장품 광고 법규 검증 프로토타입입니다.

## 프로젝트 구조

```
beautyshield-ai/
├── index.html          # 랜딩 페이지
├── dashboard.html      # 대시보드
├── verify.html         # 법규 검증
├── results.html        # 검증 결과
├── pg-documents.html   # PG 서류 생성
├── css/
│   └── style.css       # 통합 스타일시트
├── js/
│   ├── main.js         # 공통 기능
│   ├── dashboard.js    # 대시보드 차트
│   ├── verify.js       # 검증 프로세스
│   ├── results.js      # 결과 페이지
│   └── pg-documents.js # PG 서류 생성
└── README.md
```

## 실행 방법

### 방법 1: 브라우저에서 직접 열기
`index.html` 파일을 브라우저에서 열기

### 방법 2: 로컬 서버
```bash
python -m http.server 8000
# http://localhost:8000 접속
```

## 구현된 페이지

| 페이지 | 설명 |
|--------|------|
| 랜딩 | Hero, 문제점, 기능, 이점, 가격 플랜 |
| 대시보드 | 통계 카드, Chart.js 차트, 최근 활동 |
| 법규 검증 | 4단계 프로세스, 텍스트/URL/파일 입력 |
| 검증 결과 | 위험도 게이지, 위반사항, AI 수정안 |
| PG 서류 | PG사 선택, 서류 옵션, 미리보기, 생성 |

## 기술 스택

- HTML5 / CSS3 (CSS Custom Properties)
- Vanilla JavaScript (ES6+)
- Chart.js 4.4 (대시보드 차트)
- Noto Sans KR (한글 폰트)
- 반응형 디자인 (모바일/태블릿/데스크톱)

## 디자인 시스템

- **Primary**: Pink (#FF6B9D) + Purple (#6B5CFF) 그라데이션
- **컴포넌트**: Button (4 variants), Card (3 variants), Badge (5 variants)
- **반응형**: 480px / 768px / 1024px 브레이크포인트
