/* ==========================================================================
   청주대학교 스포츠재활학과 운동과학연구실 (MSLab) 단일 데이터 원천 (data.js)
   ==========================================================================
   [20초 업데이트 가이드]
   1. 새 논문 추가: 아래 `publications` 배열 맨 위에 아래 템플릿을 복사해 넣으세요.
      (연도 필터, 등재 배지, 저자 필터, 통계 숫자, 연구 트랙 연동, APA/BibTeX 인용이 자동 반영됩니다.)
      {
        id: "2026-new-id",
        era: "mslab",                  // "mslab" (2018~) | "prior" (2010~2017)
        year: 2026,
        index: "intl",                 // "intl" (국제 저널) | "kci" (국내 KCI) | "invited" (초청 기고)
        title: "Paper Title",
        authors: "DaHoon Park, Yushin Kim",
        memberIds: ["park-dahoon", "kim-yushin"],
        journal: "Journal Name",
        journalEn: "",                 // 국내 학술지일 때 영문 모드 표시명
        volume: "10", issue: "1", pages: "1-10",
        doi: "10.xxxx/xxxxx",
        tracks: ["synergy"],           // "synergy" | "tini" | "biomechanics" | "digital"
        featured: false
      }
   2. 새 소식 추가: `news` 배열 맨 위에 객체 1건 추가.
   3. 새 과제 추가: `grants` 배열 맨 위에 객체 1건 추가.
   ========================================================================== */

window.MSLAB_DATA = {
  site: {
    name: {
      ko: "운동과학연구실 (MSLab)",
      en: "Movement Science Lab (MSLab)"
    },
    title: {
      ko: "청주대학교 스포츠재활학과 운동과학연구실 (MSLab)",
      en: "Movement Science Lab (MSLab), Cheongju University"
    },
    description: {
      ko: "청주대학교 보건의료과학대학 스포츠재활학과 운동과학연구실(Movement Science Lab, MSLab) 공식 웹사이트. 자세 조절, 근육시너지, 경피 전기신경억제(TINI), 3차원 생체역학 연구.",
      en: "Official website of Movement Science Lab (MSLab), Department of Sports Rehabilitation, Cheongju University. Research in postural control, muscle synergy, TINI, and 3D biomechanics."
    },
    dept: {
      ko: "청주대학교 보건의료과학대학 스포츠재활학과",
      en: "Department of Sports Rehabilitation, Cheongju University"
    },
    established: 2018,
    priorTotalCount: 32,
    email: "kimy@cju.ac.kr",
    phone: "043-229-7868",
    office: {
      ko: "교수연구동(10동) 115호",
      en: "Room 115, Faculty Bldg. (Bldg. 10)"
    },
    labRoom: {
      ko: "보건의료과학대학(08동) 이전 예정 (임시 공간 운영 중, 방문 전 사전 문의)",
      en: "Relocating to Bldg. 08, College of Health Sciences (Temporary space in operation; email before visit)"
    },
    deptOffice: {
      ko: "보건의료과학대학(08동) 121호 (043-229-8624)",
      en: "Room 121, College of Health & Medical Sciences (Bldg. 08), 043-229-8624"
    },
    address: {
      ko: "충청북도 청주시 청원구 대성로 298 (내덕동), 청주대학교",
      en: "298 Daeseong-ro, Cheongwon-gu, Cheongju, Republic of Korea"
    },
    mapNaverUrl: "https://map.naver.com/p/search/%EC%B2%AD%EC%A3%BC%EB%8C%80%ED%95%99%EA%B5%90",
    mapKakaoUrl: "https://map.kakao.com/?q=%EC%B2%AD%EC%A3%BC%EB%8C%80%ED%95%99%EA%B5%90"
  },

  /* ========================================================================
     최신 소식 (News & Highlights, 7건, 최신순)
     ======================================================================== */
  news: [
    {
      id: "news-2026-cho-nrf",
      date: "2026.09",
      category: { ko: "과제선정", en: "Grant" },
      catKey: "grant",
      title: {
        ko: "조민석 석사과정, 2026 한국연구재단(NRF) 석사과정생 연구장려금 선정",
        en: "Minseok Cho selected for 2026 NRF Master's Student Research Grant"
      },
      summary: {
        ko: "근육시너지 분석과 CNN을 활용한 노인의 낙상 위험도 예측 연구 (2026.09~2027.08)",
        en: "Fall-risk prediction in older adults using muscle synergy analysis and CNN (2026-2027)."
      },
      link: "#projects",
      action: { type: "openProjects", cat: "student", projectId: "grant-2026-nrf-ms-cho" }
    },
    {
      id: "news-2026-kasrat-cert",
      date: "2026.09",
      period: "2026.09 ~ 2031.08",
      category: { ko: "교육인증", en: "Accreditation" },
      catKey: "accreditation",
      title: {
        ko: "청주대 스포츠재활학과, (사)대한스포츠재활사협회(KASRaT) 교육인증 학과 선정",
        en: "Dept. of Sports Rehabilitation accredited by KASRaT (2026 - 2031)"
      },
      summary: {
        ko: "인증기간 2026.09~2031.08, 졸업 시 스포츠재활사 자격시험 응시 연계",
        en: "Certified Sept 2026 - Aug 2031, granting graduates eligibility for the Sport Rehabilitator exam."
      },
      link: "#contact"
    },
    {
      id: "news-2026-kdca",
      date: "2026.01",
      category: { ko: "국가용역", en: "National Project" },
      catKey: "grant",
      title: {
        ko: "질병관리청 국민건강영양조사 신체활동량 측정조사 운영 3년 연속 주관 (2024~2026)",
        en: "Selected 3 consecutive years by KDCA for KNHANES physical activity monitoring"
      },
      summary: {
        ko: "제9기 3차년도(2024) ~ 제10기 2차년도(2026) 신체활동량 측정조사 운영 및 질 관리",
        en: "Leading national physical activity data operations and quality control (2024 - 2026)."
      },
      link: "#projects",
      action: { type: "openProjects", cat: "public", projectId: "grant-2024-kdca-knhanes" }
    },
    {
      id: "news-2026-pubs",
      date: "2026",
      category: { ko: "학술논문", en: "Publication" },
      catKey: "paper",
      title: {
        ko: "스쿼트 근육 협응 비교(JAB) 및 자세조절 방법론 고찰(AOSPT) 2편 게재",
        en: "Two 2026 papers published in Journal of Applied Biomechanics and AOSPT"
      },
      summary: {
        ko: "숙련도별 스쿼트 근육시너지 비교와 지지면 이동 근전도 연구 방법론 체계적 고찰 발표",
        en: "Published squat coordination analysis in JAB and perturbation EMG methodology review in AOSPT."
      },
      link: "#publications",
      action: { type: "filterYear", value: "2026" }
    },
    {
      id: "news-2025-nrf-dual",
      date: "2025.09",
      category: { ko: "과제선정", en: "Grants" },
      catKey: "grant",
      title: {
        ko: "한국연구재단(NRF) 핵심연구(유형A) 및 박사과정생 연구장려금 동시 선정",
        en: "Simultaneous NRF Core Research Grant & Ph.D. Research Fellowship Awarded"
      },
      summary: {
        ko: "김유신 교수 낙상저항력 예측모델(3년) 및 박다훈 박사과정 비예측적 균형상실 연구(2년) 선정",
        en: "Prof. Yushin Kim (3-year Core Research) and DaHoon Park (2-year Ph.D. Fellowship)."
      },
      link: "#projects",
      action: { type: "openProjects", cat: "national", projectId: "grant-2025-nrf-core" }
    },
    {
      id: "news-2025-pubs",
      date: "2025",
      category: { ko: "학술논문", en: "Publication" },
      catKey: "paper",
      title: {
        ko: "Human Movement Science, 미국 NIH 공동연구 등 2025년 논문 5편 발표",
        en: "Five peer-reviewed 2025 articles including HMS and NIH collaboration"
      },
      summary: {
        ko: "Frontiers in Rehabilitation Sciences(NIH 공동연구), 연구원 전원 참여 수동운반장비 생체역학 등",
        en: "Covers squat synergy variability, pediatric gait with NIH, and full-lab occupational ergonomics."
      },
      link: "#publications",
      action: { type: "filterYear", value: "2025" }
    },
    {
      id: "news-2024-ksspt",
      date: "2024.11",
      category: { ko: "학술수상", en: "Awards" },
      catKey: "award",
      title: {
        ko: "대한스포츠물리치료학회 학술대회 대상, 최우수상, 우수상 동시 수상",
        en: "Triple Awards (Grand Prize, Top Excellence & Excellence) at 2024 KSSPT"
      },
      summary: {
        ko: "대상(육지연, 박다훈, 김유신), 최우수상(김종철), 우수상(박다훈, 김유신) 동시 수상",
        en: "Grand Prize (J. Yuk et al.), Top Excellence (J. Kim), and Excellence (D. Park et al.)."
      },
      link: "#publications",
      action: { type: "openTab", value: "patents" }
    }
  ],

  /* ========================================================================
     4대 연구 분야 (Research Tracks + 실제 출판 데이터 표 + 원본 그림)
     ======================================================================== */
  researchTracks: [
    {
      id: "synergy",
      title: {
        ko: "자세동요 및 근육시너지 분석",
        en: "Postural Perturbation & Muscle Synergy"
      },
      enSubtitle: "Postural Perturbation & Muscle Synergy",
      cardFigure: {
        mediaId: "study-synergy-clusters",
        src: "assets/study-synergy-clusters.webp",
        width: 1140,
        height: 1280,
        fit: "cover-top",
        bg: "#ffffff",
        alt: {
          ko: "백스쿼트 5종 근육시너지 클러스터 활성 곡선 및 근육 가중치",
          en: "Five back-squat muscle synergy cluster activation curves and weights"
        },
        caption: {
          ko: "Eom, Park & Kim (2024), AOSPT",
          en: "Eom, Park & Kim (2024), AOSPT"
        }
      },
      desc: {
        ko: "예기치 않은 지지면 이동, 보행, 스쿼트 과제에서 다수의 근육이 협응하는 패턴을 비음수 행렬 분해(NMF) 기반 근육시너지로 정량화하고, 숙련도 및 신경계 손상에 따른 조절 전략의 차이를 분석합니다.",
        en: "Quantifies multi-muscle coordination modules using Non-negative Matrix Factorization (NMF) during unexpected surface translations, gait, and squatting across proficiency levels and neurological conditions."
      },
      evidence: {
        ko: "백스쿼트 주동 협응 시너지 발현율 숙련자 77.8% vs 비숙련자 25.0%(p = 0.029), 성인 스쿼트 1인당 평균 3.3 ± 0.4개 모듈(6종 군집) 및 지지면 이동 EMG 20편 체계적 고찰",
        en: "Primary squat synergy prevalence 77.8% in trained vs. 25.0% in untrained adults (p = 0.029); 3.3 ± 0.4 modules per person (6 clusters) and 20-study perturbation EMG review."
      },
      metrics: [
        {
          value: "77.8% vs 25.0%",
          label: { ko: "숙련자 vs 비숙련자 백스쿼트 주동 협응 시너지 발현율 (p = 0.029)", en: "Trained vs. Untrained Primary Back-Squat Synergy (p = 0.029)" }
        },
        {
          value: { ko: "3.3 ± 0.4개", en: "3.3 ± 0.4" },
          label: { ko: "성인 스쿼트 1인당 근육시너지 모듈 (n = 16, 6종 군집)", en: "Squat Synergy Modules per Adult (n = 16, 6 Clusters)" }
        }
      ],
      studyDataTable: [
        {
          study: "Eom, Park & Kim (2024), AOSPT",
          sample: { ko: "남성 n = 17 (숙련 9 vs 비숙련 8), 백스쿼트", en: "17 males (9 trained vs. 8 untrained), back squat" },
          finding: { ko: "Cluster 3 주동 협응 발현율 숙련자 77.8% vs 비숙련자 25.0% (z = 2.176, p = 0.029)", en: "Cluster 3 primary synergy prevalence 77.8% vs. 25.0% (z = 2.176, p = 0.029)" }
        },
        {
          study: "Kim (2025), Human Movement Science",
          sample: { ko: "성인 n = 16, 스쿼트 20회 반복", en: "16 adults, 20 repeated squat trials" },
          finding: { ko: "평균 3.3 ± 0.4개 시너지, 6종 군집 도출 (체간-하지 핵심 모듈 보편 발현)", en: "Mean 3.3 ± 0.4 synergies across 6 clusters with universal trunk-leg modules" }
        },
        {
          study: "Kim (2026), AOSPT",
          sample: { ko: "지지면 이동 EMG 118편 스크리닝 → 20편 고찰", en: "118 perturbation EMG studies screened → 20 reviewed" },
          finding: { ko: "플랫폼 이동 프로파일 및 NMF 분석 파라미터 표준화 필요성 규명", en: "Established need to standardize perturbation waveforms and NMF parameters" }
        }
      ],
      figures: [
        {
          mediaId: "study-synergy-clusters",
          src: "assets/study-synergy-clusters.webp",
          width: 1140,
          height: 1280,
          fit: "contain",
          bg: "#ffffff",
          title: {
            ko: "백스쿼트 5종 근육시너지 클러스터 활성 곡선 및 근육 가중치",
            en: "Five Back-Squat Muscle Synergy Cluster Activations & Weights"
          },
          caption: {
            ko: "출처: Eom, Park & Kim (2024), AOSPT 20(1):91-102. 클릭하면 크게 확인하실 수 있습니다.",
            en: "Source: Eom, Park & Kim (2024), AOSPT 20(1):91-102. Click to enlarge."
          }
        }
      ],
      protocol: {
        ko: "16채널 무선 표면근전도(1,000 Hz)와 자세교란 플랫폼을 동기화하여 지지면 이동, 보행, 스쿼트 과제 중 다근육 근활성 행렬을 수집하고 비음수 행렬 분해(NMF)를 적용합니다. 시너지 모듈 수(VAF 기준), 군집 유사도, 시행 간 변이성을 산출하여 숙련자와 신경계 손상군의 운동조절 전략을 규명합니다.",
        en: "Synchronizes 16-channel wireless EMG (1,000 Hz) with a motorized perturbation platform and applies Non-negative Matrix Factorization (NMF) across surface translation, gait, and squatting to evaluate motor modules, cluster stability, and trial-to-trial variability."
      },
      tags: [
        { ko: "자세동요 (Perturbation)", en: "Perturbation" },
        { ko: "근육시너지 (NMF)", en: "Muscle Synergy (NMF)" },
        { ko: "무선 근전도", en: "Wireless EMG" }
      ],
      equipmentIds: ["emg-delsys", "perturbation", "optitrack", "amti"],
      projectIds: ["grant-2025-nrf-core", "grant-2025-nrf-phd-park", "grant-2026-nrf-ms-cho", "grant-2024-nrf-ms-yuk"],
      featuredPubIds: ["2026-kim-jab", "2026-kim-aospt", "2025-kim-humov"]
    },
    {
      id: "tini",
      title: {
        ko: "경피 전기신경억제 및 감각 기반 중재",
        en: "Electrical Nerve Inhibition & Sensory Modulation"
      },
      enSubtitle: "Transcutaneous Electrical Nerve Inhibition (TINI)",
      cardFigure: {
        mediaId: "study-tini-ppt",
        src: "assets/study-tini-ppt.webp",
        width: 1200,
        height: 692,
        fit: "contain",
        bg: "#ffffff",
        alt: {
          ko: "경골신경 TINI vs TENS 4부위 압통 역치 변화 그래프",
          en: "Pressure pain threshold changes across four sites for TINI vs. TENS"
        },
        caption: {
          ko: "Park & Kim (2023), Scientific Reports (CC BY 4.0)",
          en: "Park & Kim (2023), Scientific Reports (CC BY 4.0)"
        }
      },
      desc: {
        ko: "킬로헤르츠 대역 간섭전류를 이용한 경피 전기신경억제(TINI)를 통해 통증 완화, 불수의적 근긴장 억제, 보행 보조 로봇 연계 및 말초 감각 피드백의 운동조절 기전을 연구합니다.",
        en: "Investigates kilohertz interferential current nerve inhibition (TINI) for hypoalgesia, spasticity reduction, robotic gait-assist integration, and peripheral sensory modulation."
      },
      evidence: {
        ko: "31명 교차실험에서 TINI 자극 불편감 VAS 3.81 vs TENS 5.18(p = 0.014), 압통 역치 최대 +14.7% 상승 및 30분 유지(이상반응 0건), 보행 로봇 결합 시 발등굽힘 유의 증가",
        en: "In a 31-adult crossover trial, TINI discomfort VAS was 3.81 vs. 5.18 for TENS (p = 0.014), elevating PPT up to +14.7% through 30 min post-test (0 adverse events)."
      },
      metrics: [
        {
          value: "VAS 3.81 vs 5.18",
          label: { ko: "TINI가 기존 TENS 대비 자극 불편감 유의 감소 (n = 31, p = 0.014)", en: "Lower Discomfort VAS vs. TENS (n = 31, p = 0.014)" }
        },
        {
          value: { ko: "+14.7% / 30분", en: "+14.7% / 30 min" },
          label: { ko: "TINI 압통 역치(PPT) 유의 상승 및 30분 유지 (이상반응 0건)", en: "PPT Elevation Maintained 30 min Post-Test (0 Adverse Events)" }
        }
      ],
      studyDataTable: [
        {
          study: "Park & Kim (2023), Scientific Reports",
          sample: { ko: "성인 n = 31 교차실험, 경골신경 TINI vs TENS 20분", en: "31-adult crossover, 20 min tibial-nerve TINI vs. TENS" },
          finding: { ko: "불편감 VAS 3.81 ± 0.45 vs 5.18 ± 0.39 (p = 0.014), 엄지(+8.57%, p = 0.014) 및 새끼발가락(+14.65%, p = 0.025) PPT 상승, ICC 0.80~0.99, 이상반응 0건", en: "Discomfort VAS 3.81 ± 0.45 vs. 5.18 ± 0.39 (p = 0.014), PPT +8.57% great toe (p = 0.014) & +14.65% 5th toe (p = 0.025), ICC 0.80-0.99, 0 adverse events" }
        },
        {
          study: "Kim & Cohen (2023), Gait & Posture",
          sample: { ko: "성인 n = 11, 공압 발목로봇 + 경골신경 TINI", en: "11 adults, pneumatic ankle robot + tibial-nerve TINI" },
          finding: { ko: "전유각기(보행주기 51~61%) 발목 발등굽힘 유의 증가 (p < 0.05), 로봇 단독은 비유의", en: "Significant pre-swing (51-61% gait cycle) ankle dorsiflexion increase (p < 0.05); robot alone non-significant" }
        },
        {
          study: "Kim et al. (2019), J. Neural Engineering",
          sample: { ko: "경피 고주파 간섭전류 말초신경 억제 검증", en: "Kilohertz interferential transcutaneous nerve block" },
          finding: { ko: "비침습 표면전극 기반 심부 말초신경 전도 억제 가능성 실증", en: "Demonstrated non-invasive peripheral nerve conduction inhibition via surface electrodes" }
        }
      ],
      figures: [
        {
          mediaId: "study-tini-ppt",
          src: "assets/study-tini-ppt.webp",
          width: 1200,
          height: 692,
          fit: "contain",
          bg: "#ffffff",
          title: {
            ko: "TINI vs TENS 4부위 압통 역치(PPT) 시계열 변화",
            en: "TINI vs. TENS Pressure Pain Threshold (PPT) Across Four Sites"
          },
          caption: {
            ko: "출처: Park & Kim (2023), Scientific Reports 13:8644 (CC BY 4.0). 클릭하면 크게 확인하실 수 있습니다.",
            en: "Source: Park & Kim (2023), Scientific Reports 13:8644 (CC BY 4.0). Click to enlarge."
          }
        },
        {
          mediaId: "study-tini-vas",
          src: "assets/study-tini-vas.webp",
          width: 1200,
          height: 477,
          fit: "contain",
          bg: "#ffffff",
          title: {
            ko: "TINI vs 기존 TENS 자극 불편감(VAS) 비교",
            en: "Stimulation Discomfort (VAS) Comparison: TINI vs. TENS"
          },
          caption: {
            ko: "출처: Park & Kim (2023), Scientific Reports 13:8644 (CC BY 4.0). 클릭하면 크게 확인하실 수 있습니다.",
            en: "Source: Park & Kim (2023), Scientific Reports 13:8644 (CC BY 4.0). Click to enlarge."
          }
        }
      ],
      protocol: {
        ko: "킬로헤르츠 대역 간섭전류(TINI)를 말초신경 주행 부위에 비침습적으로 인가하여 압통 역치(PPT), 촉각 역치(Von Frey), 자극 불편감(VAS), 표면근전도 및 보행 보조 로봇 연계 시 관절 각도 변화를 정량 평가합니다.",
        en: "Applies non-invasive kilohertz interferential current over peripheral nerves while measuring pressure pain threshold (PPT), Von Frey cutaneous sensitivity, VAS discomfort, surface EMG, and robotic ankle dorsiflexion kinematics."
      },
      tags: [
        { ko: "전기신경억제 (TINI)", en: "TINI" },
        { ko: "통증 및 경직 완화", en: "Pain & Spasticity" },
        { ko: "보행 보조 로봇", en: "Robotic Gait Assist" }
      ],
      equipmentIds: ["vonfrey", "emg-delsys", "optitrack"],
      projectIds: ["grant-2021-nrf-tini", "grant-2024-nrf-ms-kim", "grant-2018-nrf"],
      featuredPubIds: ["2023-park-scirep", "2023-kim-gaitpost", "2019-kim-jne"]
    },
    {
      id: "biomechanics",
      title: {
        ko: "3차원 생체역학 및 산업, 스포츠 동작 분석",
        en: "3D Biomechanics & Applied Movement Analysis"
      },
      enSubtitle: "3D Biomechanics & Kinematics",
      cardFigure: {
        mediaId: "wf-03-visual3d",
        src: "assets/wf-03-visual3d.jpg",
        width: 1280,
        height: 785,
        fit: "contain",
        bg: "#0a1019",
        alt: {
          ko: "Visual3D v6 6-DOF 전신 골격 및 역동역학 모델링 화면",
          en: "Visual3D v6 6-DOF full-body skeletal and inverse dynamics modeling"
        },
        caption: {
          ko: "Visual3D v6 6-DOF / Cho et al. (2025), AOSPT",
          en: "Visual3D v6 6-DOF / Cho et al. (2025), AOSPT"
        }
      },
      desc: {
        ko: "14대 광학식 모션캡처 카메라, AMTI 지면반력기 2대 및 Visual3D 역동역학 분석을 통해 스쿼트, 뇌성마비 아동 보행, 산업 현장 수동운반장비 작업의 관절 각도와 근부하를 정량 비교합니다.",
        en: "Evaluates 3D joint kinematics, inverse dynamics kinetics, and muscular load in squatting, clinical gait, and ergonomic manual-handling tasks using 14-camera OptiTrack, 2 AMTI force plates, and Visual3D."
      },
      evidence: {
        ko: "28명 대상 개선형 수동운반장비 흉추 척추기립근(T7 ES) 근부하 -12.6%(p = 0.002) 및 당기기 가자미근 감소(p < 0.01), 뇌성마비 아동 20% 체중지지 보행편차지수(GDI) 개선",
        en: "12.6% lower thoracic erector spinae load (p = 0.002) and lower soleus load (p < 0.01) across 28 adults; 20% BWS improved Gait Deviation Index in pediatric cerebral palsy."
      },
      metrics: [
        {
          value: "-12.6% T7 ES",
          label: { ko: "개선형 수동운반장비 흉추 척추기립근 근부하 감소 (n = 28, p = 0.002)", en: "Thoracic Erector Spinae Load Reduction (n = 28, p = 0.002)" }
        },
        {
          value: "0.94 vs 1.26",
          label: { ko: "당기기 가자미근 근부하(%RVC) 감소 (p < 0.01), 뇌성마비 20% BWS 개선", en: "Soleus Pulling Load %RVC (p < 0.01) & CP 20% BWS GDI Gain" }
        }
      ],
      studyDataTable: [
        {
          study: "Cho et al. (2025), AOSPT",
          sample: { ko: "성인 n = 28 (20 kg 하중, 밀기, 당기기, 들기)", en: "28 adults (20 kg load, pushing, pulling, lifting)" },
          finding: { ko: "개선형 긴 손잡이 적용 시 흉추 척추기립근(T7 ES) 2.41 vs 2.76 %RVC (-12.6%, p = 0.002), 당기기 가자미근 0.94 vs 1.26 %RVC (p < 0.01)", en: "Extended handle lowered T7 ES to 2.41 vs. 2.76 %RVC (-12.6%, p = 0.002) and pulling soleus to 0.94 vs. 1.26 %RVC (p < 0.01)" }
        },
        {
          study: "Banerjee, Kim et al. (2025), Frontiers",
          sample: { ko: "편측 뇌성마비 아동 n = 8 vs 정형발달 n = 10", en: "8 children with unilateral CP vs. 10 typically developing" },
          finding: { ko: "20% 체중지지(BWS)에서 뇌성마비 아동 우세측 보행편차지수(GDI) 개선 및 EEG 베타 활성 상호작용 확인", en: "20% body-weight support improved dominant-limb Gait Deviation Index (GDI) and EEG beta modulation" }
        },
        {
          study: "Kim (2024), AOSPT",
          sample: { ko: "스쿼트 숙련도별 운동학, 운동역학 분석", en: "Squat kinematic and kinetic analysis by proficiency" },
          finding: { ko: "숙련도 차이에 따른 관절가동범위, 모멘트 및 근활성 패턴 규명", en: "Characterized joint ROM, moments, and muscle activation differences by skill level" }
        }
      ],
      figures: [
        {
          mediaId: "wf-03-visual3d",
          src: "assets/wf-03-visual3d.jpg",
          width: 1280,
          height: 785,
          fit: "contain",
          bg: "#0a1019",
          title: {
            ko: "Visual3D v6 6-DOF 전신 골격 및 역동역학 모델링",
            en: "Visual3D v6 6-DOF Full-Body Skeletal & Inverse Dynamics"
          },
          caption: {
            ko: "6자유도 관절 각도 및 모멘트 연산 화면. 클릭하면 크게 확인하실 수 있습니다.",
            en: "6-DOF joint kinematics and inverse dynamics interface. Click to enlarge."
          }
        },
        {
          mediaId: "study-ankle-robot",
          src: "assets/study-ankle-robot.webp",
          width: 1100,
          height: 828,
          fit: "cover",
          bg: "#ffffff",
          title: {
            ko: "웨어러블 공압 발목 보조 로봇 및 FSR 족저압 깔창 실물",
            en: "Wearable Pneumatic Ankle-Assist Robot & FSR Insole"
          },
          caption: {
            ko: "출처: Kim & Cohen (2023), Gait & Posture 연구실 자체 촬영 실물. 클릭하면 크게 확인하실 수 있습니다.",
            en: "Source: Lab hardware photo for Kim & Cohen (2023), Gait & Posture. Click to enlarge."
          }
        }
      ],
      protocol: {
        ko: "전신 반사 마커와 14대 적외선 모션캡처 카메라(OptiTrack Prime 13), 바닥 매립형 AMTI 지면반력기 2대로 3차원 관절 궤적과 지면반력을 수집하고, Visual3D 역동역학 모델과 무선 초음파, 근전도를 통합하여 분석합니다.",
        en: "Collects full-body 3D marker trajectories via 14 OptiTrack Prime 13 cameras and ground reaction forces via 2 floor-embedded AMTI force plates, integrating Visual3D inverse dynamics with EMG and ultrasound."
      },
      tags: [
        { ko: "OptiTrack 3D", en: "OptiTrack 3D" },
        { ko: "Visual3D 역동역학", en: "Visual3D Dynamics" },
        { ko: "작업 생체역학", en: "Occupational Ergonomics" }
      ],
      equipmentIds: ["optitrack", "amti", "emg-delsys", "sonon"],
      projectIds: ["grant-2025-barup", "grant-2026-boardingpass", "grant-2021-keit"],
      featuredPubIds: ["2025-cho-aospt-mhe", "2025-banerjee-fresc", "2024-eom-aospt"]
    },
    {
      id: "digital",
      title: {
        ko: "스마트 기기 및 지역사회 데이터 기반 재활",
        en: "Digital & Community Data-Driven Rehabilitation"
      },
      enSubtitle: "Digital & Community Rehabilitation",
      cardFigure: {
        mediaId: "study-knhanes-actigraph",
        src: "assets/study-knhanes-actigraph.webp",
        width: 1080,
        height: 592,
        fit: "cover-center",
        bg: "#ffffff",
        alt: {
          ko: "질병관리청 국민건강영양조사 ActiGraph 허리 가속도계 표준 착용",
          en: "KDCA KNHANES waist-worn ActiGraph accelerometer protocol"
        },
        caption: {
          ko: "질병관리청 국민건강영양조사(KNHANES) / Park & Hong (2024)",
          en: "KDCA KNHANES Monitoring / Park & Hong (2024)"
        }
      },
      desc: {
        ko: "스마트폰 단일 카메라 기반 관절 가동범위 추정, 스마트워치 가정 재활, 치매 디지털치료제 및 근전도 국가 R&D 동향, 질병관리청 국민건강영양조사 신체활동량 측정조사 운영 연구를 수행합니다.",
        en: "Explores smartphone single-camera ROM estimation, wearable home rehab, digital therapeutics R&D mapping, and KDCA KNHANES national physical activity monitoring."
      },
      evidence: {
        ko: "단일 스마트폰 6방향 경부 ROM 추정 R² = 0.75~0.85(RMSE 4.4~5.9°), 국내 근전도(271건) 및 치매 디지털치료제(34건) 국가 R&D 분석, 스마트워치 가정 재활 99.9% 분류 정확도",
        en: "Single-smartphone 6-direction cervical ROM R² = 0.75-0.85 (RMSE 4.4-5.9°); national R&D mapping of 271 EMG and 34 dementia DTx grants; 99.9% wearable rehab accuracy."
      },
      metrics: [
        {
          value: "R² = 0.75~0.85",
          label: { ko: "단일 스마트폰 6방향 경부 ROM 추정 타당도 (n = 15, RMSE 4.4~5.9°)", en: "Single-Smartphone 6-Way Cervical ROM Validity (n = 15, RMSE 4.4-5.9°)" }
        },
        {
          value: { ko: "271건 / 34건", en: "271 / 34 Grants" },
          label: { ko: "국내 근전도(271건) 및 치매 디지털치료제(34건) 국가 R&D 분석", en: "Korean National R&D Mapped: EMG (271) & Dementia DTx (34)" }
        }
      ],
      studyDataTable: [
        {
          study: "Park & Hong (2024), AOSPT",
          sample: { ko: "남성 n = 15, 단일 스마트폰 카메라 vs OptiTrack 14대", en: "15 males, single smartphone camera vs. 14-cam OptiTrack" },
          finding: { ko: "6방향 경부 ROM 추정 Adjusted R² = 0.747~0.851, RMSE = 4.43~5.85° (전 방향 p < 0.01)", en: "6-direction cervical ROM Adjusted R² = 0.747-0.851, RMSE = 4.43-5.85° (all p < 0.01)" }
        },
        {
          study: "Kim (2025), AOSPT",
          sample: { ko: "2020~2024 국내 근전도 국가 R&D 2,095건 → 271건", en: "2020-2024 Korean EMG R&D: 2,095 screened → 271 analyzed" },
          finding: { ko: "과기정통부, 대학 중심 연구 분포 및 생체신호 센싱, 재활 중재 융합 동향 도출", en: "Mapped MSIT/university funding distribution and biosignal-rehab convergence trends" }
        },
        {
          study: "Yoon & Kim (2023), KJCG",
          sample: { ko: "2010~2022 치매 디지털치료제 국가 R&D 34건", en: "2010-2022 national dementia digital therapeutics R&D (34 projects)" },
          finding: { ko: "과기정통부 28건(237억 원) 중심 VR, AI 편중 및 임상 근거 강화 과제 제시", en: "Identified VR/AI concentration across 28 MSIT grants (23.7B KRW) and clinical validation gaps" }
        },
        {
          study: "Chae, Kim et al. (2020), JMIR mHealth",
          sample: { ko: "스마트워치 IMU + CNN 가정 재활 동작 인식", en: "Smartwatch IMU + CNN home-rehab exercise recognition" },
          finding: { ko: "가속도+자이로 조합 99.9% (가속도 단독 98.1%) 분류 정확도 달성", en: "Achieved 99.9% classification accuracy with accel+gyro (98.1% accel-only)" }
        }
      ],
      figures: [
        {
          mediaId: "study-knhanes-actigraph",
          src: "assets/study-knhanes-actigraph.webp",
          width: 1080,
          height: 592,
          fit: "contain",
          bg: "#ffffff",
          title: {
            ko: "질병관리청 국민건강영양조사 ActiGraph 허리 가속도계 표준 착용",
            en: "KDCA KNHANES Standard Waist-Worn ActiGraph Protocol"
          },
          caption: {
            ko: "청주대학교 운동과학연구실 3년 연속 주관(2024~2026) 신체활동량 측정조사 표준 착용 안내. 클릭하면 크게 확인하실 수 있습니다.",
            en: "Standard protocol for KDCA KNHANES physical activity monitoring led by MSLab (2024-2026). Click to enlarge."
          }
        }
      ],
      protocol: {
        ko: "고가 실험실 장비 없이 임상과 가정에서 활용 가능한 컴퓨터비전 관절 추적, 웨어러블 머신러닝 홈트레이닝 평가, 국가 R&D 과제 데이터 분석 및 질병관리청, 국립재활원 연계 지역사회 신체활동 조사를 수행합니다.",
        en: "Develops accessible computer-vision ROM tracking, wearable ML home rehabilitation evaluation, national R&D trend mapping, and KDCA/NRC community physical activity programs."
      },
      tags: [
        { ko: "스마트폰 동작평가", en: "Smartphone ROM" },
        { ko: "디지털치료제 R&D", en: "Digital Therapeutics R&D" },
        { ko: "국민건강영양조사", en: "KNHANES Activity" }
      ],
      equipmentIds: ["sonon", "optitrack", "emg-delsys"],
      projectIds: ["grant-2024-kdca-knhanes", "grant-2023-nrf-mckenzie", "grant-2021-nrc", "grant-2020-nrf-spine"],
      featuredPubIds: ["2025-kim-emg-rd", "2024-park-aospt-ai", "2023-yoon-kjcg"]
    }
  ],

  /* ========================================================================
     지도교수 (Principal Investigator)
     ======================================================================== */
  pi: {
    id: "kim-yushin",
    photo: "assets/prof-kim-yushin.jpg",
    photoAlt: {
      ko: "김유신 지도교수 공식 프로필 사진",
      en: "Official portrait of Prof. Yushin Kim"
    },
    name: { ko: "김유신 교수", en: "Yushin Kim, PT, Ph.D." },
    enSubtitle: "Yushin Kim, PT, Ph.D.",
    affiliation: {
      ko: "청주대학교 보건의료과학대학 스포츠재활학과 부교수, 운동과학연구실 지도교수",
      en: "Associate Professor, Dept. of Sports Rehabilitation, Cheongju University (PI, MSLab)"
    },
    credentials: [
      { ko: "미국 NIH Associate Investigator", en: "NIH Associate Investigator" },
      { ko: "KAIST Post-Doc", en: "KAIST Post-Doc" },
      { ko: "고려대 이학박사", en: "Ph.D., Korea University" },
      { ko: "KASRaT 수석부회장", en: "SVP, KASRaT" }
    ],
    orcid: "0000-0002-2003-5740",
    links: [
      { label: "ORCID", url: "https://orcid.org/0000-0002-2003-5740" },
      { label: "OpenAlex", url: "https://openalex.org/A5036952838" },
      {
        label: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/?term=Kim+Yushin%5BAuthor%5D+AND+%28Cheongju%5BAffiliation%5D+OR+Bulea%5BAuthor%5D+OR+Damiano%5BAuthor%5D%29"
      }
    ],
    interests: [
      { ko: "근육시너지", en: "Muscle Synergy" },
      { ko: "자세 조절", en: "Postural Control" },
      { ko: "전기신경억제 (TINI)", en: "TINI" },
      { ko: "뇌졸중 및 뇌성마비 보행", en: "Neurorehabilitation Gait" },
      { ko: "스포츠생체역학", en: "Sports Biomechanics" }
    ],
    courses: [
      { ko: "해부학", en: "Human Anatomy" },
      { ko: "운동학", en: "Kinesiology" },
      { ko: "운동처방", en: "Exercise Prescription" }
    ],
    education: [
      {
        period: { ko: "2010 ~ 2014", en: "2010 - 2014" },
        text: {
          ko: "고려대학교 보건과학과 재활과학전공 이학박사 (응용신경역학)",
          en: "Ph.D. in Rehabilitation Science, Korea University"
        }
      },
      {
        period: { ko: "2008 ~ 2010", en: "2008 - 2010" },
        text: {
          ko: "고려대학교 보건과학과 재활과학전공 보건과학석사",
          en: "M.S. in Rehabilitation Science, Korea University"
        }
      },
      {
        period: { ko: "2011 ~ 2012", en: "2011 - 2012" },
        text: {
          ko: "삼육대학교 물리치료학과 학사 (학사편입)",
          en: "B.S. in Physical Therapy, Sahmyook University (Transfer)"
        }
      }
    ],
    career: [
      {
        period: { ko: "2018 ~ 현재", en: "2018 - Present" },
        text: {
          ko: "청주대학교 보건의료과학대학 스포츠재활학과 부교수",
          en: "Associate Professor, Dept. of Sports Rehabilitation, Cheongju University"
        }
      },
      {
        period: { ko: "현임", en: "Current" },
        text: {
          ko: "미국 국립보건원(NIH) Associate Investigator (#13-CC-0110)",
          en: "Associate Investigator, NIH Clinical Center (#13-CC-0110)"
        }
      },
      {
        period: { ko: "2016 ~ 2018", en: "2016 - 2018" },
        text: {
          ko: "한국과학기술원(KAIST) 기계기술연구소 연수연구원 (Post-Doc.)",
          en: "Postdoctoral Fellow, KAIST Institute for Mechanical Technology"
        }
      },
      {
        period: { ko: "2014 ~ 2016", en: "2014 - 2016" },
        text: {
          ko: "미국 국립보건원(NIH) Clinical Center 재활의학과 Research Fellow",
          en: "Research Fellow, Dept. of Rehabilitation Medicine, NIH Clinical Center (USA)"
        }
      },
      {
        period: { ko: "전임", en: "Former" },
        text: {
          ko: "하늘병원 스포츠상해치료실, 연부조직치료실 물리치료사",
          en: "Physical Therapist, Sports Injury & Soft Tissue Clinic, Haneul Hospital"
        }
      }
    ],
    activities: [
      {
        period: { ko: "2025 ~ 현재", en: "2025 - Present" },
        text: {
          ko: "(사)대한스포츠재활사협회(KASRaT) 수석부회장",
          en: "Senior Vice President, Korean Association of Sport Rehabilitators (KASRaT)"
        }
      },
      {
        period: { ko: "현임", en: "Current" },
        text: {
          ko: "정형스포츠물리치료학회지(AOSPT) 편집위원",
          en: "Editorial Board Member, Archives of Orthopedic and Sports Physical Therapy (AOSPT)"
        }
      },
      {
        period: { ko: "현임", en: "Current" },
        text: {
          ko: "대한건강운동관리사협회 교수위원",
          en: "Faculty Committee Member, Korean Association of Health and Exercise Managers"
        }
      },
      {
        period: { ko: "전임", en: "Former" },
        text: {
          ko: "식품의약품안전처 의료기기 전문위원",
          en: "Medical Device Advisory Committee Member, MFDS (Korea)"
        }
      },
      {
        period: { ko: "전임", en: "Former" },
        text: {
          ko: "대한스포츠의학회 이사, 대한스포츠물리치료학회 상임이사",
          en: "Board Member, Korean Society of Sports Medicine & KSSPT"
        }
      }
    ]
  },

  /* ========================================================================
     연구원 명단 (Full-time Researchers, 4명 + 저자명 정규화 aliases)
     ======================================================================== */
  members: [
    {
      id: "kim-yushin",
      isPi: true,
      name: { ko: "김유신", en: "Yushin Kim" },
      role: { ko: "지도교수", en: "PI" },
      aliases: ["Yushin Kim", "김유신"]
    },
    {
      id: "park-dahoon",
      isPi: false,
      name: { ko: "박다훈", en: "DaHoon Park" },
      role: { ko: "박사과정 (2025~)", en: "Ph.D. (2025-)" },
      affiliation: {
        ko: "일반대학원 보건의료학과 물리치료전공 (전일제, 본 연구실 석사 2019~2024)",
        en: "Dept. of Health & Medical Sciences (Physical Therapy), Full-time (M.S. 2019-2024, MSLab)"
      },
      focus: {
        ko: "경피 전기신경억제(TINI), 근육시너지, 자세동요, 스마트폰 AI 동작평가 (2025 NRF 박사과정생 연구장려금 PI RS-2025-25434201, 2026 한국장학재단 박사우수장학금)",
        en: "TINI, Muscle Synergy, Perturbation, Smartphone AI Motion Assessment (2025 NRF Ph.D. Grant PI RS-2025-25434201, 2026 KOSAF Ph.D. Excellence Scholarship)"
      },
      aliases: ["DaHoon Park", "Dahoon Park", "Da-Hoon Park", "박다훈"]
    },
    {
      id: "yoon-uiyeol",
      isPi: false,
      name: { ko: "윤의열", en: "Ui Yeol Yoon" },
      role: { ko: "박사과정 (2025~)", en: "Ph.D. (2025-)" },
      affiliation: {
        ko: "일반대학원 보건의료학과 물리치료전공 (전일제, 본 연구실 석사 2019~2021)",
        en: "Dept. of Health & Medical Sciences (Physical Therapy), Full-time (M.S. 2019-2021, MSLab)"
      },
      focus: {
        ko: "지역사회 재활운동, 치매 디지털치료제 R&D, 골다공증 저항운동, 산학 임상 효용성 검증",
        en: "Community Rehab, Dementia Digital Therapeutics, Osteoporosis Exercise, Clinical Device Validation"
      },
      aliases: ["Ui Yeol Yoon", "Uiyeol Yoon", "윤의열"]
    },
    {
      id: "cho-minseok",
      isPi: false,
      name: { ko: "조민석", en: "Minseok Cho" },
      role: { ko: "석사과정 (2024~)", en: "M.S. (2024-)" },
      affiliation: {
        ko: "보건의료대학원 스포츠의학과 (전일제)",
        en: "Dept. of Sports Medicine, Full-time"
      },
      focus: {
        ko: "비음수 행렬 분해(NMF) 근육시너지, CNN 기반 노인 낙상 위험도 예측, 수동운반장비 생체역학 (2026 NRF 석사과정생 연구장려금 PI)",
        en: "NMF Muscle Synergy, CNN Fall-Risk Prediction in Older Adults, Ergonomics (2026 NRF M.S. Grant PI)"
      },
      aliases: ["Minseok Cho", "조민석"]
    },
    {
      id: "yuk-jiyeon",
      isPi: false,
      name: { ko: "육지연", en: "Jiyeon Yuk" },
      role: { ko: "연구원 (2025~)", en: "Researcher (2025-)" },
      affiliation: {
        ko: "청주대학교 산학협력단 소속 전일제 연구원 (본 연구실 석사 2023~2025)",
        en: "Full-time Researcher, CJU Industry-Academic Cooperation Foundation (M.S. 2023-2025, MSLab)"
      },
      focus: {
        ko: "뇌손상 보행 근육시너지, 표면근전도 동시활성 패턴 분석 (2024 NRF 연구장려금 PI RS-2024-00466214, 학술대회 대상)",
        en: "Pathological Gait Muscle Synergy, EMG Co-activation Analysis (2024 NRF Grant PI RS-2024-00466214, KSSPT Grand Prize)"
      },
      aliases: ["Jiyeon Yuk", "육지연"]
    }
  ],

  /* ========================================================================
     졸업생 명단 (Verified MSLab Master's Alumni, 2명)
     ======================================================================== */
  alumni: [
    {
      id: "kim-jongcheol",
      isAlumni: true,
      name: { ko: "김종철", en: "Jongcheol Kim" },
      degree: { ko: "석사 졸업 (2024~2026)", en: "M.S. (2024-2026)" },
      affiliation: {
        ko: "보건의료대학원 스포츠의학과",
        en: "Dept. of Sports Medicine"
      },
      focus: {
        ko: "2024 NRF 석사과정생 연구장려금 PI(RS-2024-00397049), TINI 관절운동시스템 개발, 2024 대한스포츠물리치료학회 최우수상",
        en: "2024 NRF M.S. Research Grant PI (RS-2024-00397049), TINI Joint Motor System Development, 2024 KSSPT Top Excellence Award"
      },
      actionType: "project",
      projectId: "grant-2024-nrf-ms-kim",
      aliases: ["Jongcheol Kim", "Jong-Cheol Kim", "김종철"]
    },
    {
      id: "jeon-yuho",
      isAlumni: true,
      name: { ko: "전유호", en: "Yuho Jeon" },
      degree: { ko: "석사 졸업 (2019~2021)", en: "M.S. (2019-2021)" },
      affiliation: {
        ko: "보건의료대학원 스포츠의학과",
        en: "Dept. of Sports Medicine"
      },
      focus: {
        ko: "숙련도별 스쿼트 근육 협응 패턴 분석(석사학위논문), 태권도 3D 동작분석, 2021 우수논문상",
        en: "Squat Muscle Coordination by Skill Level (M.S. Thesis), Taekwondo 3D Motion Analysis, 2021 Best Paper Award"
      },
      aliases: ["Yuho Jeon", "Yu-Ho Jeon", "전유호"]
    }
  ],

  /* ========================================================================
     실험 및 생체역학 분석 환경 (상단 2열 와이드, 100% 실사 및 실화면)
     ======================================================================== */
  environments: [
    {
      id: "wf-03-visual3d",
      src: "assets/wf-03-visual3d.jpg",
      width: 1280,
      height: 785,
      fit: "contain-dark",
      category: { ko: "3차원 역동역학 모델링", en: "3D Inverse Dynamics" },
      name: {
        ko: "1. 3차원 역동역학 및 근육시너지 분석 (Visual3D v6)",
        en: "1. 3D Inverse Dynamics & Muscle Synergy Analysis (Visual3D v6)"
      },
      desc: {
        ko: "14대 광학식 모션캡처, AMTI 지면반력기 2대, 16채널 무선 표면근전도 데이터를 Visual3D에서 통합하여 6자유도 관절 각도와 모멘트, NMF 근육시너지 지표를 정밀 산출합니다.",
        en: "Integrates 14-camera 3D motion capture, dual AMTI force plates, and 16-channel wireless EMG in Visual3D to compute 6-DOF joint kinematics, inverse dynamics moments, and NMF muscle synergies."
      },
      specs: [
        { k: { ko: "소프트웨어", en: "Software" }, v: { ko: "C-Motion Visual3D v6 Professional", en: "C-Motion Visual3D v6 Professional" } },
        { k: { ko: "분석 파이프라인", en: "Pipeline" }, v: { ko: "6자유도(6-DOF) 전신 골격 모델, 역동역학 관절 모멘트 연산", en: "6-DOF Full-Body Skeletal Model & Inverse Dynamics Moments" } },
        { k: { ko: "연계 분석", en: "Downstream" }, v: { ko: "MATLAB 및 Python 기반 NMF 근육시너지, 신호처리 파이프라인 연동", en: "MATLAB / Python NMF Muscle Synergy & Signal Processing Pipelines" } }
      ],
      tracks: ["biomechanics", "synergy"]
    },
    {
      id: "study-ankle-robot",
      src: "assets/study-ankle-robot.webp",
      width: 1100,
      height: 828,
      fit: "contain",
      category: { ko: "웨어러블 보행 중재 시스템", en: "Wearable Gait Assist" },
      name: {
        ko: "2. 전기신경억제(TINI) 연계 웨어러블 보행 보조 시스템",
        en: "2. TINI-Integrated Wearable Pneumatic Gait-Assist System"
      },
      desc: {
        ko: "공압 구동기, FSR 족저압 깔창, 경골신경 TINI 자극을 통합하여 전유각기 발목 발등굽힘 개선을 검증한 연구실 실물 시스템입니다.",
        en: "Lab-built system combining pneumatic actuation, FSR pressure insoles, and tibial-nerve TINI stimulation validated for pre-swing ankle dorsiflexion enhancement."
      },
      specs: [
        { k: { ko: "핵심 구성", en: "Components" }, v: { ko: "웨어러블 공압 발목 구동기, FSR 족저압 깔창 센서, 경골신경 TINI 자극 모듈", en: "Wearable Pneumatic Ankle Actuator, FSR Insole Sensor, Tibial-Nerve TINI Module" } },
        { k: { ko: "검증 연구", en: "Published Study" }, v: { ko: "Kim & Cohen (2023), Gait & Posture (전유각기 51~61% 발등굽힘 유의 증가, p < 0.05)", en: "Kim & Cohen (2023), Gait & Posture (Significant pre-swing 51-61% dorsiflexion gain, p < 0.05)" } }
      ],
      tracks: ["tini", "biomechanics"]
    }
  ],

  /* ========================================================================
     핵심 측정장비 (6종 3x2 무결점 그리드, 공통 #f4f5f7 스튜디오 매트)
     ======================================================================== */
  equipment: [
    {
      id: "optitrack",
      mediaStyle: "cutout",
      src: "assets/eq-optitrack.png",
      width: 445,
      height: 294,
      category: { ko: "3D 동작분석 (14대)", en: "3D Motion Capture (14 Cams)" },
      name: { ko: "OptiTrack Prime 13", en: "OptiTrack Prime 13" },
      desc: {
        ko: "상부 트러스에 설치된 14대 적외선 카메라로 전신 반사 마커의 3차원 좌표를 100~240 Hz 고속으로 정밀 계측합니다.",
        en: "14 truss-mounted infrared optical cameras capturing 3D full-body marker trajectories at 100-240 Hz."
      },
      specs: [
        { k: { ko: "보유 규모", en: "Configuration" }, v: { ko: "OptiTrack Prime 13 광학식 적외선 카메라 14대", en: "14 OptiTrack Prime 13 Optical Infrared Cameras" } },
        { k: { ko: "수집 주파수", en: "Sampling Rate" }, v: { ko: "100~240 Hz 고속 3차원 마커 궤적 추적", en: "100-240 Hz Sub-Millimeter 3D Marker Tracking" } },
        { k: { ko: "주요 지표", en: "Key Metrics" }, v: { ko: "3차원 관절 각도, 가동범위(ROM), 동작 가변성, 보행 시공간 변수", en: "3D Joint Angles, ROM, Movement Variability, Gait Kinematics" } }
      ],
      tracks: ["biomechanics", "synergy", "digital"]
    },
    {
      id: "emg-delsys",
      mediaStyle: "cutout",
      src: "assets/eq-emg-delsys.png",
      width: 900,
      height: 506,
      category: { ko: "무선 근전도 (16채널)", en: "Wireless EMG (16 Ch)" },
      name: { ko: "DELSYS Trigno Avanti", en: "DELSYS Trigno Avanti" },
      desc: {
        ko: "최대 16개 근육의 표면근전도 신호를 1,000 Hz로 동시 수집하여 NMF 근육시너지와 근협응을 분석합니다.",
        en: "16-channel wireless surface EMG at 1,000 Hz for NMF muscle synergy and coordination analysis."
      },
      specs: [
        { k: { ko: "채널 구성", en: "Channels" }, v: { ko: "무선 표면근전도 16채널 동시 계측", en: "16-Channel Wireless Surface EMG" } },
        { k: { ko: "샘플링 속도", en: "Sampling Rate" }, v: { ko: "1,000 Hz 고해상도 근전도 동기 수집", en: "1,000 Hz Synchronized Acquisition" } },
        { k: { ko: "주요 지표", en: "Key Metrics" }, v: { ko: "NMF 근육시너지, %MVIC 정규화 근활성도, 주동/길항 동시활성", en: "NMF Muscle Synergy, %MVIC Activation, Co-activation Ratio" } }
      ],
      tracks: ["synergy", "biomechanics", "tini"]
    },
    {
      id: "amti",
      mediaStyle: "cutout",
      src: "assets/eq-amti-forceplate.jpg",
      width: 1024,
      height: 695,
      category: { ko: "지면반력기 (2대)", en: "Force Plates (2 Units)" },
      name: { ko: "AMTI 지면반력기 2대", en: "Dual AMTI Force Plates" },
      desc: {
        ko: "보행로 바닥에 매립된 BP400600, BMS400600 2대로 보행 및 스쿼트 중 3축 지면반력(GRF)과 관절 모멘트를 계측합니다.",
        en: "Floor-embedded AMTI BP400600 and BMS400600 force plates capturing 3-axis ground reaction forces and joint moments."
      },
      specs: [
        { k: { ko: "보유 모델", en: "Models" }, v: { ko: "AMTI BP400600, BMS400600 바닥 매립형 지면반력기 2대", en: "2 Floor-Embedded AMTI Plates (BP400600, BMS400600)" } },
        { k: { ko: "계측 채널", en: "Channels" }, v: { ko: "3축 힘(Fx, Fy, Fz) 및 3축 모멘트(Mx, My, Mz), 압력중심(CoP)", en: "6-Component Forces (Fx, Fy, Fz), Moments (Mx, My, Mz) & CoP" } },
        { k: { ko: "주요 활용", en: "Primary Use" }, v: { ko: "OptiTrack, Visual3D 동기화 역동역학 보행 및 스쿼트 분석", en: "Synchronized Inverse Dynamics for Gait & Squat Biomechanics" } }
      ],
      tracks: ["biomechanics", "synergy"]
    },
    {
      id: "sonon",
      mediaStyle: "cutout",
      src: "assets/eq-sonon.jpg",
      width: 721,
      height: 558,
      category: { ko: "무선 초음파 영상", en: "Wireless Ultrasound" },
      name: { ko: "SONON 300L 무선 초음파", en: "SONON 300L Wireless Ultrasound" },
      desc: {
        ko: "선형 무선 초음파 탐촉자와 태블릿을 연동하여 배가로근 등 심부 근육의 두께와 연부조직 형태를 비침습적으로 측정합니다.",
        en: "Linear wireless ultrasound probe linked to a tablet for non-invasive deep muscle thickness and soft-tissue imaging."
      },
      specs: [
        { k: { ko: "장비 모델", en: "Model" }, v: { ko: "HEALCERION SONON 300L 선형 무선 초음파", en: "HEALCERION SONON 300L Linear Wireless Ultrasound" } },
        { k: { ko: "주요 지표", en: "Key Metrics" }, v: { ko: "배가로근 등 심부 근육 두께, 좌우 근비대칭, 연부조직 압박 특성", en: "Deep Muscle Thickness (TrA), Asymmetry, Soft-Tissue Compression" } }
      ],
      tracks: ["biomechanics", "digital"]
    },
    {
      id: "vonfrey",
      mediaStyle: "photo",
      src: "assets/eq-vonfrey.jpg",
      width: 800,
      height: 410,
      category: { ko: "감각 역치 평가 (20종)", en: "Sensory Threshold (20-Piece)" },
      name: { ko: "Aesthesio Von Frey 필라멘트", en: "Aesthesio Von Frey Filaments" },
      desc: {
        ko: "20단계 규격화 압력 필라멘트 세트로 피부 촉각 역치와 TINI 전기자극 전후 말초 감각 민감도를 정량 평가합니다.",
        en: "20-piece calibrated monofilament set quantifying cutaneous tactile thresholds before and after TINI modulation."
      },
      specs: [
        { k: { ko: "장비 구성", en: "Configuration" }, v: { ko: "Aesthesio Precision Tactile Sensory Evaluator (20종 풀세트)", en: "Aesthesio Precision Tactile Sensory Evaluator (20-Piece Kit)" } },
        { k: { ko: "주요 지표", en: "Key Metrics" }, v: { ko: "피부 촉각 역치(g), TINI 적용 전후 말초 감각 억제 평가", en: "Cutaneous Tactile Threshold (g), Peripheral Nerve Inhibition" } }
      ],
      tracks: ["tini"]
    },
    {
      id: "perturbation",
      mediaStyle: "photo",
      src: "assets/eq-perturbation.jpg",
      width: 1280,
      height: 720,
      category: { ko: "자세교란 플랫폼", en: "Perturbation Platform" },
      name: { ko: "자세교란 이동 플랫폼", en: "Motorized Perturbation Platform" },
      desc: {
        ko: "선형 구동부로 예기치 않은 지지면 이동을 유발하고, 내장 Bertec 지면반력기(1,000 Hz)와 천장 하네스로 낙상저항력을 계측합니다.",
        en: "Linear-actuator support-surface translator with a built-in Bertec force plate (1,000 Hz) and overhead safety harness."
      },
      specs: [
        { k: { ko: "구동 및 내장 지면반력기", en: "Actuator & Force Plate" }, v: { ko: "선형 구동부 + 플랫폼 내장 Bertec 지면반력기 (1,000 Hz)", en: "Linear Translation Actuator + Built-in Bertec Force Plate (1,000 Hz)" } },
        { k: { ko: "안전 설비", en: "Safety" }, v: { ko: "천장 레일 안전 하네스 및 비상 정지 안전 장치", en: "Overhead Ceiling Safety Harness & Emergency Stop Interlock" } },
        { k: { ko: "주요 지표", en: "Key Metrics" }, v: { ko: "압력중심(CoP) 이동, 반사적 근활성 개시 지연, 자세 조절 시너지", en: "CoP Excursion, Reflex Onset Latency, Reactive Muscle Synergy" } }
      ],
      tracks: ["synergy", "biomechanics"]
    }
  ],

  /* ========================================================================
     학술 논문 (MSLab 2018~2026: 52편 + 이전 주요 업적 2010~2017: 12편 = 64편)
     - 2018~2026 분류 검증 완료: intl 24편 + kci 27편 + invited 1편 = 52편
     - 2023 Gait & Posture 저자명 교정 반영: "Yushin Kim, Ezra Cohen"
     ======================================================================== */
  publications: [
    /* ---------- 2026 (2편: intl 1, kci 1) ---------- */
    {
      id: "2026-kim-aospt",
      era: "mslab",
      year: 2026,
      index: "kci",
      title: "Muscle Coordination Analysis in Postural Control during Support Surface Translations: A Methodological Review",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "22",
      issue: "1",
      pages: "11-22",
      doi: "10.24332/aospt.2026.22.1.02",
      tracks: ["synergy"],
      featured: true
    },
    {
      id: "2026-kim-jab",
      era: "mslab",
      year: 2026,
      index: "intl",
      title: "Comparative Analysis of Muscle Coordination Patterns During Squatting in Trained and Untrained Individuals",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "Journal of Applied Biomechanics",
      journalEn: "Journal of Applied Biomechanics",
      volume: "42",
      issue: "2",
      pages: "122-130",
      doi: "10.1123/jab.2024-0247",
      tracks: ["synergy", "biomechanics"],
      featured: true
    },

    /* ---------- 2025 (5편: intl 2, kci 3) ---------- */
    {
      id: "2025-cho-aospt-mhe",
      era: "mslab",
      year: 2025,
      index: "kci",
      title: "Effects of Biomechanical Improvements in Manual Handling Equipment on Users' Muscle Activations (수동운반장비의 생체역학적 개선이 사용자의 근육 사용 수준에 미치는 영향)",
      authors: "Minseok Cho, DaHoon Park, Ui Yeol Yoon, Jiyeon Yuk, Yushin Kim",
      memberIds: ["cho-minseok", "park-dahoon", "yoon-uiyeol", "yuk-jiyeon", "kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "21",
      issue: "2",
      pages: "119-129",
      doi: "10.24332/aospt.2025.21.2.12",
      tracks: ["biomechanics"],
      featured: true
    },
    {
      id: "2025-banerjee-fresc",
      era: "mslab",
      year: 2025,
      index: "intl",
      title: "Does body weight support improve neural and biomechanical measures during treadmill gait in children with unilateral cerebral palsy?",
      authors: "Rajit Banerjee, Yushin Kim, Thomas C. Bulea, Diane L. Damiano",
      memberIds: ["kim-yushin"],
      journal: "Frontiers in Rehabilitation Sciences",
      journalEn: "Frontiers in Rehabilitation Sciences",
      volume: "6",
      issue: "",
      pages: "1607515",
      doi: "10.3389/fresc.2025.1607515",
      tracks: ["biomechanics", "synergy"],
      featured: true
    },
    {
      id: "2025-kim-emg-rd",
      era: "mslab",
      year: 2025,
      index: "kci",
      title: "National R&D Trends in EMG Technology: Exploring Convergence Potential in Sports Rehabilitation and Physical Therapy",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "21",
      issue: "1",
      pages: "65-74",
      doi: "10.24332/aospt.2025.21.1.07",
      tracks: ["digital", "synergy"]
    },
    {
      id: "2025-cho-aospt-nmf",
      era: "mslab",
      year: 2025,
      index: "kci",
      title: "Muscle Synergy Analysis for Identifying Muscle Coordination Patterns: A Non-negative Matrix Factorization (NMF)-Based Case Study (근육 협응 패턴 분석을 위한 근육시너지 분석)",
      authors: "Minseok Cho, Dahoon Park, Yushin Kim",
      memberIds: ["cho-minseok", "park-dahoon", "kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "21",
      issue: "1",
      pages: "31-43",
      doi: "10.24332/aospt.2025.21.1.04",
      tracks: ["synergy"]
    },
    {
      id: "2025-kim-humov",
      era: "mslab",
      year: 2025,
      index: "intl",
      title: "Inter-subject variability in muscle synergies during squatting movements",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "Human Movement Science",
      journalEn: "Human Movement Science",
      volume: "99",
      issue: "",
      pages: "103322",
      doi: "10.1016/j.humov.2025.103322",
      tracks: ["synergy", "biomechanics"],
      featured: true
    },

    /* ---------- 2024 (3편: intl 0, kci 3) ---------- */
    {
      id: "2024-kim-aospt-squat",
      era: "mslab",
      year: 2024,
      index: "kci",
      title: "Understanding Biomechanical Characteristics of Squat Based on Exercise Proficiency: Focusing on Kinematics, Kinetics, and Muscle Activations",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "20",
      issue: "1",
      pages: "113-122",
      doi: "10.24332/aospt.2024.20.1.11",
      tracks: ["biomechanics"]
    },
    {
      id: "2024-eom-aospt",
      era: "mslab",
      year: 2024,
      index: "kci",
      title: "Comparison of Muscle Synergies in Back Squats Between Experts and Novices (숙련자와 비숙련자의 백스쿼트 근육시너지 비교)",
      authors: "GeonHee Eom, DaHoon Park, Yushin Kim",
      memberIds: ["park-dahoon", "kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "20",
      issue: "1",
      pages: "91-102",
      doi: "10.24332/aospt.2024.20.1.09",
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "2024-park-aospt-ai",
      era: "mslab",
      year: 2024,
      index: "kci",
      title: "Cervical Range of Motion Estimation Using Smartphone Camera Data and Artificial Intelligence (인공지능을 활용한 스마트폰 카메라 영상 기반 경부 관절 가동범위 추정 연구)",
      authors: "Da-Hoon Park, Young-Ki Hong",
      memberIds: ["park-dahoon"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "20",
      issue: "1",
      pages: "1-10",
      doi: "10.24332/aospt.2024.20.1.01",
      tracks: ["digital", "biomechanics"],
      featured: true
    },

    /* ---------- 2023 (7편: intl 3, kci 4) ---------- */
    {
      id: "2023-kim-aospt-basrat",
      era: "mslab",
      year: 2023,
      index: "kci",
      title: "The Curriculum Status of the Department of Sports Rehabilitation in Korea from the Perspective of the BASRaT Educational Framework",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "19",
      issue: "2",
      pages: "1-8",
      doi: "10.24332/aospt.2023.19.2.01",
      tracks: ["digital"]
    },
    {
      id: "2023-yoon-aospt-osteo",
      era: "mslab",
      year: 2023,
      index: "kci",
      title: "Osteoporosis Management: A Study on the Synergistic Effects of Medication Treatment and Resistance Exercise",
      authors: "Uiyeol Yoon, Yushin Kim",
      memberIds: ["yoon-uiyeol", "kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "19",
      issue: "1",
      pages: "135-141",
      doi: "10.24332/aospt.2023.19.1.15",
      tracks: ["digital"]
    },
    {
      id: "2023-jeong-aospt",
      era: "mslab",
      year: 2023,
      index: "kci",
      title: "The Effect of Smart Home Training on Lower Extremity Muscle Strength and Depression in Rural Elderly",
      authors: "Hyeyoung Jeong, Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "19",
      issue: "1",
      pages: "47-57",
      doi: "10.24332/aospt.2023.19.1.06",
      tracks: ["digital"]
    },
    {
      id: "2023-park-scirep",
      era: "mslab",
      year: 2023,
      index: "intl",
      title: "Kilohertz-frequency interferential current induces hypoalgesic effects more comfortably than TENS",
      authors: "DaHoon Park, Yushin Kim",
      memberIds: ["park-dahoon", "kim-yushin"],
      journal: "Scientific Reports",
      journalEn: "Scientific Reports",
      volume: "13",
      issue: "1",
      pages: "8644",
      doi: "10.1038/s41598-023-35489-7",
      tracks: ["tini"],
      featured: true
    },
    {
      id: "2023-yoon-kjcg",
      era: "mslab",
      year: 2023,
      index: "kci",
      title: "National Research and Development (R&D) Status of Digital Therapeutics for Dementia Patients in Korea",
      authors: "Ui Yeol Yoon, Yushin Kim",
      memberIds: ["yoon-uiyeol", "kim-yushin"],
      journal: "대한임상노인의학회지",
      journalEn: "Korean Journal of Clinical Geriatrics",
      volume: "24",
      issue: "1",
      pages: "34-40",
      doi: "10.15656/kjcg.2023.24.1.34",
      tracks: ["digital"]
    },
    {
      id: "2023-kim-gaitpost",
      era: "mslab",
      year: 2023,
      index: "intl",
      title: "Combining transcutaneous interferential-current for nerve inhibition with a robotic assistant device for increasing ankle dorsiflexion in walking",
      authors: "Yushin Kim, Ezra Cohen",
      memberIds: ["kim-yushin"],
      journal: "Gait & Posture",
      journalEn: "Gait & Posture",
      volume: "102",
      issue: "",
      pages: "205-209",
      doi: "10.1016/j.gaitpost.2023.04.005",
      tracks: ["tini", "biomechanics"],
      featured: true
    },
    {
      id: "2023-hong-bmel",
      era: "mslab",
      year: 2023,
      index: "intl",
      title: "Evaluation of the resection efficiency and safety of an enhanced power plasma generator using cadaveric intervertebral discs",
      authors: "Youngki Hong, Sung-Young Yoon, Sangho Sohn, Nackhwan Kim, Yushin Kim, Sang-Heon Lee",
      memberIds: ["kim-yushin"],
      journal: "Biomedical Engineering Letters",
      journalEn: "Biomedical Engineering Letters",
      volume: "13",
      issue: "1",
      pages: "57-64",
      doi: "10.1007/s13534-022-00253-9",
      tracks: ["biomechanics"]
    },

    /* ---------- 2022 (3편: intl 1, kci 2) ---------- */
    {
      id: "2022-kim-aospt-goods",
      era: "mslab",
      year: 2022,
      index: "kci",
      title: "The Presence of Exercise Services in Korea as a Solution to Physical Inactivity: From the Perspective of Private and Public Goods",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "18",
      issue: "2",
      pages: "69-76",
      doi: "10.24332/aospt.2022.18.2.08",
      tracks: ["digital"]
    },
    {
      id: "2022-kim-aospt-cb",
      era: "mslab",
      year: 2022,
      index: "kci",
      title: "Analysis of Rehabilitation Movement and Physical Education Program Operation for the Disabled in the Community: Focusing on the Case of Chungcheongbuk-do",
      authors: "Yushin Kim, Ui Yeol Yoon",
      memberIds: ["kim-yushin", "yoon-uiyeol"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "18",
      issue: "2",
      pages: "41-49",
      doi: "10.24332/aospt.2022.18.2.05",
      tracks: ["digital"]
    },
    {
      id: "2022-kim-fnhum",
      era: "mslab",
      year: 2022,
      index: "intl",
      title: "External walking environment differentially affects muscle synergies in children with cerebral palsy and typical development",
      authors: "Yushin Kim, Thomas C. Bulea, Diane L. Damiano",
      memberIds: ["kim-yushin"],
      journal: "Frontiers in Human Neuroscience",
      journalEn: "Frontiers in Human Neuroscience",
      volume: "16",
      issue: "",
      pages: "976100",
      doi: "10.3389/fnhum.2022.976100",
      tracks: ["synergy", "biomechanics"]
    },

    /* ---------- 2021 (9편: intl 3, kci 6) ---------- */
    {
      id: "2021-kim-fphys",
      era: "mslab",
      year: 2021,
      index: "intl",
      title: "Greater Reliance on Cerebral Palsy-Specific Muscle Synergies During Gait Relates to Poorer Temporal-Spatial Performance Measures",
      authors: "Yushin Kim, Thomas C. Bulea, Diane L. Damiano",
      memberIds: ["kim-yushin"],
      journal: "Frontiers in Physiology",
      journalEn: "Frontiers in Physiology",
      volume: "12",
      issue: "",
      pages: "630627",
      doi: "10.3389/fphys.2021.630627",
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "2021-park-kjss",
      era: "mslab",
      year: 2021,
      index: "kci",
      title: "불가리안 스플릿 스쿼트와 스쿼트의 운동형상학적 요인 비교",
      authors: "박다훈, 이민지, 김유신",
      memberIds: ["park-dahoon", "kim-yushin"],
      journal: "한국체육과학회지",
      journalEn: "Korean Journal of Sports Science",
      volume: "30",
      issue: "2",
      pages: "987-994",
      doi: "10.35159/kjss.2021.4.30.2.987",
      tracks: ["biomechanics"]
    },
    {
      id: "2021-jeon-kama",
      era: "mslab",
      year: 2021,
      index: "kci",
      title: "스쿼트에서 운동 숙련도에 따른 관절가동범위의 운동학적 비교 분석",
      authors: "전유호, 김유신",
      memberIds: ["jeon-yuho", "kim-yushin"],
      journal: "대한무도학회지",
      journalEn: "The Journal of Korean Alliance of Martial Arts",
      volume: "23",
      issue: "3",
      pages: "161-170",
      doi: "",
      tracks: ["biomechanics"]
    },
    {
      id: "2021-kim-kjss-hist",
      era: "mslab",
      year: 2021,
      index: "kci",
      title: "Historical review and development process of sports medicine",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "한국체육과학회지",
      journalEn: "Korean Journal of Sports Science",
      volume: "30",
      issue: "3",
      pages: "1-11",
      doi: "10.35159/kjss.2021.6.30.3.1",
      tracks: ["digital"]
    },
    {
      id: "2021-kim-jkocs",
      era: "mslab",
      year: 2021,
      index: "kci",
      title: "필라테스 브릿지 동작 시 소도구와 발의 불안정성 차이에 따른 신체 근육의 근활성도 비교 분석",
      authors: "김유신",
      memberIds: ["kim-yushin"],
      journal: "한국응용과학기술학회지",
      journalEn: "Journal of the Korean Applied Science and Technology",
      volume: "38",
      issue: "3",
      pages: "720-726",
      doi: "",
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "2021-jeon-budo",
      era: "mslab",
      year: 2021,
      index: "intl",
      title: "Specific muscle coordination patterns of taekwondo roundhouse kick in athletes and non-athletes",
      authors: "Yuho Jeon, Yushin Kim, Yong-Seok Ji",
      memberIds: ["jeon-yuho", "kim-yushin"],
      journal: "Archives of Budo",
      journalEn: "Archives of Budo",
      volume: "17",
      issue: "",
      pages: "",
      doi: "",
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "2021-kim-kssls",
      era: "mslab",
      year: 2021,
      index: "kci",
      title: "체어 스쿼트의 운동형상학적 특징 분석: 좌업 생활 맞춤형 운동 방법 모색",
      authors: "김유신",
      memberIds: ["kim-yushin"],
      journal: "한국사회체육학회지",
      journalEn: "Journal of Sport and Leisure Studies",
      volume: "84",
      issue: "",
      pages: "457-466",
      doi: "10.51979/kssls.2021.04.84.457",
      tracks: ["biomechanics"]
    },
    {
      id: "2021-lee-kama",
      era: "mslab",
      year: 2021,
      index: "kci",
      title: "불가리안 스플릿 스쿼트 시 운동 숙련도에 따른 관절 가동범위 비교 연구",
      authors: "이민지, 박다훈, 김유신",
      memberIds: ["park-dahoon", "kim-yushin"],
      journal: "대한무도학회지",
      journalEn: "The Journal of Korean Alliance of Martial Arts",
      volume: "23",
      issue: "1",
      pages: "73-82",
      doi: "10.35277/kama.2021.23.1.73",
      tracks: ["biomechanics"]
    },
    {
      id: "2021-george-devneuro",
      era: "mslab",
      year: 2021,
      index: "intl",
      title: "Mu Rhythm during Standing and Walking Is Altered in Children with Unilateral Cerebral Palsy Compared to Children with Typical Development",
      authors: "Kevin A. George, Diane L. Damiano, Yushin Kim, Thomas C. Bulea",
      memberIds: ["kim-yushin"],
      journal: "Developmental Neurorehabilitation",
      journalEn: "Developmental Neurorehabilitation",
      volume: "24",
      issue: "1",
      pages: "8-17",
      doi: "10.1080/17518423.2020.1756005",
      tracks: ["synergy", "biomechanics"]
    },

    /* ---------- 2020 (5편: intl 3, kci 2) ---------- */
    {
      id: "2020-chae-jmir",
      era: "mslab",
      year: 2020,
      index: "intl",
      title: "Development and Clinical Evaluation of a Web-Based Upper Limb Home Rehabilitation System Using a Smartwatch and Machine Learning Model for Chronic Stroke Survivors",
      authors: "Sang Hoon Chae, Yushin Kim, Kyoung-Soub Lee, Hyung-Soon Park",
      memberIds: ["kim-yushin"],
      journal: "JMIR mHealth and uHealth",
      journalEn: "JMIR mHealth and uHealth",
      volume: "8",
      issue: "7",
      pages: "e17216",
      doi: "10.2196/17216",
      tracks: ["digital"]
    },
    {
      id: "2020-short-fnhum",
      era: "mslab",
      year: 2020,
      index: "intl",
      title: "Children With Unilateral Cerebral Palsy Utilize More Cortical Resources for Similar Motor Output During Treadmill Gait",
      authors: "Matthew R. Short, Diane L. Damiano, Yushin Kim, Thomas C. Bulea",
      memberIds: ["kim-yushin"],
      journal: "Frontiers in Human Neuroscience",
      journalEn: "Frontiers in Human Neuroscience",
      volume: "14",
      issue: "",
      pages: "36",
      doi: "10.3389/fnhum.2020.00036",
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "2020-kim-neures",
      era: "mslab",
      year: 2020,
      index: "intl",
      title: "Inter-dependence between mathematically independent variability components in human multi-finger force control",
      authors: "Yushin Kim, Kyung Koh, Jae Kun Shim",
      memberIds: ["kim-yushin"],
      journal: "Neuroscience Research",
      journalEn: "Neuroscience Research",
      volume: "158",
      issue: "",
      pages: "16-20",
      doi: "10.1016/j.neures.2019.09.004",
      tracks: ["synergy"]
    },
    {
      id: "2020-jeon-kama",
      era: "mslab",
      year: 2020,
      index: "kci",
      title: "태권도 숙련도 차이에 따른 돌려차기 운동 가변성 비교 분석",
      authors: "전유호, 지용석, 김유신",
      memberIds: ["jeon-yuho", "kim-yushin"],
      journal: "대한무도학회지",
      journalEn: "The Journal of Korean Alliance of Martial Arts",
      volume: "22",
      issue: "1",
      pages: "141-153",
      doi: "10.35277/kama.2020.22.1.141",
      tracks: ["biomechanics"]
    },
    {
      id: "2020-kim-jkocs",
      era: "mslab",
      year: 2020,
      index: "kci",
      title: "The Effects of Sling and Vibrator Application of Knee Push-Up Plus Motion on Trunk Muscle Activities in Healthy Subjects",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "한국응용과학기술학회지",
      journalEn: "Journal of the Korean Applied Science and Technology",
      volume: "37",
      issue: "1",
      pages: "1-10",
      doi: "10.12925/jkocs.2020.37.1.1",
      tracks: ["biomechanics", "synergy"]
    },

    /* ---------- 2019 (10편: intl 6, kci 4) ---------- */
    {
      id: "2019-kim-jmb",
      era: "mslab",
      year: 2019,
      index: "intl",
      title: "Choice of Muscles for Extracting Consistent Motor Modules: The Effect of Trial-to-Trial Electromyography Repeatability",
      authors: "Yushin Kim, Minhee Kim, Bumchul Yoon, Sangheon Lee",
      memberIds: ["kim-yushin"],
      journal: "Journal of Medical Biomechanics",
      journalEn: "Journal of Medical Biomechanics",
      volume: "34",
      issue: "4",
      pages: "425-433",
      doi: "10.16156/j.1004-7220.2019.04.014",
      tracks: ["synergy"]
    },
    {
      id: "2019-kim-jne",
      era: "mslab",
      year: 2019,
      index: "intl",
      title: "Transcutaneous high-frequency alternating current for rapid reversible muscle force reduction below pain threshold",
      authors: "Yushin Kim, Thomas C. Bulea, Hyung-Soon Park",
      memberIds: ["kim-yushin"],
      journal: "Journal of Neural Engineering",
      journalEn: "Journal of Neural Engineering",
      volume: "16",
      issue: "6",
      pages: "066013",
      doi: "10.1088/1741-2552/ab35ce",
      tracks: ["tini"],
      featured: true
    },
    {
      id: "2019-park-apmr",
      era: "mslab",
      year: 2019,
      index: "intl",
      title: "Artificial Neural Network Learns Clinical Assessment of Spasticity in Modified Ashworth Scale",
      authors: "Jeong-Ho Park, Yushin Kim, Kwang-Jae Lee, Yong-Soon Yoon, Si Hyun Kang, Heesang Kim, Hyung-Soon Park",
      memberIds: ["kim-yushin"],
      journal: "Archives of Physical Medicine and Rehabilitation",
      journalEn: "Archives of Physical Medicine and Rehabilitation",
      volume: "100",
      issue: "10",
      pages: "1907-1915",
      doi: "10.1016/j.apmr.2019.03.016",
      tracks: ["digital", "tini"]
    },
    {
      id: "2019-kim-ctim",
      era: "mslab",
      year: 2019,
      index: "intl",
      title: "A soft massage tool is advantageous for compressing deep soft tissue with low muscle tension: Therapeutic evidence for self-myofascial release",
      authors: "Yushin Kim, Youngki Hong, Hyung-Soon Park",
      memberIds: ["kim-yushin"],
      journal: "Complementary Therapies in Medicine",
      journalEn: "Complementary Therapies in Medicine",
      volume: "43",
      issue: "",
      pages: "312-318",
      doi: "10.1016/j.ctim.2019.01.001",
      tracks: ["biomechanics"]
    },
    {
      id: "2019-choi-jmb",
      era: "mslab",
      year: 2019,
      index: "intl",
      title: "Muscle Synergies for Turning During Human Walking",
      authors: "Yoonjin Choi, Yushin Kim, Minhyuk Kim, BumChul Yoon",
      memberIds: ["kim-yushin"],
      journal: "Journal of Motor Behavior",
      journalEn: "Journal of Motor Behavior",
      volume: "51",
      issue: "1",
      pages: "1-9",
      doi: "10.1080/00222895.2017.1408558",
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "2019-yoon-jnls",
      era: "mslab",
      year: 2019,
      index: "intl",
      title: "Optimal Parameters for Intervertebral Disk Resection Using Aqua-Plasma Beams",
      authors: "Sung-Young Yoon, Gon-Ho Kim, Yushin Kim, Nackhwan Kim, Sang-Heon Lee, Christina Kawai, Youngki Hong",
      memberIds: ["kim-yushin"],
      journal: "Journal of Neurological Surgery Part A",
      journalEn: "Journal of Neurological Surgery Part A",
      volume: "80",
      issue: "1",
      pages: "34-38",
      doi: "10.1055/s-0038-1655762",
      tracks: ["biomechanics"]
    },
    {
      id: "2019-kim-kjss-tkd",
      era: "mslab",
      year: 2019,
      index: "kci",
      title: "기계학습 알고리즘을 이용한 태권도 돌려차기의 근육 협응 패턴 분석",
      authors: "김유신",
      memberIds: ["kim-yushin"],
      journal: "한국체육과학회지",
      journalEn: "Korean Journal of Sports Science",
      volume: "28",
      issue: "6",
      pages: "1097-1107",
      doi: "10.35159/kjss.2019.12.28.6.1097",
      tracks: ["synergy", "digital"]
    },
    {
      id: "2019-jeon-aospt",
      era: "mslab",
      year: 2019,
      index: "kci",
      title: "타겟 높이에 따른 돌려차기 동작 가변성 분석",
      authors: "전유호, 김유신",
      memberIds: ["jeon-yuho", "kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "15",
      issue: "1",
      pages: "19-28",
      doi: "10.24332/aospt.2019.15.1.03",
      tracks: ["biomechanics"]
    },
    {
      id: "2019-kim-ksw",
      era: "mslab",
      year: 2019,
      index: "kci",
      title: "토픽모델링을 이용한 국내 헬스케어 학술연구 트렌드 분석",
      authors: "김용환, 김유신",
      memberIds: ["kim-yushin"],
      journal: "한국웰니스학회지",
      journalEn: "Journal of the Korean Society for Wellness",
      volume: "14",
      issue: "1",
      pages: "253-264",
      doi: "10.21097/ksw.2019.02.14.1.253",
      tracks: ["digital"]
    },
    {
      id: "2019-kim-jkocs",
      era: "mslab",
      year: 2019,
      index: "kci",
      title: "The Comparative Analysis of Body Muscle Activities in Plank Exercise with and without Thera-band",
      authors: "Yushin Kim",
      memberIds: ["kim-yushin"],
      journal: "한국응용과학기술학회지",
      journalEn: "Journal of the Korean Applied Science and Technology",
      volume: "36",
      issue: "3",
      pages: "758-766",
      doi: "10.12925/jkocs.2019.36.3.758",
      tracks: ["biomechanics", "synergy"]
    },

    /* ---------- 2018 (8편: intl 5, kci 2, invited 1) ---------- */
    {
      id: "2018-kim-jner",
      era: "mslab",
      year: 2018,
      index: "intl",
      title: "Technical development of transcutaneous electrical nerve inhibition using medium-frequency alternating current",
      authors: "Yushin Kim, Hang-Jun Cho, Hyung-Soon Park",
      memberIds: ["kim-yushin"],
      journal: "Journal of NeuroEngineering and Rehabilitation",
      journalEn: "Journal of NeuroEngineering and Rehabilitation",
      volume: "15",
      issue: "1",
      pages: "80",
      doi: "10.1186/s12984-018-0421-8",
      tracks: ["tini"]
    },
    {
      id: "2018-kim-nnr",
      era: "mslab",
      year: 2018,
      index: "intl",
      title: "Children With Cerebral Palsy Have Greater Stride-to-Stride Variability of Muscle Synergies During Gait Than Typically Developing Children",
      authors: "Yushin Kim, Thomas C. Bulea, Diane L. Damiano",
      memberIds: ["kim-yushin"],
      journal: "Neurorehabilitation and Neural Repair",
      journalEn: "Neurorehabilitation and Neural Repair",
      volume: "32",
      issue: "9",
      pages: "834-844",
      doi: "10.1177/1545968318796333",
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "2018-kim-jss",
      era: "mslab",
      year: 2018,
      index: "intl",
      title: "Specific muscle synergies in national elite female ice hockey players in response to unexpected external perturbation",
      authors: "Minhyuk Kim, Yushin Kim, Hyunggun Kim, BumChul Yoon",
      memberIds: ["kim-yushin"],
      journal: "Journal of Sports Sciences",
      journalEn: "Journal of Sports Sciences",
      volume: "36",
      issue: "3",
      pages: "319-325",
      doi: "10.1080/02640414.2017.1306090",
      tracks: ["synergy"]
    },
    {
      id: "2018-yoon-jbmr",
      era: "mslab",
      year: 2018,
      index: "intl",
      title: "The relation between abdominal muscle asymmetry and trunk postural stability: An ultrasound imaging study",
      authors: "BumChul Yoon, Hyo Young Pyeon, Yushin Kim, Youngki Hong, Sang-Heon Lee",
      memberIds: ["kim-yushin"],
      journal: "Journal of Back and Musculoskeletal Rehabilitation",
      journalEn: "Journal of Back and Musculoskeletal Rehabilitation",
      volume: "31",
      issue: "6",
      pages: "1151-1157",
      doi: "10.3233/BMR-170936",
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "2018-hong-jnls",
      era: "mslab",
      year: 2018,
      index: "intl",
      title: "Feasibility of Navigable Percutaneous Disk Decompressor (L'DISQ-C) for Cervical Disk Herniation",
      authors: "Youngki Hong, Seunghan Yoo, Nackhwan Kim, Yushin Kim, Sangho Sohn, Sung-Young Yoon, Sang-Heon Lee",
      memberIds: ["kim-yushin"],
      journal: "Journal of Neurological Surgery Part A",
      journalEn: "Journal of Neurological Surgery Part A",
      volume: "79",
      issue: "3",
      pages: "231-238",
      doi: "10.1055/s-0037-1615273",
      tracks: ["biomechanics"]
    },
    {
      id: "2018-kim-aospt-gait",
      era: "mslab",
      year: 2018,
      index: "kci",
      title: "보행 메커니즘: 근육 시너지 분석을 통한 접근",
      authors: "김유신",
      memberIds: ["kim-yushin"],
      journal: "정형스포츠물리치료학회지 (AOSPT)",
      journalEn: "Archives of Orthopedic and Sports Physical Therapy (AOSPT)",
      volume: "14",
      issue: "1",
      pages: "1-14",
      doi: "10.24332/aospt.2017.14.1.14",
      tracks: ["synergy"]
    },
    {
      id: "2018-kim-jkca",
      era: "mslab",
      year: 2018,
      index: "kci",
      title: "Positive and Negative Covariation Mechanism of Multiple Muscle Activities During Human Walking",
      authors: "Yushin Kim, Young-Ki Hong",
      memberIds: ["kim-yushin"],
      journal: "한국콘텐츠학회논문지",
      journalEn: "The Journal of the Korea Contents Association",
      volume: "18",
      issue: "1",
      pages: "173-181",
      doi: "10.5392/jkca.2018.18.01.173",
      tracks: ["synergy"]
    },
    {
      id: "2018-kim-ksme",
      era: "mslab",
      year: 2018,
      index: "invited",
      title: "재활의료현장에서 필요로 하는 재활 로봇기술의 개발 방향",
      authors: "김유신, 박형순",
      memberIds: ["kim-yushin"],
      journal: "대한기계학회 기계저널",
      journalEn: "Journal of the KSME",
      volume: "",
      issue: "",
      pages: "",
      doi: "",
      tracks: ["tini", "digital"]
    },

    /* ---------- 이전 주요 업적 (2010~2017, 대표 국제 저널 12편 전원 intl) ---------- */
    {
      id: "2017-kim-ebr",
      era: "prior",
      year: 2017,
      index: "intl",
      title: "Examining impairment of adaptive compensation for stabilizing motor repetitions in stroke survivors",
      authors: "Yushin Kim, Kyung Koh, BumChul Yoon, Woo-Sub Kim, Joon-Ho Shin, Hyung-Soon Park, Jae Kun Shim",
      memberIds: ["kim-yushin"],
      journal: "Experimental Brain Research",
      journalEn: "Experimental Brain Research",
      volume: "235",
      issue: "12",
      pages: "3543-3552",
      doi: "10.1007/s00221-017-5074-5",
      tracks: ["synergy"]
    },
    {
      id: "2017-lim-eujim",
      era: "prior",
      year: 2017,
      index: "intl",
      title: "Design of virtual reality training program for prevention of falling in the elderly: A pilot study on complex versus balance exercises",
      authors: "Jongmin Lim, Jae-Jin Cho, Jungjin Kim, Yushin Kim, BumChul Yoon",
      memberIds: ["kim-yushin"],
      journal: "European Journal of Integrative Medicine",
      journalEn: "European Journal of Integrative Medicine",
      volume: "15",
      issue: "",
      pages: "64-67",
      doi: "10.1016/j.eujim.2017.09.008",
      tracks: ["digital", "synergy"]
    },
    {
      id: "2016-kim-fnhum",
      era: "prior",
      year: 2016,
      index: "intl",
      title: "Novel Methods to Enhance Precision and Reliability in Muscle Synergy Identification during Walking",
      authors: "Yushin Kim, Thomas C. Bulea, Diane L. Damiano",
      memberIds: ["kim-yushin"],
      journal: "Frontiers in Human Neuroscience",
      journalEn: "Frontiers in Human Neuroscience",
      volume: "10",
      issue: "",
      pages: "455",
      doi: "10.3389/fnhum.2016.00455",
      tracks: ["synergy"]
    },
    {
      id: "2016-kim-ebr",
      era: "prior",
      year: 2016,
      index: "intl",
      title: "Deficits in motor abilities for multi-finger force control in hemiparetic stroke survivors",
      authors: "Yushin Kim, Woo-Sub Kim, Kyung Koh, BumChul Yoon, Diane L. Damiano, Jae Kun Shim",
      memberIds: ["kim-yushin"],
      journal: "Experimental Brain Research",
      journalEn: "Experimental Brain Research",
      volume: "234",
      issue: "8",
      pages: "2391-2402",
      doi: "10.1007/s00221-016-4644-2",
      tracks: ["synergy"]
    },
    {
      id: "2016-kim-jbmr-trans",
      era: "prior",
      year: 2016,
      index: "intl",
      title: "Abdominal hollowing and bracing strategies increase joint stability in the trunk region during sudden support surface translation",
      authors: "Minhee Kim, Yushin Kim, Sejun Oh, Dongwon Suh, Seon-Deok Eun, BumChul Yoon",
      memberIds: ["kim-yushin"],
      journal: "Journal of Back and Musculoskeletal Rehabilitation",
      journalEn: "Journal of Back and Musculoskeletal Rehabilitation",
      volume: "29",
      issue: "2",
      pages: "317-325",
      doi: "10.3233/bmr-150633",
      tracks: ["synergy"]
    },
    {
      id: "2016-suh-jbmr",
      era: "prior",
      year: 2016,
      index: "intl",
      title: "Reliability of histographic analysis for paraspinal muscle degeneration in patients with unilateral back pain using magnetic resonance imaging",
      authors: "Dong-Won Suh, Yushin Kim, Minyoung Lee, Seungcheol Lee, Sung Jun Park, BumChul Yoon",
      memberIds: ["kim-yushin"],
      journal: "Journal of Back and Musculoskeletal Rehabilitation",
      journalEn: "Journal of Back and Musculoskeletal Rehabilitation",
      volume: "30",
      issue: "3",
      pages: "403-412",
      doi: "10.3233/bmr-150352",
      tracks: ["biomechanics"]
    },
    {
      id: "2015-kim-jbmr",
      era: "prior",
      year: 2015,
      index: "intl",
      title: "Intensive unilateral core training improves trunk stability without preference for trunk left or right rotation",
      authors: "Yushin Kim, Jungjin Kim, BumChul Yoon",
      memberIds: ["kim-yushin"],
      journal: "Journal of Back and Musculoskeletal Rehabilitation",
      journalEn: "Journal of Back and Musculoskeletal Rehabilitation",
      volume: "28",
      issue: "1",
      pages: "191-196",
      doi: "10.3233/bmr-140569",
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "2013-kim-ebr",
      era: "prior",
      year: 2013,
      index: "intl",
      title: "Cutaneous sensory feedback plays a critical role in agonist-antagonist co-activation",
      authors: "Yushin Kim, Jae Kun Shim, Young-Ki Hong, Sang-Heon Lee, Bum Chul Yoon",
      memberIds: ["kim-yushin"],
      journal: "Experimental Brain Research",
      journalEn: "Experimental Brain Research",
      volume: "229",
      issue: "2",
      pages: "149-156",
      doi: "10.1007/s00221-013-3601-6",
      tracks: ["tini", "synergy"]
    },
    {
      id: "2013-kim-fai",
      era: "prior",
      year: 2013,
      index: "intl",
      title: "Changes in Ankle Range of Motion and Muscle Strength in Habitual Wearers of High-Heeled Shoes",
      authors: "Yushin Kim, Jong-Min Lim, BumChul Yoon",
      memberIds: ["kim-yushin"],
      journal: "Foot & Ankle International",
      journalEn: "Foot & Ankle International",
      volume: "34",
      issue: "3",
      pages: "414-419",
      doi: "10.1177/1071100712468562",
      tracks: ["biomechanics"]
    },
    {
      id: "2013-kim-gaitpost",
      era: "prior",
      year: 2013,
      index: "intl",
      title: "A neuromuscular strategy to prevent spinal torsion: Backward perturbation alters asymmetry of transversus abdominis muscle thickness into symmetry",
      authors: "Yushin Kim, Jae Kun Shim, Jaebum Son, Hyo Young Pyeon, BumChul Yoon",
      memberIds: ["kim-yushin"],
      journal: "Gait & Posture",
      journalEn: "Gait & Posture",
      volume: "38",
      issue: "2",
      pages: "231-235",
      doi: "10.1016/j.gaitpost.2012.11.015",
      tracks: ["synergy"]
    },
    {
      id: "2013-kim-ejap",
      era: "prior",
      year: 2013,
      index: "intl",
      title: "Intensive unilateral neuromuscular training on non-dominant side of low back improves balanced muscle response and spinal stability",
      authors: "Yushin Kim, Jaebum Son, BumChul Yoon",
      memberIds: ["kim-yushin"],
      journal: "European Journal of Applied Physiology",
      journalEn: "European Journal of Applied Physiology",
      volume: "113",
      issue: "4",
      pages: "997-1004",
      doi: "10.1007/s00421-012-2513-7",
      tracks: ["synergy"]
    },
    {
      id: "2012-shim-jbiomech",
      era: "prior",
      year: 2012,
      index: "intl",
      title: "Tactile feedback plays a critical role in maximum finger force production",
      authors: "Jae Kun Shim, Sohit Karol, You-Sin Kim, Na Jin Seo, Yoon Hyuk Kim, Yushin Kim, Bum Chul Yoon",
      memberIds: ["kim-yushin"],
      journal: "Journal of Biomechanics",
      journalEn: "Journal of Biomechanics",
      volume: "45",
      issue: "3",
      pages: "415-420",
      doi: "10.1016/j.jbiomech.2011.12.001",
      tracks: ["tini"]
    }
  ],

  /* ========================================================================
     특허 (4건), 학술 수상 (4건), 저서 (1건) — 총 9건
     ======================================================================== */
  patents: [
    {
      id: "patent-10-2238627",
      year: "2021",
      title: {
        ko: "말초신경전도 억제를 위한 경피성 전기 신경 자극 장치 및 그 제어방법",
        en: "Transcutaneous Electrical Nerve Stimulation Device and Control Method for Peripheral Nerve Conduction Inhibition"
      },
      inventors: {
        ko: "발명자: 김유신",
        en: "Inventor: Yushin Kim"
      },
      detail: {
        ko: "등록 제 10-2238627 호 (출원 2019.01.16, 등록 2021.04.05)",
        en: "KR Patent No. 10-2238627 (Filed 2019.01.16, Registered 2021.04.05)"
      },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2122907",
      year: "2020",
      title: {
        ko: "상지 관절 안정화 운동을 위한 운동보조기",
        en: "Exercise Assist Device for Upper Extremity Joint Stabilization Training"
      },
      inventors: {
        ko: "발명자: 김유신, 박성현",
        en: "Inventors: Yushin Kim, Seong-Hyeon Park"
      },
      detail: {
        ko: "등록 제 10-2122907 호 (출원 2018.12.28, 등록 2020.06.09)",
        en: "KR Patent No. 10-2122907 (Filed 2018.12.28, Registered 2020.06.09)"
      },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2110938",
      year: "2020",
      title: {
        ko: "발 처짐 방지 기능을 갖는 보행 재활 보조 장치",
        en: "Gait Rehabilitation Assistive Device with Foot-Drop Prevention"
      },
      inventors: {
        ko: "발명자: 김유신, 박성현",
        en: "Inventors: Yushin Kim, Seong-Hyeon Park"
      },
      detail: {
        ko: "등록 제 10-2110938 호 (출원 2018.12.28, 등록 2020.05.08)",
        en: "KR Patent No. 10-2110938 (Filed 2018.12.28, Registered 2020.05.08)"
      },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2073093",
      year: "2020",
      title: {
        ko: "신체 균형 측정 시스템",
        en: "Body Balance Measurement System"
      },
      inventors: {
        ko: "발명자: 김유신, 박성현",
        en: "Inventors: Yushin Kim, Seong-Hyeon Park"
      },
      detail: {
        ko: "등록 제 10-2073093 호 (출원 2018.07.10, 등록 2020.01.29)",
        en: "KR Patent No. 10-2073093 (Filed 2018.07.10, Registered 2020.01.29)"
      },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    }
  ],

  awards: [
    {
      year: "2026",
      title: {
        ko: "박사우수장학금 (이공계, AI우수장학부)",
        en: "Ph.D. Excellence Scholarship (STEM, AI Excellence Track)"
      },
      recipients: {
        ko: "박다훈",
        en: "DaHoon Park"
      },
      venue: {
        ko: "한국장학재단 (KOSAF)",
        en: "Korea Student Aid Foundation (KOSAF)"
      },
      badge: { ko: "장학금 선정", en: "Scholarship" },
      accent: true
    },
    {
      year: "2024",
      title: {
        ko: "대상 (우수포스터) — Muscle co-activation patterns of pathological gait in patients with brain injury using muscle synergy analysis",
        en: "Grand Prize (Best Poster) — Muscle co-activation patterns of pathological gait in patients with brain injury using muscle synergy analysis"
      },
      recipients: {
        ko: "육지연, 박다훈, 김유신",
        en: "Jiyeon Yuk, DaHoon Park, Yushin Kim"
      },
      venue: {
        ko: "2024 파리 올림픽 및 패럴림픽 기념 대한스포츠물리치료학회 학술대회 (2024.11.09)",
        en: "2024 KSSPT Annual Conference (Nov 9, 2024)"
      },
      badge: { ko: "대상", en: "Grand Prize" },
      accent: true
    },
    {
      year: "2024",
      title: {
        ko: "최우수상 — The Effects of Kilohertz Interferential Current for Nerve Inhibition on Gait Kinematics in Individuals with Brain Injury: A Pilot Study",
        en: "Top Excellence Award — The Effects of Kilohertz Interferential Current for Nerve Inhibition on Gait Kinematics in Individuals with Brain Injury: A Pilot Study"
      },
      recipients: {
        ko: "김종철, 박다훈, 김유신",
        en: "Jongcheol Kim, DaHoon Park, Yushin Kim"
      },
      venue: {
        ko: "2024 대한스포츠물리치료학회 학술대회 (2024.11.09)",
        en: "2024 KSSPT Annual Conference (Nov 9, 2024)"
      },
      badge: { ko: "최우수상", en: "Top Excellence" },
      accent: true
    },
    {
      year: "2024",
      title: {
        ko: "우수상 (우수포스터) — The Status of Electromyography Related National R&D Projects",
        en: "Excellence Award (Best Poster) — The Status of Electromyography Related National R&D Projects"
      },
      recipients: {
        ko: "박다훈, 김유신",
        en: "DaHoon Park, Yushin Kim"
      },
      venue: {
        ko: "2024 파리 올림픽 및 패럴림픽 기념 대한스포츠물리치료학회 학술대회 (2024.11.09)",
        en: "2024 KSSPT Annual Conference (Nov 9, 2024)"
      },
      badge: { ko: "우수상", en: "Excellence" },
      accent: true
    },
    {
      year: "2021",
      title: {
        ko: "우수 논문상 — 태권도 숙련도 차이에 따른 돌려차기 운동 가변성 비교 분석",
        en: "Best Paper Award — Comparative Analysis of Movement Variability in Taekwondo Roundhouse Kick by Skill Level"
      },
      recipients: {
        ko: "전유호, 지용석, 김유신",
        en: "Yuho Jeon, Yong-Seok Ji, Yushin Kim"
      },
      venue: {
        ko: "대한무도학회 (2021.03.30)",
        en: "Korean Alliance of Martial Arts (Mar 30, 2021)"
      },
      badge: { ko: "우수논문상", en: "Best Paper" },
      accent: true
    }
  ],

  books: [],

  /* ========================================================================
     대학원생 연구책임자(PI) 연속 선정 하이라이트
     ======================================================================== */
  projectHighlight: {
    title: {
      ko: "2024~2026년 3년 연속 한국연구재단(NRF) 석박사과정생 연구장려금 연구책임자(PI) 4건 선정",
      en: "Four Consecutive NRF Graduate Student-PI Research Grants (2024-2026)"
    },
    detail: {
      ko: "김종철(RS-2024-00397049), 육지연(RS-2024-00466214), 박다훈(RS-2025-25434201), 조민석(2026 선정)",
      en: "Jongcheol Kim (RS-2024-00397049), Jiyeon Yuk (RS-2024-00466214), DaHoon Park (RS-2025-25434201), Minseok Cho (2026)"
    }
  },

  /* ========================================================================
     수행 프로젝트 (Research & Collaborative Projects, 19건)
     분류: national(7), public(3), industry(4), student(5)
     상태: ongoing(6), completed(13)
     ======================================================================== */
  grants: [
    {
      id: "grant-2025-nrf-core",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      period: { ko: "2025.09 ~ 2028.08", en: "Sep 2025 - Aug 2028" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: {
        ko: "과학기술정보통신부, 한국연구재단(NRF) 핵심연구 유형A",
        en: "MSIT, National Research Foundation of Korea (NRF) Core Research Grant (Type A)"
      },
      code: "RS-2025-24533205",
      title: {
        ko: "균형상실 반응 기반 낙상저항력 예측모델 개발: 수용력-수행력 통합 멀티모달 분석",
        en: "Development of a Fall-Resistance Prediction Model Based on Balance-Loss Responses: Integrated Capacity-Performance Multimodal Analysis"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "비예측 지지면 이동 기반 자세조절 수용력-수행력 멀티모달 예측 프레임워크 구축 수행 중",
        en: "Developing an integrated capacity-performance multimodal prediction framework under unexpected surface perturbations"
      }
    },
    {
      id: "grant-2024-kdca-knhanes",
      cat: "public",
      catLabel: { ko: "정부, 공공 용역", en: "Public Contract" },
      period: { ko: "2024.01 ~ 2026.12", en: "Jan 2024 - Dec 2026" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: {
        ko: "질병관리청 정책연구용역 (3년 연속 주관)",
        en: "Korea Disease Control and Prevention Agency (KDCA) Policy Research (3 Consecutive Years)"
      },
      code: "",
      title: {
        ko: "국민건강영양조사 제9기 3차년도(2024) ~ 제10기 2차년도(2026) 신체활동량 측정조사 운영 및 질 관리",
        en: "Operation and Quality Management of Physical Activity Monitoring for KNHANES IX-3 (2024) through X-2 (2026)"
      },
      pi: { ko: "주관기관 청주대학교 산학협력단, 연구책임자 김유신", en: "Host: Cheongju University IACF, PI: Yushin Kim" },
      outcome: {
        ko: "전국 단위 ActiGraph 가속도계 배포, 회수, 질 관리 및 신체활동일지 DB 구축",
        en: "Nationwide ActiGraph accelerometer deployment, retrieval, quality control, and physical activity diary database operations"
      }
    },
    {
      id: "grant-2026-boardingpass",
      cat: "industry",
      catLabel: { ko: "민간, 산학", en: "Industry R&D" },
      period: { ko: "2026.09 ~ 2027.09", en: "Sep 2026 - Sep 2027" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: {
        ko: "주식회사 보딩패스 (HEIMTA, 민간 산학협력)",
        en: "BoardingPass Inc. (HEIMTA, Industry-Academic Collaboration)"
      },
      code: "IRB 1041107-202608-HR-005-01",
      title: {
        ko: "근골격계 회복을 위한 웨어러블 복합자극기의 사용성 및 효용성 평가",
        en: "Usability and Efficacy Evaluation of a Wearable Multi-Modal Stimulator for Musculoskeletal Recovery"
      },
      pi: { ko: "연구책임자 김유신, 담당 윤의열", en: "PI: Yushin Kim, Lead Researcher: Ui Yeol Yoon" },
      outcome: {
        ko: "웨어러블 복합자극기(HEIMTA Recover Pro) 사용성 및 근골격계 회복 효용성 검증 수행 중",
        en: "Evaluating usability and musculoskeletal recovery efficacy of the HEIMTA Recover Pro wearable stimulator"
      }
    },
    {
      id: "grant-2026-nrf-ms-cho",
      cat: "student",
      catLabel: { ko: "대학원생 PI, 교내", en: "Student-PI / Internal" },
      period: { ko: "2026.09 ~ 2027.08", en: "Sep 2026 - Aug 2027" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: {
        ko: "교육부, 한국연구재단(NRF) 석사과정생 연구장려금",
        en: "Ministry of Education, NRF Master's Student Research Grant"
      },
      code: { ko: "2026 신규 선정", en: "2026 Awarded" },
      title: {
        ko: "근육시너지 분석과 CNN을 활용한 노인의 낙상 위험도 예측",
        en: "Fall-Risk Prediction in Older Adults Using Muscle Synergy Analysis and CNN"
      },
      pi: { ko: "연구책임자(PI) 조민석 (지도교수 김유신)", en: "Student PI: Minseok Cho (Advisor: Yushin Kim)" }
    },
    {
      id: "grant-2025-nrf-phd-park",
      cat: "student",
      catLabel: { ko: "대학원생 PI, 교내", en: "Student-PI / Internal" },
      period: { ko: "2025.09 ~ 2027.08", en: "Sep 2025 - Aug 2027" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: {
        ko: "교육부, 한국연구재단(NRF) 박사과정생 연구장려금",
        en: "Ministry of Education, NRF Ph.D. Student Research Grant"
      },
      code: "RS-2025-25434201",
      title: {
        ko: "근육협응패턴 기반 평가체계 및 운동학습 중재의 효과 검증: 비예측적 균형상실 시 운동조절 전략 분석",
        en: "Validation of a Muscle Coordination Assessment System and Motor Learning Intervention during Unpredictable Balance Loss"
      },
      pi: { ko: "연구책임자(PI) 박다훈 (지도교수 김유신)", en: "Student PI: DaHoon Park (Advisor: Yushin Kim)" },
      outcome: {
        ko: "2026 한국장학재단 이공계 박사우수장학금 연계 선정",
        en: "Linked with 2026 KOSAF STEM Ph.D. Excellence Scholarship"
      },
      links: [
        { type: "awards", label: { ko: "수상 기록 보기", en: "View Award Record" } }
      ]
    },
    {
      id: "grant-2025-cju",
      cat: "student",
      catLabel: { ko: "대학원생 PI, 교내", en: "Student-PI / Internal" },
      period: { ko: "2025.03 ~ 2027.02", en: "Mar 2025 - Feb 2027" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: {
        ko: "청주대학교 보건의료과학연구소",
        en: "Research Institute of Health and Medical Sciences, Cheongju University"
      },
      code: { ko: "교내 특별연구과제", en: "Internal Special Grant" },
      title: {
        ko: "학술연구조성비 특별연구과제 (자세 조절 및 근육 협응 분석 연구)",
        en: "Special Academic Research Grant (Postural Control & Muscle Coordination)"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "지지면 이동 근전도 연구 118편 스크리닝 및 20편 체계적 고찰 게재",
        en: "Published systematic review of 20 of 118 support-surface translation EMG studies"
      },
      links: [
        { type: "pub", pubId: "2026-kim-aospt", label: { ko: "AOSPT (2026)", en: "AOSPT (2026)" } }
      ]
    },
    {
      id: "grant-2025-barup",
      cat: "industry",
      catLabel: { ko: "민간, 산학", en: "Industry R&D" },
      period: { ko: "2025.08 ~ 2025.12", en: "Aug 2025 - Dec 2025" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "주식회사 바럽, ㈜에스알(SR) (2025 혁신 파트너십 지원 사업)",
        en: "Barup Inc. & SR Corporation (2025 Innovation Partnership Program)"
      },
      code: "IRB 1041107-202506-HR-001-15",
      title: {
        ko: "청소카트 사용에 따른 근골격계 부담의 생체역학적 분석",
        en: "Biomechanical Analysis of Musculoskeletal Load during Cleaning Cart Operation"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "n = 28 흉추 척추기립근(T7 ES) -12.6%(p = 0.002) 및 당기기 가자미근 근부하 감소 입증",
        en: "Validated -12.6% T7 erector spinae load (p = 0.002) and lower soleus load during pulling (n = 28)"
      },
      links: [
        { type: "pub", pubId: "2025-cho-aospt-mhe", label: { ko: "AOSPT (2025)", en: "AOSPT (2025)" } }
      ]
    },
    {
      id: "grant-2023-nrf-mckenzie",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      period: { ko: "2023.06 ~ 2026.02", en: "Jun 2023 - Feb 2026" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "과학기술정보통신부, 한국연구재단(NRF) 개인기초연구(기본연구)",
        en: "MSIT, National Research Foundation of Korea (NRF) Basic Research"
      },
      code: "RS-2023-00250818",
      title: {
        ko: "스마트 헬스케어 기술을 활용한 맥켄지 운동 및 평가 시스템 개발",
        en: "Development of a McKenzie Exercise and Assessment System Using Smart Healthcare Technology"
      },
      pi: { ko: "공동연구 참여 및 IRB 책임 김유신", en: "Co-Investigator & IRB PI: Yushin Kim" },
      outcome: {
        ko: "스마트폰 관성(IMU) 센서 기반 척추 ROM 추정 알고리즘 및 AI 맥켄지 평가 시스템 연구 수행",
        en: "Developed smartphone IMU-based spinal ROM estimation and AI McKenzie assessment framework"
      },
      links: [
        { type: "pub", pubId: "2024-park-aospt-ai", label: { ko: "AOSPT (2024)", en: "AOSPT (2024)" } }
      ]
    },
    {
      id: "grant-2024-nrf-ms-yuk",
      cat: "student",
      catLabel: { ko: "대학원생 PI, 교내", en: "Student-PI / Internal" },
      period: { ko: "2024.09 ~ 2025.08", en: "Sep 2024 - Aug 2025" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "교육부, 한국연구재단(NRF) 석사과정생 연구장려금",
        en: "Ministry of Education, NRF Master's Student Research Grant"
      },
      code: "RS-2024-00466214",
      title: {
        ko: "근육 시너지 분석을 활용한 뇌병변 환자의 병적 보행 근육협응패턴 규명",
        en: "Identifying Pathological Gait Muscle Coordination Patterns in Brain Injury via Muscle Synergy Analysis"
      },
      pi: { ko: "연구책임자(PI) 육지연 (지도교수 김유신)", en: "Student PI: Jiyeon Yuk (Advisor: Yushin Kim)" },
      outcome: {
        ko: "2024 대한스포츠물리치료학회 학술대회 대상 수상",
        en: "Awarded 2024 KSSPT Annual Conference Grand Prize"
      },
      links: [
        { type: "awards", label: { ko: "수상 기록 보기", en: "View Award Record" } }
      ]
    },
    {
      id: "grant-2024-nrf-ms-kim",
      cat: "student",
      catLabel: { ko: "대학원생 PI, 교내", en: "Student-PI / Internal" },
      period: { ko: "2024.07 ~ 2025.06", en: "Jul 2024 - Jun 2025" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "교육부, 한국연구재단(NRF) 석사과정생 연구장려금",
        en: "Ministry of Education, NRF Master's Student Research Grant"
      },
      code: "RS-2024-00397049",
      title: {
        ko: "뇌병변 장애인의 경직 억제를 위한 킬로헤르츠 간섭전류 기반 새로운 관절운동시스템 개발 및 효용성 연구",
        en: "Development and Efficacy of a Kilohertz Interferential Current Joint Motor System for Spasticity Suppression in Brain Injury"
      },
      pi: { ko: "연구책임자(PI) 김종철 (지도교수 김유신)", en: "Student PI: Jongcheol Kim (Advisor: Yushin Kim)" },
      outcome: {
        ko: "2024 대한스포츠물리치료학회 학술대회 최우수상 수상",
        en: "Awarded 2024 KSSPT Annual Conference Top Excellence Award"
      },
      links: [
        { type: "awards", label: { ko: "수상 기록 보기", en: "View Award Record" } }
      ]
    },
    {
      id: "grant-2024-asean",
      cat: "public",
      catLabel: { ko: "정부, 공공 용역", en: "Public Contract" },
      period: { ko: "2024.01 ~ 2025.01", en: "Jan 2024 - Jan 2025" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "상명대학교 천안산학협력단 (ASEAN FIELD 도급 용역)",
        en: "Sangmyung University Cheonan IACF (ASEAN FIELD Contract)"
      },
      code: "2023-0030",
      title: {
        ko: "한아세안 스포츠의학교육 프로그램 KPI 분석연구",
        en: "KPI Evaluation Study of the Korea-ASEAN Sports Medicine Education Program"
      },
      pi: { ko: "수행기관 청주대학교 산학협력단, 연구책임자 김유신", en: "Executing Host: Cheongju University IACF, PI: Yushin Kim" },
      outcome: {
        ko: "ASEAN 스포츠의학교육 1, 2학기 참여율 및 만족도 KPI 분석 보고서 완료",
        en: "Completed 1st and 2nd semester participation and satisfaction KPI evaluation reports"
      }
    },
    {
      id: "grant-2021-goesan",
      cat: "public",
      catLabel: { ko: "정부, 공공 용역", en: "Public Contract" },
      period: { ko: "2021.12 ~ 2022.02", en: "Dec 2021 - Feb 2022" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "괴산군 중흥보건진료소 (지역사회 공공보건 실증)",
        en: "Jungheung Primary Health Care Post, Goesan County (Public Health Field Study)"
      },
      code: "",
      title: {
        ko: "농촌 고령자 대상 언택트 재활운동(스마트 홈트레이닝) 시범 운영 및 효과 검증",
        en: "Pilot Implementation and Validation of Untact Smart Home-Training Rehabilitation for Rural Older Adults"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "농촌 고령자 n = 20 균형(p < 0.029) 및 근력(p < 0.001) 유의 개선 검증",
        en: "Validated significant improvements in balance (p < 0.029) and lower-limb strength (p < 0.001) among rural older adults (n = 20)"
      },
      links: [
        { type: "pub", pubId: "2023-jeong-aospt", label: { ko: "AOSPT (2023)", en: "AOSPT (2023)" } }
      ]
    },
    {
      id: "grant-2021-nrc",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      period: { ko: "2021.08 ~ 2023.11", en: "Aug 2021 - Nov 2023" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "보건복지부, 국립재활원 다부처 지능형 재활운동체육 중개연구사업",
        en: "Ministry of Health and Welfare, National Rehabilitation Center (Inter-Ministerial R&D)"
      },
      code: "TRSRE-CO03",
      title: {
        ko: "지역사회복귀 장애인의 신체활동 증진을 위한 기존 부처 서비스 연계 시범 프로그램 개발 및 유효성 검증",
        en: "Development and Validation of an Inter-Ministerial Community Physical Activity Program for People with Disabilities"
      },
      pi: { ko: "주관연구책임자 김유신 (청주대학교 산학협력단)", en: "Lead PI: Yushin Kim (Cheongju University IACF)" },
      outcome: {
        ko: "전국 17개 시도 전수조사, 통합관리 플랫폼 및 지역사회 시범서비스 실증",
        en: "Nationwide 17-province survey, integrated management platform, and community pilot validation"
      },
      links: [
        { type: "pub", pubId: "2023-yoon-kjcg", label: { ko: "KJCG (2023)", en: "KJCG (2023)" } }
      ]
    },
    {
      id: "grant-2021-nrf-tini",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      period: { ko: "2021.06 ~ 2024.02", en: "Jun 2021 - Feb 2024" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "과학기술정보통신부, 한국연구재단(NRF) 개인기초연구(기본연구)",
        en: "MSIT, National Research Foundation of Korea (NRF) Basic Research"
      },
      code: "2021R1F1A1063644",
      title: {
        ko: "전기신경전도억제 기술을 응용한 관절운동재활 시스템 개발",
        en: "Development of a Joint Motor Rehabilitation System Applying Electrical Nerve Conduction Inhibition"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "n = 31 TINI 불편감 VAS 3.81 vs 5.18(p = 0.014) 및 압통 역치 30분 유지, 발목로봇 51~61% 발등굽힘 증가",
        en: "TINI discomfort VAS 3.81 vs. 5.18 (p = 0.014), 30 min PPT retention, and pre-swing (51-61%) robotic dorsiflexion gain"
      },
      links: [
        { type: "pub", pubId: "2023-park-scirep", label: { ko: "Scientific Reports (2023)", en: "Scientific Reports (2023)" } },
        { type: "pub", pubId: "2023-kim-gaitpost", label: { ko: "Gait & Posture (2023)", en: "Gait & Posture (2023)" } }
      ]
    },
    {
      id: "grant-2021-keit",
      cat: "industry",
      catLabel: { ko: "민간, 산학", en: "Industry R&D" },
      period: { ko: "2021.04 ~ 2023.12", en: "Apr 2021 - Dec 2023" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "케어룸의료산업(주), 산업통상자원부 KEIT (산학연 공동)",
        en: "CareRoom Medical Industry Co. & MOTIE KEIT (Industry-Academia-Institute R&D)"
      },
      code: "20015172",
      title: {
        ko: "요양 고령자의 운동관리 편의성을 높이기 위한 모션베드와 운동기기 도킹 디자인 및 기술 기반 ICT 재활운동관리 시스템 개발",
        en: "Development of Motion-Bed Docking Exercise Design and ICT Rehabilitation Exercise Management System for Care-Facility Older Adults"
      },
      pi: { ko: "공동연구개발기관 책임자 김유신 (청주대학교 산학협력단)", en: "Co-R&D Lead: Yushin Kim (Cheongju University IACF)" },
      outcome: {
        ko: "고령자 침상 도킹형 운동 프로토콜 개발 및 만족도, 효용성 실증 완료",
        en: "Developed bed-docking exercise protocol for older adults and completed usability and satisfaction validation"
      }
    },
    {
      id: "grant-2020-nrf-spine",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      period: { ko: "2020 ~ 2022", en: "2020 - 2022" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "과학기술정보통신부, 한국연구재단(NRF) 개인기초연구(기본연구)",
        en: "MSIT, National Research Foundation of Korea (NRF) Basic Research"
      },
      code: "2020R1F1A1077139",
      title: {
        ko: "스마트폰 카메라를 이용한 인공지능 기반 척추 관절 가동성 평가 시스템 개발 및 검증",
        en: "Development and Validation of an AI-Based Spinal Joint Mobility Assessment System Using a Smartphone Camera"
      },
      pi: { ko: "공동연구 참여 및 IRB 책임 김유신", en: "Co-Investigator & IRB Lead: Yushin Kim" },
      outcome: {
        ko: "n = 15 단일 스마트폰 6방향 경부 ROM 추정 Adjusted R² 0.747~0.851 (p < 0.01)",
        en: "6-direction cervical ROM estimation with single smartphone camera achieved Adjusted R² = 0.747-0.851 (p < 0.01, n = 15)"
      },
      links: [
        { type: "pub", pubId: "2024-park-aospt-ai", label: { ko: "AOSPT (2024)", en: "AOSPT (2024)" } }
      ]
    },
    {
      id: "grant-2018-goodball",
      cat: "industry",
      catLabel: { ko: "민간, 산학", en: "Industry R&D" },
      period: { ko: "2018.10 ~ 2019.10", en: "Oct 2018 - Oct 2019" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "민간 제품 임상 실증 (CRIS 등록)",
        en: "Industry Product Clinical Validation (CRIS Registered)"
      },
      code: "KCT0009844",
      title: {
        ko: "마사지볼(굿볼)을 활용한 가정 운동 프로그램이 목 통증 완화 및 운동 기능 개선에 미치는 영향",
        en: "Effects of a Home Exercise Program Using a Soft Massage Ball (GoodBall) on Neck Pain Relief and Motor Function"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "국제 학술지(Complementary Therapies in Medicine, SCI) 게재 완료",
        en: "Published in Complementary Therapies in Medicine (SCI)"
      },
      links: [
        { type: "pub", pubId: "2019-kim-ctim", label: { ko: "CTIM (2019)", en: "CTIM (2019)" } }
      ]
    },
    {
      id: "grant-2018-nrf",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      period: { ko: "2018.03 ~ 2021.02", en: "Mar 2018 - Feb 2021" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "과학기술정보통신부, 한국연구재단(NRF) 신진연구",
        en: "MSIT, National Research Foundation of Korea (NRF) Young Researcher Grant"
      },
      code: "2018R1C1B6008265",
      title: {
        ko: "뇌손상 환자의 발목 경직 억제 및 보행 능력 개선을 위한 비수술적 전기 자극 기술 개발 및 응용",
        en: "Non-Surgical Electrical Stimulation for Suppressing Ankle Spasticity and Improving Gait in Brain Injury"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "경피성 전기신경억제 원천 특허 등록(제 10-2238627 호) 및 국제 학술지 발표",
        en: "Granted foundational KR Patent No. 10-2238627 and published in J. Neural Engineering"
      },
      links: [
        { type: "pub", pubId: "2019-kim-jne", label: { ko: "J. Neural Eng. (2019)", en: "J. Neural Eng. (2019)" } },
        { type: "patents", label: { ko: "특허 제 10-2238627 호", en: "Patent No. 10-2238627" } }
      ]
    },
    {
      id: "grant-2017-nrf",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      period: { ko: "2017.09 ~ 2018.08", en: "Sep 2017 - Aug 2018" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: {
        ko: "과학기술정보통신부, 한국연구재단(NRF)",
        en: "MSIT, National Research Foundation of Korea (NRF)"
      },
      code: "",
      title: {
        ko: "뇌 손상 환자에게 발생하는 비자발적 신경 전도 억제를 위한 비침습형 전기 치료 기술 개발",
        en: "Non-Invasive Electrical Therapy for Suppressing Involuntary Nerve Conduction in Brain Injury"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" }
    }
  ],

  projectPartners: {
    label: {
      ko: "주요 연구 지원 및 협력기관",
      en: "Funding & Research Partners"
    },
    items: {
      ko: "미국 NIH Clinical Center | 질병관리청 | 국립재활원 | 한국연구재단(NRF) | 한국산업기술평가관리원(KEIT) | (사)대한스포츠재활사협회(KASRaT) | ㈜바럽, ㈜에스알, 케어룸의료산업㈜, ㈜보딩패스",
      en: "NIH Clinical Center (USA) | KDCA | National Rehabilitation Center | NRF Korea | KEIT | KASRaT | Industry Partners (Barup, SR, CareRoom, BoardingPass)"
    }
  },

  /* ========================================================================
     공식 채널, 참여 안내 및 자주 묻는 질문 (FAQ)
     ======================================================================== */
  outreach: {
    youtube: {
      handle: "@SportsRehab_cju_MSLab",
      url: "https://www.youtube.com/@SportsRehab_cju_MSLab",
      title: {
        ko: "운동과학연구실 공식 YouTube 채널",
        en: "MSLab Official YouTube Channel"
      },
      desc: {
        ko: "청주대학교 스포츠재활학과 전공 실습, 근전도 및 생체역학 실험 소개, KASRaT 교육인증 학과 안내와 학술 근거 기반 움직임 해설을 공유합니다.",
        en: "Shares sports rehabilitation lab practice, EMG and biomechanics demonstrations, KASRaT accreditation guidance, and evidence-based movement explainers."
      },
      videos: [
        {
          date: "2026.10",
          tag: { ko: "실험 검증", en: "Lab Validation" },
          title: {
            ko: "헤임타 신제품 효과 검증 실험",
            en: "Product Biomechanical Validation Experiment"
          },
          url: "https://www.youtube.com/watch?v=_HCaWx69tFA"
        },
        {
          date: "2026.09",
          tag: { ko: "학과 안내", en: "Dept. Guide" },
          title: {
            ko: "다시 뛰는 순간을 설계하는 사람, 스포츠재활사",
            en: "Designing the Return to Movement: Sport Rehabilitator"
          },
          url: "https://www.youtube.com/watch?v=hoW62bYpG30"
        },
        {
          date: "2026.11",
          tag: { ko: "전공 실습", en: "Lab Practice" },
          title: {
            ko: "[스포츠테이핑] 무지외반증 테이핑 방법",
            en: "Sports Taping Practice: Hallux Valgus"
          },
          url: "https://www.youtube.com/watch?v=Ahe3s3C7sRI"
        }
      ],
      cta: { ko: "공식 채널 바로가기", en: "Visit Official Channel" }
    }
  },

  joinTracks: [
    {
      badge: { ko: "학부생", en: "Undergrad" },
      title: { ko: "학부 연구참여", en: "Undergraduate Research" },
      desc: {
        ko: "학기 중 및 방학 연구참여로 3차원 동작분석, 무선 근전도 계측과 학술대회 발표의 기초를 익힙니다.",
        en: "Join during semesters or breaks to learn 3D motion capture, wireless EMG acquisition, and conference presentation."
      }
    },
    {
      badge: { ko: "대학원", en: "Graduate" },
      title: { ko: "석사, 박사과정 진학", en: "M.S. & Ph.D. Programs" },
      desc: {
        ko: "보건의료대학원 스포츠의학과(석사) 및 일반대학원 보건의료학과 물리치료전공(박사)에서 전일제 중심의 심화 연구를 수행합니다.",
        en: "Pursue full-time M.S. (Sports Medicine) or Ph.D. (Physical Therapy, Health Sciences) research in movement science and rehabilitation."
      }
    },
    {
      badge: { ko: "산학, 임상", en: "Collaboration" },
      title: { ko: "임상 및 산업체 공동연구", en: "Clinical & Industry R&D" },
      desc: {
        ko: "의료기관 임상 평가, 작업 생체역학, 웨어러블 및 재활기기 유효성 검증 등 근거 기반 공동연구를 수행합니다.",
        en: "Conduct evidence-based collaborative studies in clinical gait/EMG evaluation, ergonomics, and rehabilitation device validation."
      }
    }
  ],

  gradSupport: {
    heading: {
      ko: "연구 지원 및 학술 성장 환경",
      en: "Graduate Research Support & Training Environment"
    },
    items: [
      {
        num: "01",
        title: { ko: "학위 과정 및 진학 경로", en: "Degree Programs & Pathways" },
        desc: {
          ko: "석사과정은 보건의료대학원 스포츠의학과, 박사과정은 일반대학원 보건의료학과 물리치료전공으로 진학하며 석사 졸업 후 박사 연계 진학도 가능합니다. 전일제 연구 참여를 적극 권장하며 직장 병행 등 수업 중심 진학도 사전 상담 가능합니다(지원 자격은 각 모집요강 기준).",
          en: "M.S. candidates enroll in Sports Medicine (Graduate School of Health & Medical Sciences) and Ph.D. candidates in Physical Therapy (General Graduate School), with an M.S.-to-Ph.D. pathway. Full-time research is strongly encouraged, and coursework-focused inquiries are also welcome per university admissions guidelines."
        }
      },
      {
        num: "02",
        title: { ko: "과제 참여 인건비 및 국가 장려금 지도", en: "Stipends & National Fellowships" },
        desc: {
          ko: "국가 R&D, 정부 정책용역, 민간 산학 과제를 활발히 수행하며 전일제 참여 대학원생은 과제 기준 및 대학 산학협력단 규정에 따라 연구 인건비를 지원받을 수 있습니다. 한국연구재단(NRF) 석박사과정생 연구장려금(2024~2026년 4건)과 박사우수장학금(1건) 도전을 체계적으로 지도합니다(교내 장학은 모집요강 기준).",
          en: "Full-time graduate researchers participating in active national R&D, policy, or industry contracts may receive research stipends under project and CJU IACF regulations. We systematically mentor NRF Graduate Student-PI fellowships (4 awarded in 2024-2026) and national scholarships (institutional aid follows CJU guidelines)."
        }
      },
      {
        num: "03",
        title: { ko: "실전 계측 역량 및 진로, 유학", en: "Hands-On Skills & Global Paths" },
        desc: {
          ko: "OptiTrack 14대, DELSYS 16ch EMG, AMTI 지면반력기, Visual3D, Python 및 MATLAB을 실제 프로젝트에서 직접 다루며 주저자 논문 투고와 학술대회 발표(2024 KSSPT 대상, 최우수상, 우수상)를 수행합니다. 이를 바탕으로 국내 박사 진학, 해외 유학(학부 연구원 독일 유학 등), 산학협력단 연구원, 임상 및 헬스케어 R&D 분야로 진출할 역량을 기릅니다.",
          en: "Students directly operate 14-camera OptiTrack, 16-channel DELSYS EMG, AMTI force plates, Visual3D, Python, and MATLAB to publish first-author papers and present at major conferences. This training prepares graduates for domestic Ph.D. programs, international study (including an undergraduate researcher who advanced to Germany), research institutes, clinical rehab, and healthcare R&D."
        }
      },
      {
        num: "04",
        title: { ko: "사전 연구실 견학 및 면담", en: "Pre-Application Visit & Meeting" },
        desc: {
          ko: "진학을 고민하는 학생은 지원 전 연구실을 방문해 계측 장비를 직접 살펴보고 지도교수 및 재학생과 사전 면담을 나눌 수 있습니다. 현재 전용 연구공간을 보건의료과학대학(08동)으로 이전 추진 중(임시 공간 운영)이므로, 희망 일정과 관심 분야를 적어 이메일(kimy@cju.ac.kr)로 사전 문의해 주시면 최신 호실과 일정을 안내해 드립니다.",
          en: "Prospective applicants are welcome to visit the lab before applying to observe measurement systems and meet the PI and current students. Because our dedicated lab is currently operating in a temporary space ahead of relocating to Bldg. 08 (College of Health & Medical Sciences), please email kimy@cju.ac.kr in advance for the current room number and schedule."
        }
      }
    ]
  },

  faq: [
    {
      q: {
        ko: "학부생도 연구실에 참여할 수 있나요?",
        en: "Can undergraduate students participate in the lab?"
      },
      a: {
        ko: "네. 스포츠재활학과 및 관련 전공 학부생 중 생체역학, 근전도 계측, 재활 연구에 관심이 있다면 학기 중 또는 방학 연구참여로 지원할 수 있습니다. 실제 학부 연구참여 경험을 바탕으로 국내 대학원 진학 및 독일 등 해외 유학으로 이어진 사례가 있으며, 간단한 관심 분야와 학년을 적어 이메일(kimy@cju.ac.kr)로 문의해 주세요.",
        en: "Yes. Undergraduate students interested in biomechanics, EMG measurement, or rehabilitation research may join during the semester or breaks. Past undergraduate researchers have advanced to domestic graduate programs as well as study abroad in Germany. Please email kimy@cju.ac.kr with your academic year and interests."
      }
    },
    {
      q: {
        ko: "대학원 진학 시 특정 전공이나 프로그래밍 경험이 필수인가요?",
        en: "Is a specific degree or programming background required for graduate admission?"
      },
      a: {
        ko: "물리치료학, 스포츠재활학, 체육학, 의공학 등 다양한 배경의 지원자를 환영합니다. MATLAB, Python, Visual3D 등 분석 도구는 입학 후 연구실 세미나와 실제 프로젝트 수행 과정에서 단계적으로 익힐 수 있습니다.",
        en: "Applicants from physical therapy, sports rehabilitation, kinesiology, and biomedical engineering are all welcome. Tools such as MATLAB, Python, and Visual3D can be learned step by step through lab seminars and hands-on projects."
      }
    },
    {
      q: {
        ko: "대학원 진학 시 연구 인건비나 국가 연구장려금 지원 기회가 있나요?",
        en: "Are research stipends or national fellowship opportunities available for graduate students?"
      },
      a: {
        ko: "연구실은 국가 R&D, 정부 용역, 민간 산학 과제를 적극 수행하고 있으며, 전일제(미취업) 연구 참여 여부, 과제 참여율 및 청주대학교 산학협력단 규정에 따라 인건비 지급이 가능합니다. 또한 한국연구재단(NRF) 석박사과정생 연구장려금(개인 PI) 및 국가 우수 장학금 도전을 체계적으로 지원하며, 세부 사항은 대학원 모집요강과 사전 면담 시 안내해 드립니다.",
        en: "MSLab actively conducts national R&D, government, and industry projects. Research stipends depend on full-time (non-employed) participation, project allocation, and CJU IACF regulations. We also systematically mentor NRF Student-PI grant and national scholarship applications; details follow official CJU guidelines and are discussed during pre-admission meetings."
      }
    },
    {
      q: {
        ko: "지원 전에 연구실 견학이나 사전 면담을 먼저 받아볼 수 있나요?",
        en: "Can I visit the lab and meet the PI before applying?"
      },
      a: {
        ko: "네. 진학을 검토 중인 학생은 연구실 방문 견학 및 지도교수, 재학생과의 사전 면담이 가능합니다. 현재 연구실이 보건의료과학대학(08동)으로 이전 준비 중(임시 공간 운영)이므로, 최신 호실 안내와 실험 일정 조율을 위해 방문 전 이메일(kimy@cju.ac.kr)로 사전 예약을 꼭 부탁드립니다.",
        en: "Yes. Prospective students may tour the lab and meet with the PI and current researchers before applying. Because the lab is currently operating in a temporary space ahead of relocating to Bldg. 08 (College of Health & Medical Sciences), please email kimy@cju.ac.kr in advance for the current room number and experiment schedule."
      }
    },
    {
      q: {
        ko: "연구실 상담이나 진학 문의 시 무엇을 준비해 보내면 좋나요?",
        en: "What should I include when emailing about joining the lab?"
      },
      a: {
        ko: "간단한 자기소개(소속, 학년 또는 임상, 현장 경력), 관심 있는 연구 분야(근육시너지, TINI, 3D 동작분석, 디지털 재활 중 선택 또는 자유 기재), 희망 과정(학부 참여, 석사 전일제 또는 수업 중심, 박사 등)과 면담 희망 일정을 이메일로 보내 주시면 일정을 안내해 드립니다.",
        en: "Please send a brief introduction (affiliation, academic year, or clinical/professional background), your research interests (muscle synergy, TINI, 3D biomechanics, or digital rehab), your target program (undergraduate, full-time or coursework M.S., or Ph.D.), and preferred meeting dates."
      }
    },
    {
      q: {
        ko: "임상 기관이나 산업체의 장비 활용 및 공동연구 협력도 가능한가요?",
        en: "Does MSLab collaborate with hospitals or industry partners?"
      },
      a: {
        ko: "가능합니다. 수동운반장비 인체공학 검증, 웨어러블 및 재활 보조기기 유효성 평가, 병원 임상 보행 및 근전도 분석 등 다양한 산학, 임상 공동연구를 수행해 왔습니다. 구체적인 연구 목적과 일정을 이메일(kimy@cju.ac.kr)로 공유해 주시면 협의 가능합니다.",
        en: "Yes. We actively collaborate on ergonomic equipment evaluation, wearable and rehabilitation device validation, and clinical gait/EMG studies. Please share your project scope and timeline by email (kimy@cju.ac.kr)."
      }
    }
  ],

  /* ========================================================================
     UI 공통 다국어 사전 (i18n — v6.0)
     ======================================================================== */
  i18n: {
    ko: {
      newsShowAll: "전체 소식",
      newsCollapse: "접기",
      trackDetailBtn: "실증 데이터 및 대표 논문",
      trackEvidenceLabel: "핵심 실증",
      drawerSectionMetrics: "핵심 출판 실증 지표",
      drawerSectionTable: "출판 연구 정량 데이터",
      drawerTableColStudy: "출판 연구",
      drawerTableColSample: "대상 및 조건",
      drawerTableColFinding: "주요 실증 결과",
      drawerSectionFigures: "출판 결과 그림 및 실물",
      drawerSectionProtocol: "연구 방법 및 측정 프로토콜",
      drawerSectionEquip: "주요 활용 장비",
      drawerSectionProjects: "연관 수행 프로젝트",
      drawerSectionPapers: "연관 대표 논문",
      drawerCtaAll: "이 분야 논문 전체 보기",
      drawerClose: "닫기",
      drawerFigZoom: "크게 보기 ↗",
      projCatLabels: {
        all: "전체",
        national: "국가 R&D",
        public: "정부, 공공 용역",
        industry: "민간, 산학",
        student: "대학원생 PI, 교내"
      },
      projOngoingOnly: "진행 중만 보기",
      projRailSummary: function (ongoing, completed) {
        return "진행 중 " + ongoing + "건, 완료 " + completed + "건";
      },
      projEmpty: "선택한 조건에 해당하는 프로젝트가 없습니다.",
      projOutcomeLabel: "검증 성과",
      piContact: "연락처 및 공간 안내",
      piOffice: "교수연구실",
      piLabRoom: "연구실",
      piDeptOffice: "학과 사무실",
      piPhone: "전화",
      piEmail: "이메일",
      piInterests: "주요 연구 분야",
      piCourses: "주요 담당 교과목",
      piEducation: "학력",
      piCareer: "주요 경력",
      piActivities: "대외 학술활동",
      piPrintBtn: "약력 인쇄, PDF",
      alumniNote: "육지연 연구원(2023~2025 석사)은 본 연구실 석사 졸업 후 산학협력단 전일제 연구원으로 재직 중이며, 이외에도 다수의 학부 연구참여생을 배출하였습니다.",
      memberPapersBtn: "논문 보기",
      memberProjectBtn: "수행 과제 보기",
      memberAwardsBtn: "수상 기록 보기",
      memberPaperCountUnit: "편",
      lightboxPrev: "이전 항목",
      lightboxNext: "다음 항목",
      lightboxTracks: "연계 연구 분야",
      lightboxSeePubs: "관련 분야 논문 보기",
      ytFeaturedHeading: "대표 공개 영상",
      indexLabels: {
        all: "전체",
        intl: "국제 저널",
        kci: "국내 KCI",
        invited: "초청"
      },
      badgeShort: {
        intl: "국제 저널",
        kci: "국내 KCI",
        invited: "초청"
      },
      yearAll: "전체 연도",
      memberAll: "전체 저자",
      authorChipsLabel: "저자",
      activeTrackPrefix: "연구 분야",
      activeMemberPrefix: "구성원",
      activeAlumniPrefix: "졸업생",
      activeYearPrefix: "연도",
      matchedStatus: function (shown, matched, total) {
        if (matched === total && shown < matched) {
          return "총 " + total + "편 중 최신 " + shown + "편 표시";
        }
        return "총 " + total + "편 중 " + matched + "편 일치";
      },
      priorMatchedStatus: function (matched, total) {
        return "대표 국제 저널 " + total + "편 중 " + matched + "편 표시 (2010~2017 전체 32편)";
      },
      moreExpand: function (remaining) {
        return "나머지 논문 더 보기 (" + remaining + "편)";
      },
      moreCollapse: "최신 10편만 보기",
      citeBtn: "인용",
      citeClose: "닫기",
      copyApa: "APA 복사",
      copyBibtex: "BibTeX 복사",
      copiedApa: "APA 7판 인용 형식이 복사되었습니다.",
      copiedBibtex: "BibTeX 서지 정보가 복사되었습니다.",
      copiedEmail: "지도교수 이메일(kimy@cju.ac.kr)이 복사되었습니다.",
      copyFailed: "복사에 실패했습니다. 텍스트를 직접 선택해 복사해 주세요.",
      patentsHeading: function (n) { return "국내 등록 특허 (청주대학교 산학협력단, " + n + "건)"; },
      awardsHeading: function (n) { return "학술 수상 및 장학 (" + n + "건)"; },
      pubSecSub: function (mslab, prior, patents, awards) {
        return "2018년 설립 이후 논문 " + mslab + "편, 이전 주요 업적 " + prior + "편, 국내 등록 특허 " + patents + "건, 학술 수상 및 장학 " + awards + "건입니다.";
      },
      tabPriorCount: "대표 12 / 총 32"
    },
    en: {
      newsShowAll: "All News",
      newsCollapse: "Collapse",
      trackDetailBtn: "Study Data & Papers",
      trackEvidenceLabel: "Key Findings",
      drawerSectionMetrics: "Published Empirical Highlights",
      drawerSectionTable: "Published Quantitative Study Data",
      drawerTableColStudy: "Published Study",
      drawerTableColSample: "Sample & Protocol",
      drawerTableColFinding: "Empirical Findings",
      drawerSectionFigures: "Published Figures & Lab Hardware",
      drawerSectionProtocol: "Methodology & Measurement Protocol",
      drawerSectionEquip: "Primary Equipment",
      drawerSectionProjects: "Related Projects",
      drawerSectionPapers: "Representative Publications",
      drawerCtaAll: "View All Papers in This Track",
      drawerClose: "Close",
      drawerFigZoom: "Enlarge ↗",
      projCatLabels: {
        all: "All",
        national: "National R&D",
        public: "Public Contracts",
        industry: "Industry R&D",
        student: "Student-PI & Internal"
      },
      projOngoingOnly: "Ongoing Only",
      projRailSummary: function (ongoing, completed) {
        return ongoing + " Ongoing, " + completed + " Completed";
      },
      projEmpty: "No projects match the selected filters.",
      projOutcomeLabel: "Verified Outcome",
      piContact: "Contact & Lab Locations",
      piOffice: "Office",
      piLabRoom: "Research Lab",
      piDeptOffice: "Dept. Office",
      piPhone: "Phone",
      piEmail: "Email",
      piInterests: "Research Interests",
      piCourses: "Courses Taught",
      piEducation: "Education",
      piCareer: "Career",
      piActivities: "Professional Activities",
      piPrintBtn: "Print CV, PDF",
      alumniNote: "Jiyeon Yuk (M.S. 2023-2025) continues as a full-time researcher under the CJU Industry-Academic Cooperation Foundation. MSLab has also trained numerous undergraduate research assistants.",
      memberPapersBtn: "Papers",
      memberProjectBtn: "View Project",
      memberAwardsBtn: "View Award",
      memberPaperCountUnit: "",
      lightboxPrev: "Previous item",
      lightboxNext: "Next item",
      lightboxTracks: "Linked Research Tracks",
      lightboxSeePubs: "See Related Publications",
      ytFeaturedHeading: "Featured Public Videos",
      indexLabels: {
        all: "All",
        intl: "International",
        kci: "KCI",
        invited: "Invited"
      },
      badgeShort: {
        intl: "Intl",
        kci: "KCI",
        invited: "Invited"
      },
      yearAll: "All Years",
      memberAll: "All Authors",
      authorChipsLabel: "Author",
      activeTrackPrefix: "Track",
      activeMemberPrefix: "Member",
      activeAlumniPrefix: "Alumni",
      activeYearPrefix: "Year",
      matchedStatus: function (shown, matched, total) {
        if (matched === total && shown < matched) {
          return "Showing latest " + shown + " of " + total + " publications";
        }
        return "Showing " + matched + " of " + total + " publications";
      },
      priorMatchedStatus: function (matched, total) {
        return "Showing " + matched + " of " + total + " selected international papers (32 total, 2010-2017)";
      },
      moreExpand: function (remaining) {
        return "Show remaining " + remaining + " papers (2018-2023)";
      },
      moreCollapse: "Show latest 10 only",
      citeBtn: "Cite",
      citeClose: "Close",
      copyApa: "Copy APA",
      copyBibtex: "Copy BibTeX",
      copiedApa: "APA 7th citation copied to clipboard.",
      copiedBibtex: "BibTeX entry copied to clipboard.",
      copiedEmail: "PI email address (kimy@cju.ac.kr) copied.",
      copyFailed: "Copy failed. Please select and copy the text manually.",
      patentsHeading: function (n) { return "Registered Korean Patents (Cheongju University IACF, " + n + ")"; },
      awardsHeading: function (n) { return "Academic Awards & Scholarships (" + n + ")"; },
      pubSecSub: function (mslab, prior, patents, awards) {
        return mslab + " articles since 2018, " + prior + " prior PI works, " + patents + " registered patents, and " + awards + " awards & scholarships.";
      },
      tabPriorCount: "12 of 32"
    }
  }
};
