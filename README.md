# 조승진 | AI Developer

[포트폴리오 열기](https://jjanggukkilolo.github.io/)　[이력서 PDF](https://jjanggukkilolo.github.io/resume.pdf)

[포트폴리오 PDF](https://jjanggukkilolo.github.io/portfolio.pdf)

## 대표 프로젝트

- [CNN](https://jjanggukkilolo.github.io/projects/cnn.html)으로 부품의 융착 불량을 판별한 산학 프로젝트
- [NegoPilot](https://jjanggukkilolo.github.io/projects/negopilot.html)의 협력사 검색과 LLM 답변 검증 및 메일 중복 발송 방지
- [WindWise](https://jjanggukkilolo.github.io/projects/windwise.html)에서 풍력발전량 예측 모델을 조정한 과정
- [규비](https://jjanggukkilolo.github.io/projects/gyubee.html)에서 학자금 증빙의 금액과 학기를 읽고 검수 규정에 연결한 과정
- [YOLOv8n](https://jjanggukkilolo.github.io/projects/yolov8.html) 경량화 실험과 학술대회 논문

## 사이트 구성

별도 빌드 과정 없이 GitHub Pages에서 정적 파일을 제공합니다. 메인은 `index.html`에 있고 상세 글은 `projects` 폴더에 있습니다. 공통 스타일은 `assets/site.css`, 메인은 `assets/home.css`, 프로젝트 상세는 `assets/case.css`에서 관리합니다. 메뉴와 목차, 이메일 복사, 이미지 확대는 `assets/site.js`에 있습니다.

`projects`의 파일 이름과 각 본문의 ID는 PDF에서도 사용합니다. 상단 PDF 링크는 공통 포트폴리오의 해당 프로젝트 쪽으로 연결됩니다.

로컬에서 확인하려면 저장소 루트에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행한 뒤 [로컬 페이지](http://127.0.0.1:8000/)를 엽니다.

## 글꼴

`assets/sj-sans.woff2`는 [Pretendard](https://github.com/orioncactus/pretendard) 1.3.9의 사용 글자만 남기고 이름을 변경한 글꼴입니다. [SIL Open Font License 1.1](assets/font-license.txt)에 따라 배포합니다. 새로 추가한 글자가 글꼴에 없으면 시스템 글꼴로 표시됩니다.

- 메인의 숫자와 기술명은 [IBM Plex Mono](https://github.com/IBM/plex)를 사용합니다. [글꼴 라이선스](assets/fonts/ibm-plex-OFL.txt)
- 프로젝트 상세의 본문은 [나눔스퀘어라운드](https://hangeul.naver.com/font)를 사용합니다. [배포 안내](https://help.naver.com/service/30016/contents/18088?osType=PC)와 [글꼴 라이선스](assets/fonts/nanum-OFL.txt)를 참고하세요.
- 영문 서명은 [Yellowtail](https://fonts.google.com/specimen/Yellowtail)로 표시합니다. [글꼴 라이선스](assets/fonts/signature-license.txt)
