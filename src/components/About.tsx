import { motion } from 'framer-motion';
import styles from './About.module.css';

const EDUCATION = [
  {
    school: '광운대학교',
    major: '정보융합학부',
    degree: '학사 (편입)',
    period: '2023.03 — 2025.02',
  },
  {
    school: '한양여자대학교',
    major: '컴퓨터정보과',
    degree: '전문학사',
    period: '2019.03 — 2023.01',
  },
] as const;

const AWARDS = [
  {
    title: '제8회 산학연계 SW프로젝트 전시회 장려상',
    org: '광운대학교 SW중심대학사업단',
    date: '2024.11',
    desc: 'Robot Arm 센싱을 통한 AI 예지보전 솔루션 개발 및 구현',
  },
  {
    title: '2024 Advantech AIoT InnoWorks 프로그램 발표회 우수상',
    org: '광운대학교 인공지능융합대학',
    date: '2024.09',
    desc: 'Robot Arm 센싱을 통한 AI 예지보전 솔루션 개발 및 구현',
  },
  {
    title: '2021 이브와 공모전 입선',
    org: '한컴인텔리전스',
    date: '2021.12',
    desc: 'DREAMY — 학생 안전 관리 시스템',
  },
  {
    title: '2021 진로·취업 프로그램 활동영상 공모전 장려상',
    org: '한양여자대학교',
    date: '2021.12',
    desc: "Woody — 'Kotlin'을 활용한 다이어리 애플리케이션 개발",
  },
  {
    title: '2021 소셜벤처 혁신아이디어 경진대회 우수상',
    org: '한양여자대학교',
    date: '2021.06',
    desc: 'DREAMY — 학생 안전 관리 시스템',
  },
  {
    title: '2020 창업아이디어 경진대회 우수상',
    org: '한양여자대학교',
    date: '2020.10',
    desc: 'Forest PARCEL',
  },
] as const;

const STATS = [
  { number: '7',    label: '프로젝트' },
  { number: '3',    label: '학회 논문·발표' },
  { number: '6',    label: '수상' },
] as const;

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>// 소개</p>

        <div className={styles.topGrid}>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .65 }}
          >
            <h2 className={styles.title}>코드로 아이디어를<br />현실로 만듭니다.</h2>
            <p className={styles.bio}>
              Java·Spring Boot 기반 백엔드 서버 설계부터 Python·FastAPI를 활용한 AI 파이프라인 연동까지, 서버 전반을 직접 구현해온 개발자입니다. 산업용 로봇 이상 탐지, AI 회의 보조, AI 기반 협업형 여행 관리 플랫폼 등 다양한 도메인의 프로젝트를 개발했고, 웹 서비스 2개를 배포했습니다.
            </p>
            <p className={styles.bio} style={{ marginTop: '12px' }}>
              광운대학교 정보융합학부를 졸업했으며, 여러 학회·전시 참여와 실프로젝트를 통해 실무에 가까운 경험을 쌓아왔습니다. 2026년에는 LG AI연구원이 주관하는 LG Aimers 9기(Phase 1·2)를 수료했습니다.
            </p>

            <div className={styles.stats}>
              {STATS.map((s) => (
                <div key={s.label} className={styles.stat}>
                  <span className={styles.statNum}>{s.number}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.imageWrap}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .65, delay: .1 }}
          >
          <img
            src={`${import.meta.env.BASE_URL}profile.png`}
            alt="김나운 프로필 사진"
            className={styles.profileImg}
          />
          </motion.div>
        </div>

        {/* 학력 */}
        <motion.div
          className={styles.block}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .5 }}
        >
          <h3 className={styles.blockTitle}>학력</h3>
          <div className={styles.eduList}>
            {EDUCATION.map((e) => (
              <div key={e.school} className={styles.eduItem}>
                <div className={styles.eduLeft}>
                  <span className={styles.eduSchool}>{e.school}</span>
                  <span className={styles.eduMajor}>{e.major} · {e.degree}</span>
                </div>
                <span className={styles.eduPeriod}>{e.period}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 교육이수 */}
        <motion.div
          className={styles.block}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .5, delay: .05 }}
        >
          <h3 className={styles.blockTitle}>교육이수</h3>
          <div className={styles.eduList}>
            <div className={styles.eduItem}>
              <div className={styles.eduLeft}>
                <span className={styles.eduSchool}>(주)LG경영개발원 AI연구원 — LG Aimers 9기</span>
                <span className={styles.eduMajor}>Phase 1&amp;2 · 연구·R&amp;D(AI) · 고용노동부 청년 일경험 지원사업(ESG지원형) · 11주</span>
              </div>
              <span className={styles.eduPeriod}>2026.06 — 2026.09</span>
            </div>
            <div className={styles.eduItem}>
              <div className={styles.eduLeft}>
                <span className={styles.eduSchool}>이젠아카데미DX교육센터</span>
                <span className={styles.eduMajor}>백엔드 웹개발자 부트캠프 (Java · Python · AI챗봇) · 900H</span>
              </div>
              <span className={styles.eduPeriod}>2025.06 — 2025.12</span>
            </div>
          </div>
        </motion.div>

        {/* 수상 & 어학 */}
        <div className={styles.bottomGrid}>
          <motion.div
            className={styles.block}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .5, delay: .05 }}
          >
            <h3 className={styles.blockTitle}>수상</h3>
            {AWARDS.map((a) => (
              <div key={a.title} className={styles.awardItem}>
                <div className={styles.awardBadge}>🏆</div>
                <div>
                  <p className={styles.awardTitle}>{a.title}</p>
                  <p className={styles.awardMeta}>{a.org} · {a.date}</p>
                  <p className={styles.awardDesc}>{a.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            className={styles.block}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .5, delay: .1 }}
          >
            <h3 className={styles.blockTitle}>어학</h3>
            <div className={styles.langItem}>
              <div className={styles.langInfo}>
                <span className={styles.langName}>영어 — OPIc</span>
                <span className={styles.langScore}>IM2</span>
              </div>
              <div className={styles.langBar}>
                <div className={styles.langFill} style={{ width: '62%' }} />
              </div>
              <p className={styles.langNote}>Intermediate Mid 2 수준</p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
