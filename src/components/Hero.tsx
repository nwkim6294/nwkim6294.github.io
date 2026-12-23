import { motion } from 'framer-motion';
import styles from './Hero.module.css';

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
}

const PREVIEW = [
  { num: '01', title: 'AI 기반 협업형 여행 관리 플랫폼 (TripMoa)', result: '2026.12 완료 · 방문 순서 최적화 평균 38% 단축 · 실시간 공동 편집' },
  { num: '02', title: 'LG Aimers 9기 해커톤 (제구 성공 확률 예측)', result: 'Private 494위 · 피처 설계 · 모델 앙상블' },
  { num: '03', title: 'AI 기반 회의록 관리 시스템 (DialoG)', result: '실시간 STT 스트리밍 · 화자 구분 · 배포 환경 구성' },
  { num: '04', title: '협동로봇 기반 객체 인식을 활용한 결제 및 포장 지원 로봇시스템 디자인과 구현', result: '키오스크·로봇·대시보드 통합 · 로보월드 전시' },
  { num: '05', title: 'Robot Arm 센싱을 통한 AI 예지보전 솔루션 개발 및 구현', result: 'UR3e 센서 수집 · 학회 발표 · SW등록' },
];

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.inner}>
        {/* Left */}
        <div className={styles.left}>
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .45 }}
          >
            <span className={styles.dot} />
            구직 중입니다
          </motion.div>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .12 }}
          >
            김나운
          </motion.h1>

          <motion.p
            className={styles.sub}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .55, delay: .25 }}
          >
            최신 AI 도구와 데이터 파이프라인 설계로<br />
            실전 비즈니스 가치를 구현하는<br />
            <strong>AI 백엔드 개발자</strong>입니다.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .45, delay: .38 }}
          >
            <button className={styles.btnPrimary} onClick={() => scrollTo('#projects')}>
              프로젝트 보기
            </button>
            <a
              className={styles.btnGhost}
              href="https://github.com/nwkim6294"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              GitHub
            </a>
          </motion.div>
        </div>

        {/* Right: project preview list */}
        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .65, delay: .2 }}
        >
          {PREVIEW.map((p, i) => (
            <motion.button
              key={p.num}
              className={styles.previewRow}
              onClick={() => scrollTo('#projects')}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: .45, delay: .3 + i * .07 }}
            >
              <span className={styles.previewNum}>{p.num}</span>
              <span className={styles.previewText}>
                <span className={styles.previewTitle}>{p.title}</span>
                <span className={styles.previewResult}>{p.result}</span>
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
