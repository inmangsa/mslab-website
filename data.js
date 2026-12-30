/* ==========================================================================
   청주대학교 스포츠재활학과 운동과학연구실 (MSLab) 단일 데이터 원천 (data.js v8.0)
   - 코멘트 전량 및 기존 홈페이지/특허자료/장비자료 전면 통합
   - 고등학생도 이해하기 쉬운 시각 중심 연구 소개 + 엄선 대표 논문 쇼케이스
   - 국내외 특허 18건(등록 9건, 출원 9건), 자체개발 기술 9종, 생체역학 계측장비 및 S/W 9종, 운동생리/체성분/근력/감각 평가 장비 11종, 연구 및 전공 실습 공간 5실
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
      ko: "청주대학교 보건의료과학대학 스포츠재활학과 운동과학연구실(Movement Science Lab, MSLab) 공식 웹사이트. 자세 조절, 근육시너지, 경피 전기신경억제(TINI), 3차원 생체역학, 디지털 재활 연구.",
      en: "Official website of Movement Science Lab (MSLab), Department of Sports Rehabilitation, Cheongju University. Research in postural control, muscle synergy, TINI, 3D biomechanics, and digital rehabilitation."
    },
    dept: {
      ko: "청주대학교 보건의료과학대학 스포츠재활학과",
      en: "Department of Sports Rehabilitation, Cheongju University"
    },
    priorTotalCount: 32,
    email: "kimy@cju.ac.kr",
    office: {
      ko: "교수연구동(10동) 115호",
      en: "Room 115, Faculty Bldg. (Bldg. 10)"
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
     최신 소식 (News & Highlights, 7건)
     ======================================================================== */
  news: [
    {
      id: "news-2026-cho-nrf",
      date: "2026",
      category: { ko: "과제선정", en: "Grant" },
      catKey: "grant",
      title: {
        ko: "조민석 석사과정, 한국연구재단(NRF) 석사과정생 연구장려금 선정",
        en: "Minseok Cho selected for NRF Master's Student Research Grant"
      },
      summary: {
        ko: "근육시너지 분석과 인공지능(CNN)을 활용한 노인의 낙상 위험도 예측 연구",
        en: "Fall-risk prediction in older adults using muscle synergy analysis and CNN."
      },
      link: "#projects",
      action: { type: "openProjects", cat: "national", projectId: "grant-2026-nrf-ms-cho" }
    },
    {
      id: "news-2026-kasrat-cert",
      date: "2026",
      category: { ko: "교육인증", en: "Accreditation" },
      catKey: "accreditation",
      title: {
        ko: "청주대 스포츠재활학과, (사)대한스포츠재활사협회(KASRaT) 교육인증 학과 선정",
        en: "Dept. of Sports Rehabilitation accredited by KASRaT"
      },
      summary: {
        ko: "졸업 시 스포츠재활사 자격시험 응시 연계 교육과정 인증 획득",
        en: "Curriculum accredited for Sport Rehabilitator certification eligibility."
      },
      link: "#contact"
    },
    {
      id: "news-2026-kdca",
      date: "2026",
      category: { ko: "국가용역", en: "National Project" },
      catKey: "grant",
      title: {
        ko: "질병관리청 국민건강영양조사 신체활동량 측정조사 운영 3년 연속 주관",
        en: "Selected 3 consecutive years by KDCA for KNHANES physical activity monitoring"
      },
      summary: {
        ko: "전국 단위 신체활동량 측정조사 운영 및 데이터 질 관리 수행",
        en: "Leading national physical activity data operations and quality control."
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
        ko: "스쿼트 근육 협응 비교(JAB) 및 자세조절 방법론 고찰(AOSPT) 게재",
        en: "Published squat coordination (JAB) and postural control review (AOSPT)"
      },
      summary: {
        ko: "숙련도별 스쿼트 근육시너지 비교와 지지면 이동 자세조절 연구 발표",
        en: "Published squat coordination analysis in JAB and perturbation EMG review in AOSPT."
      },
      link: "#publications",
      action: { type: "filterYear", value: "2026" }
    },
    {
      id: "news-2025-nrf-dual",
      date: "2025",
      category: { ko: "과제선정", en: "Grants" },
      catKey: "grant",
      title: {
        ko: "한국연구재단(NRF) 핵심연구 및 박사과정생 연구장려금 동시 선정",
        en: "Simultaneous NRF Core Research Grant & Ph.D. Research Fellowship Awarded"
      },
      summary: {
        ko: "김유신 교수 낙상저항력 예측모델 개발 및 박다훈 박사과정 균형상실 운동조절 연구 선정",
        en: "Prof. Yushin Kim (Core Research) and DaHoon Park (Ph.D. Research Fellowship)."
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
        ko: "Human Movement Science, 미국 NIH 공동연구 등 학술 논문 5편 발표",
        en: "Five peer-reviewed 2025 articles including HMS and NIH collaboration"
      },
      summary: {
        ko: "스쿼트 근육시너지, 뇌성마비 아동 보행(NIH 공동연구), 수동운반장비 생체역학 연구 게재",
        en: "Covers squat synergy, pediatric gait with NIH, and ergonomic equipment biomechanics."
      },
      link: "#publications",
      action: { type: "filterYear", value: "2025" }
    },
    {
      id: "news-2024-ksspt",
      date: "2024",
      category: { ko: "학술수상", en: "Awards" },
      catKey: "award",
      title: {
        ko: "대한스포츠물리치료학회 학술대회 대상, 최우수상, 우수상 동시 수상",
        en: "Triple Awards (Grand Prize, Top Excellence & Excellence) at KSSPT"
      },
      summary: {
        ko: "대상(육지연, 박다훈, 김유신), 최우수상(김종철), 우수상(박다훈, 김유신) 수상",
        en: "Grand Prize (J. Yuk et al.), Top Excellence (J. Kim), and Excellence (D. Park et al.)."
      },
      link: "#publications",
      action: { type: "openTab", value: "patents" }
    }
  ],

  /* ========================================================================
     4대 연구 분야 (고등학생 눈높이 쉬운 설명 + 멀티 포토 3장 + 엄선 대표 논문)
     ======================================================================== */
  researchTracks: [
    {
      id: "synergy",
      title: {
        ko: "자세 조절과 근육 협응 (근육시너지)",
        en: "Postural Control & Muscle Synergy"
      },
      enSubtitle: "Postural Perturbation & Muscle Synergy",
      easyQuestion: {
        ko: "갑자기 발을 헛디뎠을 때, 우리 몸의 근육들은 어떻게 팀워크를 맞춰 넘어지지 않을까요?",
        en: "How do dozens of muscles coordinate as a team to keep you upright when you slip?"
      },
      desc: {
        ko: "갑작스러운 바닥 흔들림, 걷기, 스쿼트처럼 복잡한 움직임 속에서 여러 근육이 하나의 팀처럼 함께 작동하는 패턴(근육시너지)을 무선 근전도와 모션캡처로 밝히고, 낙상 예방과 뇌성마비, 뇌졸중 보행 재활에 적용합니다.",
        en: "We measure how multiple muscles coordinate together as functional teams (muscle synergies) during slips, walking, and squatting, applying these insights to fall prevention and neurorehabilitation."
      },
      easyPoints: [
        {
          ko: "수십 개 근육을 따로따로 제어하는 대신, 뇌가 근육들을 몇 개의 팀(시너지)으로 묶어 움직임을 조절하는 원리를 연구합니다.",
          en: "Reveals how the brain groups muscles into coordinated teams rather than controlling each muscle independently."
        },
        {
          ko: "갑자기 바닥이 움직이는 자세교란 플랫폼에서 어르신이나 환자가 넘어지지 않고 버티는 힘(낙상저항력)을 측정합니다.",
          en: "Tests balance recovery and fall resistance on a motorized platform that triggers unexpected surface slips."
        },
        {
          ko: "국가대표 선수, 일반인, 뇌성마비 아동의 근육 팀워크 차이를 비교해 맞춤형 재활 훈련법을 설계합니다.",
          en: "Compares muscle coordination across elite athletes, typical adults, and children with cerebral palsy."
        }
      ],
      gallery: [
        {
          mediaId: "photo-perturb-real",
          src: "assets/photo-perturb-real.jpg",
          width: 1100,
          height: 804,
          fit: "cover",
          bg: "#f4f5f7",
          caption: { ko: "1. 실제 실험: 안전 하네스를 착용한 자세교란 플랫폼 균형 회복 측정", en: "1. Experiment: Balance recovery test on the perturbation platform" }
        },
        {
          mediaId: "fig-synergy-concept",
          src: "assets/fig-synergy-concept.jpg",
          width: 850,
          height: 574,
          fit: "contain",
          bg: "#ffffff",
          caption: { ko: "2. 분석 원리: 다채널 근전도에서 근육 팀워크(시너지)를 추출하는 과정", en: "2. Method: Extracting muscle synergy teams from multichannel EMG" }
        },
        {
          mediaId: "paper-synergy-pedigree",
          src: "assets/paper-synergy-pedigree.jpg",
          width: 1400,
          height: 1862,
          fit: "contain",
          bg: "#ffffff",
          caption: { ko: "3. 원천 방법론: 보행 근육시너지 가계도(Pedigree) 분석으로 핵심 패턴과 노이즈 분리 (Frontiers in Human Neuroscience)", en: "3. Novel Method: Muscle synergy pedigree separating reliable patterns from noise (Frontiers in Human Neuroscience)" }
        },
        {
          mediaId: "paper-cp-synergy",
          src: "assets/paper-cp-synergy.jpg",
          width: 1000,
          height: 750,
          fit: "contain",
          bg: "#ffffff",
          caption: { ko: "4. 임상 적용: 뇌성마비, 뇌졸중 등 신경계 환자의 보행 근육시너지 변동성과 병적 협응 패턴 분석 (NNR, 미국 NIH 공동연구)", en: "4. Clinical Application: Gait muscle synergy variability and pathological patterns in neurological patients (NNR, NIH Collaboration)" }
        }
      ],
      tags: [
        { ko: "근육시너지", en: "Muscle Synergy" },
        { ko: "낙상 예방", en: "Fall Prevention" },
        { ko: "자세 조절", en: "Postural Control" }
      ],
      equipmentIds: ["emg-delsys", "bts-freeemg", "perturbation", "optitrack", "sw-motive", "sw-visual3d"],
      projectIds: ["grant-2025-nrf-core", "grant-2025-nrf-phd-park", "grant-2026-nrf-ms-cho", "grant-2024-nrf-ms-yuk"],
      featuredPapers: [
        {
          pubId: "2016-kim-fnhum",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-synergy-pedigree.jpg",
          plainSummary: {
            ko: "기존 근육시너지 분석은 기준선 설정에 따라 추출 개수가 달라져 신뢰도가 흔들리는 한계가 있었습니다. 반복 군집화(k-means)와 걸음 간 일관성 지표로 근육시너지 가계도(Pedigree)를 구성해, 보행을 이끄는 진짜 핵심 시너지(4~5개)와 노이즈를 정밀하게 가려내는 새로운 분석 방법론을 정립했습니다.",
            en: "Established an iterative k-means and correlation pedigree framework that distinguishes reproducible core walking synergies (4-5 modules) from spurious noise beyond arbitrary VAF cutoffs."
          }
        },
        {
          pubId: "2018-kim-nnr",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-cp-synergy.jpg",
          plainSummary: {
            ko: "뇌성마비 아동과 정상 발달 아동의 보행을 한 걸음마다 근육 시너지로 분석했습니다. 뇌성마비 아동은 걸음당 사용하는 시너지 수는 적었지만, 걸음마다 달라지는 변동성이 훨씬 크다는 사실을 밝혀냈습니다.",
            en: "Analyzed stride-by-stride muscle synergies in children with cerebral palsy, revealing fewer synergies per stride but much higher variability across steps."
          }
        },
        {
          pubId: "2021-kim-fphys",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "",
          plainSummary: {
            ko: "뇌성마비 아동 보행에서만 주로 나타나는 고유 근육 시너지를 규명했습니다. 이러한 패턴에 많이 의존할수록 보행 속도와 보행 안정성 지표가 낮아진다는 근거를 제시했습니다.",
            en: "Identified cerebral-palsy-specific muscle synergies and showed that greater reliance on them correlates with poorer gait performance."
          }
        },
        {
          pubId: "2025-kim-humov",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/study-synergy-clusters.webp",
          plainSummary: {
            ko: "스쿼트 동작에서 사람마다 근육을 조합하는 방식이 얼마나 다른지 분석했습니다. 몸통과 하체를 함께 펴는 핵심 시너지는 모두에게 공통으로 나타났고, 나머지 시너지는 개인마다 다르게 선택되었습니다.",
            en: "Revealed that while a core trunk-and-leg extension synergy is shared across individuals during squats, secondary synergies vary by person."
          }
        },
        {
          pubId: "2018-kim-jss",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "",
          plainSummary: {
            ko: "국가대표 여자 아이스하키 선수와 일반인에게 갑작스러운 외부 흔들림을 주어 균형 회복 전략을 비교했습니다. 선수들은 불필요한 힘 빼기가 잘 되어 있어 무게중심을 훨씬 빠르게 회복했습니다.",
            en: "Compared balance recovery in national elite ice hockey players vs. controls, showing faster center-of-mass recovery with less unnecessary co-contraction."
          }
        }
      ],
      featuredPubIds: ["2016-kim-fnhum", "2018-kim-nnr", "2021-kim-fphys", "2025-kim-humov", "2018-kim-jss"]
    },
    {
      id: "tini",
      title: {
        ko: "통증 없는 전기신경억제(TINI)와 재활 기기",
        en: "Pain-Free Nerve Inhibition (TINI) & Rehab Devices"
      },
      enSubtitle: "Transcutaneous Electrical Nerve Inhibition & Rehab Systems",
      easyQuestion: {
        ko: "수술이나 통증 없이 피부 위 전기자극만으로 굳어진 근육과 통증을 부드럽게 풀 수 있을까요?",
        en: "Can gentle surface electrical stimulation relax stiff muscles and relieve pain without surgery or discomfort?"
      },
      desc: {
        ko: "피부에 붙이는 전극으로 안전한 고주파 간섭전류(TINI)를 흘려보내, 뇌졸중이나 뇌성마비 환자의 굳어진 근육(경직)과 통증을 아프지 않게 줄여주는 원천 기술을 개발하고, 발목 재활 로봇 및 개량형 CPM 기기와 결합합니다.",
        en: "We invent non-invasive kilohertz electrical stimulation (TINI) to comfortably suppress pain and spasticity, integrating it with wearable ankle robots and enhanced CPM rehabilitation devices."
      },
      easyPoints: [
        {
          ko: "기존 전기치료(TENS)보다 따갑거나 불쾌한 느낌이 훨씬 적으면서도 통증과 과도한 근육 긴장을 효과적으로 줄여줍니다.",
          en: "Provides comparable or better relief with significantly less tingling discomfort than conventional TENS."
        },
        {
          ko: "전기자극을 끄면 원래 근력이 곧바로 돌아오는 안전한 가역적 기술로, 국내외 원천 특허를 다수 보유하고 있습니다.",
          en: "Safe and immediately reversible once stimulation stops, backed by multiple domestic and international patents."
        },
        {
          ko: "발목 보조 로봇, 개량형 관절운동(CPM) 기기와 결합해 뇌손상 환자의 걷기 회복을 돕는 실물 재활 시스템을 개발합니다.",
          en: "Combined with robotic ankle orthoses and modified CPM devices to help stroke survivors walk more smoothly."
        }
      ],
      gallery: [
        {
          mediaId: "dev-tini-system",
          src: "assets/dev-tini-system.jpg",
          width: 1200,
          height: 680,
          fit: "contain",
          bg: "#ffffff",
          caption: { ko: "1. 원천 원리: 경골신경 경피 전기신경억제(TINI) 전극 부착 및 적용 (Scientific Reports 2023)", en: "1. Mechanism: Tibial-nerve TINI electrode placement (Scientific Reports 2023, CC BY 4.0)" }
        },
        {
          mediaId: "dev-cpm-tini",
          src: "assets/dev-cpm-tini.jpg",
          width: 1200,
          height: 614,
          fit: "cover",
          bg: "#f4f5f7",
          caption: { ko: "2. 자체 시제품: 전기신경억제(TINI) 연계 개량형 발목 CPM 재활시스템", en: "2. Prototype: Modified ankle CPM rehabilitation device with TINI" }
        },
        {
          mediaId: "study-ankle-robot",
          src: "assets/study-ankle-robot.webp",
          width: 1100,
          height: 828,
          fit: "contain",
          bg: "#ffffff",
          caption: { ko: "3. 보행 응용: TINI와 결합한 웨어러블 공압 발목 보행 보조 로봇", en: "3. Gait Robotics: Wearable pneumatic ankle robot integrated with TINI" }
        }
      ],
      tags: [
        { ko: "전기신경억제 (TINI)", en: "TINI Technology" },
        { ko: "재활 로봇 및 CPM", en: "Rehab Robotics & CPM" },
        { ko: "통증, 경직 완화", en: "Pain & Spasticity" }
      ],
      equipmentIds: ["dev-tini", "dev-cpm", "dev-ankle-robot", "vonfrey"],
      projectIds: ["grant-2021-nrf-tini", "grant-2024-nrf-ms-kim", "grant-2018-nrf"],
      featuredPapers: [
        {
          pubId: "2018-kim-jner",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-tini-mfac.jpg",
          plainSummary: {
            ko: "중주파 교류전류를 피부에 가해 감각신경과 운동신경의 과도한 활성을 함께 억제하는 경피적 전기신경억제 기법을 처음 개발했습니다. 자극 중에는 불필요한 힘이 약 40% 줄었고, 자극을 멈추면 곧바로 회복되었습니다.",
            en: "Pioneered non-invasive medium-frequency alternating current nerve inhibition, safely reducing involuntary force by ~40% with instant recovery upon cessation."
          }
        },
        {
          pubId: "2023-park-scirep",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-tini-sci.jpg",
          plainSummary: {
            ko: "간섭전류로 만든 킬로헤르츠 주파수 자극을 발목 신경(경골신경)에 적용해 통증 감각을 줄이는 효과를 확인했습니다. 진통 효과는 기존 전기치료(TENS)와 비슷하면서도 따가운 불편감은 훨씬 적었습니다.",
            en: "Showed that kilohertz interferential stimulation over the tibial nerve produces effective pain relief with far less discomfort than conventional TENS."
          }
        },
        {
          pubId: "2019-kim-jne",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-tini-jne.jpg",
          plainSummary: {
            ko: "피부를 통해 고주파 교류전류를 가해 통증이 느껴지지 않는 강도에서 근력을 빠르게 줄였다가 되돌리는 기법을 검증했습니다. 주파수가 높을수록 불편감은 줄어들어 편안하게 근육 긴장을 완화할 수 있었습니다.",
            en: "Verified rapid, reversible muscle force reduction below the pain threshold using high-frequency transcutaneous alternating current."
          }
        },
        {
          pubId: "2023-kim-gaitpost",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-tini-robot.jpg",
          plainSummary: {
            ko: "경피적 전기신경억제 기법을 착용형 발목 로봇과 함께 적용해 걸을 때 발목이 더 잘 들어 올려지는지 확인했습니다. 두 기술을 결합하자 로봇만 단독으로 썼을 때보다 발목 움직임이 뚜렷하게 개선되었습니다.",
            en: "Combined TINI with a wearable ankle robot during walking, achieving significantly greater ankle dorsiflexion than robotic assistance alone."
          }
        }
      ],
      featuredPubIds: ["2018-kim-jner", "2023-park-scirep", "2019-kim-jne", "2023-kim-gaitpost"]
    },
    {
      id: "biomechanics",
      title: {
        ko: "3차원 동작분석과 인체 생체역학 모델링",
        en: "3D Motion Analysis & Human Biomechanics Modeling"
      },
      enSubtitle: "3D Biomechanics, Modeling & Ergonomics",
      easyQuestion: {
        ko: "운동하거나 무거운 물건을 들 때, 내 허리와 무릎 관절에는 실제로 어느 정도의 힘이 걸릴까요?",
        en: "How much force actually acts on your spine and knees when you exercise or lift heavy loads?"
      },
      desc: {
        ko: "14대 적외선 모션캡처 카메라와 바닥 지면반력기로 사람의 움직임을 3차원 컴퓨터 골격 모델로 정밀하게 재현합니다. 스포츠 동작, 산업 현장 작업자의 허리 부담을 측정하고, 연구실 자체 3D 인체 모델링과 특허 운동기기도 직접 개발합니다.",
        en: "Using 14 infrared cameras and 4 force plates, we reconstruct human motion in 3D to evaluate sports techniques, prevent workplace musculoskeletal injury, and build custom 3D human models."
      },
      easyPoints: [
        {
          ko: "영화 CG에 쓰이는 모션캡처 기술과 바닥 힘 센서(지면반력기)를 결합해 눈에 보이지 않는 관절 부담을 숫자와 3D 영상으로 보여줍니다.",
          en: "Combines cinema-grade motion capture and floor force plates to visualize invisible joint loads in 3D."
        },
        {
          ko: "스쿼트, 태권도 발차기 같은 스포츠 동작부터 청소카트 등 산업 현장의 허리, 어깨 피로를 줄이는 인체공학 연구를 수행합니다.",
          en: "Evaluates everything from squats and martial arts kicks to ergonomic workplace tools that protect the lower back."
        },
        {
          ko: "연구실 자체개발 인체 3D 생체역학 모델(Kine-3D)과 페달링으로 스마트폰을 충전하는 특허 운동기기까지 직접 설계합니다.",
          en: "Develops in-house 3D human biomechanics modeling tools (Kine-3D) and patented exercise hardware."
        }
      ],
      gallery: [
        {
          mediaId: "photo-lab-3d-render",
          src: "assets/photo-lab-3d-render.jpg",
          width: 1200,
          height: 675,
          fit: "cover",
          bg: "#f4f5f7",
          caption: { ko: "1. 실험 환경: 14대 모션캡처, 지면반력기, 하네스가 통합된 3차원 계측실", en: "1. Lab Setup: Integrated 3D biomechanics lab with 14 cameras and force plates" }
        },
        {
          mediaId: "wf-03-visual3d",
          src: "assets/wf-03-visual3d.jpg",
          width: 1280,
          height: 785,
          fit: "contain",
          bg: "#0a1019",
          caption: { ko: "2. 역동역학 분석: Visual3D 기반 3차원 전신 골격 및 관절 힘 분석", en: "2. Inverse Dynamics: Visual3D full-body skeletal and joint moment analysis" }
        },
        {
          mediaId: "dev-spine3d-lift",
          src: "assets/dev-spine3d-lift.jpg",
          width: 1216,
          height: 760,
          fit: "contain",
          bg: "#0f1724",
          caption: { ko: "3. 자체개발 내 척추 3D: 동작별 허리 통증 위험 및 안전 들기 높이 안내", en: "3. In-House My Spine 3D: Lifting pain-risk assessment and safe handle-height guide" }
        },
        {
          mediaId: "dev-spine3d-lumbar",
          src: "assets/dev-spine3d-lumbar.jpg",
          width: 1216,
          height: 777,
          fit: "contain",
          bg: "#0f1724",
          caption: { ko: "4. 자체개발 내 척추 3D: MRI 기반 요추 디스크 압박, 전단력 및 기립근 시뮬레이션", en: "4. In-House My Spine 3D: MRI lumbar disc compression, shear and erector spinae simulation" }
        }
      ],
      tags: [
        { ko: "3D 모션캡처", en: "3D Motion Capture" },
        { ko: "자체개발 3D 모델링", en: "3D Human Modeling" },
        { ko: "스포츠, 산업 인체공학", en: "Sports & Ergonomics" }
      ],
      equipmentIds: ["dev-spine3d-lift", "dev-spine3d-lumbar", "dev-kine3d", "dev-tak-viewer", "dev-patent-bike", "optitrack", "sw-motive", "sw-visual3d", "amti"],
      projectIds: ["grant-2025-barup", "grant-2026-boardingpass", "grant-2021-keit", "grant-2018-goodball"],
      featuredPapers: [
        {
          pubId: "2026-kim-jab",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/hero-motive-grf.jpg",
          plainSummary: {
            ko: "숙련자와 비숙련자의 스쿼트 동작을 3차원 생체역학과 근육 시너지로 비교했습니다. 숙련자는 가장 깊이 앉았을 때 몸통과 다리 근육을 함께 사용해 상체를 곧게 유지한 반면, 비숙련자는 다리 근육에만 의존하는 경향을 보였습니다.",
            en: "Compared trained vs. untrained squatters in 3D, showing trained lifters coordinate trunk and leg muscles at the bottom to keep a safer upright torso."
          }
        },
        {
          pubId: "2013-kim-ejap",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-core-train.jpg",
          plainSummary: {
            ko: "약한 쪽 허리 근육을 집중 단련하는 편측 신경근 훈련을 8주간 적용했습니다. 훈련 후 갑작스러운 몸통 흔들림에 대한 좌우 허리 근육 비대칭이 크게 줄고 척추 안정성이 높아졌습니다.",
            en: "Demonstrated that 8 weeks of targeted unilateral core training dramatically reduces left-right back muscle asymmetry and improves spinal stability."
          }
        },
        {
          pubId: "2019-kim-ctim",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-goodball.jpg",
          plainSummary: {
            ko: "목 통증이 있는 어르신을 대상으로 부드러운 공기주입 마사지 볼과 단단한 마사지 공의 효과를 비교했습니다. 부드러운 공이 깊은 연부조직을 더 잘 누르면서도 근육 긴장과 통증은 훨씬 적었습니다.",
            en: "Compared soft vs. hard massage balls for neck pain, proving soft balls compress deep tissue more effectively with less muscle guarding and discomfort."
          }
        },
        {
          pubId: "2025-cho-aospt-mhe",
          badge: { ko: "국내 KCI", en: "KCI" },
          figure: "",
          plainSummary: {
            ko: "손잡이 길이와 각도를 개선한 수동운반장비(청소카트)를 사용할 때 작업자의 허리와 다리 근육 부담이 얼마나 줄어드는지 측정했습니다. 개선된 장비는 밀기, 당기기, 들기 모든 작업에서 척추기립근 부담을 뚜렷하게 낮췄습니다.",
            en: "Measured real muscular loads during pushing, pulling, and lifting, confirming an ergonomic handle redesign significantly lowers spine muscle strain."
          }
        }
      ],
      featuredPubIds: ["2026-kim-jab", "2013-kim-ejap", "2019-kim-ctim", "2025-cho-aospt-mhe"]
    },
    {
      id: "digital",
      title: {
        ko: "디지털 헬스케어와 지역사회 재활",
        en: "Digital Healthcare & Community Rehabilitation"
      },
      enSubtitle: "AI Apps, Wearables & Public Health",
      easyQuestion: {
        ko: "비싼 병원 장비 없이 스마트폰이나 스마트워치만으로도 내 움직임과 재활 운동을 정확히 평가할 수 있을까요?",
        en: "Can an everyday smartphone or smartwatch accurately track your joint motion and home rehab?"
      },
      desc: {
        ko: "스마트폰 카메라와 AI 앱으로 목과 허리 관절 각도를 자동 측정하고, 스마트워치로 뇌졸중 환자의 집 안 재활 운동을 추적하는 자체 소프트웨어를 개발합니다. 또한 질병관리청 국민건강영양조사 등 국가 단위 신체활동 연구를 이끌고 있습니다.",
        en: "We build AI smartphone apps for spinal joint assessment and smartwatch home-rehab systems, while leading national-scale physical activity monitoring with the Korea Disease Control and Prevention Agency."
      },
      easyPoints: [
        {
          ko: "집에서도 스마트폰 앱으로 척추 가동범위(ROM)를 스스로 재고 운동 기록을 관리할 수 있는 AI 재활 앱을 직접 개발합니다.",
          en: "Develops in-house AI smartphone apps that measure spinal range of motion and track home rehabilitation."
        },
        {
          ko: "스마트워치와 인공지능으로 뇌졸중 환자의 집 안 운동 종류와 횟수를 자동 인식해 병원 밖 재활을 돕습니다.",
          en: "Uses smartwatches and machine learning to automatically recognize home exercises for chronic stroke survivors."
        },
        {
          ko: "질병관리청 국민건강영양조사, 국립재활원 장애인 지역사회 연계 등 실제 국민 건강과 정책으로 이어지는 연구를 수행합니다.",
          en: "Leads national public-health monitoring (KNHANES) and community disability rehabilitation programs."
        }
      ],
      gallery: [
        {
          mediaId: "dev-rom-app",
          src: "assets/dev-rom-app.jpg",
          width: 1200,
          height: 720,
          fit: "contain",
          bg: "#f4f6f9",
          caption: { ko: "연구실 자체개발 AI 척추 관절각도(ROM) 측정 및 맥켄지 재활 앱", en: "In-house AI spinal ROM measurement & McKenzie rehab app" }
        },
        {
          mediaId: "paper-smartwatch",
          src: "assets/paper-smartwatch.jpg",
          width: 800,
          height: 359,
          fit: "contain",
          bg: "#ffffff",
          caption: { ko: "스마트워치, 스마트폰, AI 기반 뇌졸중 가정 재활 시스템 구조", en: "Smartwatch and ML-based home rehabilitation system" }
        },
        {
          mediaId: "photo-prof-lecture",
          src: "assets/photo-prof-lecture.jpg",
          width: 707,
          height: 530,
          fit: "cover",
          bg: "#f4f5f7",
          caption: { ko: "질병관리청 국민건강영양조사 신체활동량 측정 성과공유회 현장", en: "KDCA KNHANES physical activity monitoring symposium" }
        }
      ],
      tags: [
        { ko: "자체개발 AI 앱", en: "AI Rehab Apps" },
        { ko: "웨어러블 가정 재활", en: "Wearable Home Rehab" },
        { ko: "국민건강영양조사", en: "Public Health" }
      ],
      equipmentIds: ["dev-rom-app", "dev-kine3d", "sonon", "optitrack"],
      projectIds: ["grant-2024-kdca-knhanes", "grant-hong-ai-rom", "grant-2023-nrf-mckenzie", "grant-2021-nrc"],
      featuredPapers: [
        {
          pubId: "2020-chae-jmir",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-smartwatch.jpg",
          plainSummary: {
            ko: "스마트워치와 스마트폰 앱, 머신러닝 모델로 집에서 하는 재활운동의 종류와 횟수를 자동으로 인식하고 기록하는 시스템을 개발했습니다. 만성 뇌졸중 환자 대상 임상 비교연구에서 높은 인식 정확도와 재활 효과를 입증했습니다.",
            en: "Built a smartwatch and machine-learning home rehab system that automatically tracks upper-limb exercises, validated clinically in chronic stroke survivors."
          }
        },
        {
          pubId: "2019-park-apmr",
          badge: { ko: "국제 SCIE", en: "SCIE" },
          figure: "assets/paper-ann-mas.jpg",
          plainSummary: {
            ko: "인공신경망이 임상 전문가가 근육 경직(Modified Ashworth Scale)을 평가하는 판단 과정을 학습하도록 했습니다. 인공지능은 여러 명의 전문가와 82.2% 수준으로 일치하며 객관적인 경직 평가의 가능성을 열었습니다.",
            en: "Trained an artificial neural network to replicate clinician spasticity ratings (MAS), achieving 82.2% agreement with clinical evaluators."
          }
        },
        {
          pubId: "2024-park-aospt-ai",
          badge: { ko: "국내 KCI", en: "KCI" },
          figure: "assets/dev-rom-app.jpg",
          plainSummary: {
            ko: "일반 스마트폰 카메라 1대만으로 목 관절의 6방향 움직임 각도를 측정해 고가의 3차원 모션캡처 장비와 비교했습니다. 간편한 스마트폰 촬영만으로도 임상에서 활용할 수 있는 높은 정확도를 확인했습니다.",
            en: "Validated a single-smartphone AI camera system against 14-camera 3D motion capture for 6-direction cervical range of motion."
          }
        },
        {
          pubId: "2025-banerjee-fresc",
          badge: { ko: "국제 SCOPUS", en: "SCOPUS" },
          figure: "",
          plainSummary: {
            ko: "편측 뇌성마비 아동이 트레드밀을 걸을 때 체중을 일부 지지해 주면 뇌파, 근육 시너지, 보행 패턴이 어떻게 달라지는지 분석했습니다. 20% 체중지지 조건에서 보행의 질이 뚜렷하게 향상됨을 확인했습니다.",
            en: "Demonstrated that 20% body-weight support improves gait quality and neural modulation during treadmill walking in children with unilateral cerebral palsy."
          }
        }
      ],
      featuredPubIds: ["2020-chae-jmir", "2019-park-apmr", "2024-park-aospt-ai", "2025-banerjee-fresc"]
    }
  ],

  /* ========================================================================
     지도교수 (Principal Investigator — 코멘트 8~17 전면 반영, 간결화)
     ======================================================================== */
  pi: {
    id: "kim-yushin",
    photo: "assets/prof-kim-yushin-live.jpg",
    photoAlt: {
      ko: "김유신 지도교수 프로필 사진",
      en: "Portrait of Prof. Yushin Kim"
    },
    name: { ko: "김유신 교수", en: "Yushin Kim, PT, Ph.D." },
    enSubtitle: "Yushin Kim, PT, Ph.D.",
    affiliation: {
      ko: "청주대학교 보건의료과학대학 스포츠재활학과 부교수, 운동과학연구실 지도교수",
      en: "Associate Professor, Dept. of Sports Rehabilitation, Cheongju University (PI, MSLab)"
    },
    credentials: [],
    orcid: "0000-0002-2003-5740",
    links: [
      { label: "ORCID", url: "https://orcid.org/0000-0002-2003-5740" },
      { label: "OpenAlex", url: "https://openalex.org/A5036952838" },
      {
        label: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/?term=Kim+Yushin%5BAuthor%5D+AND+%28Cheongju%5BAffiliation%5D+OR+Bulea%5BAuthor%5D+OR+Damiano%5BAuthor%5D%29"
      }
    ],
    interests: [],
    courses: [],
    education: [
      {
        period: { ko: "박사", en: "Ph.D." },
        text: {
          ko: "고려대학교 보건과학과 재활과학전공 이학박사 (신경역학)",
          en: "Ph.D. in Rehabilitation Science (Neuromechanics), Korea University"
        }
      },
      {
        period: { ko: "석사", en: "M.S." },
        text: {
          ko: "고려대학교 보건과학과 재활과학전공 보건과학석사 (신경역학)",
          en: "M.S. in Rehabilitation Science (Neuromechanics), Korea University"
        }
      },
      {
        period: { ko: "학부", en: "B.H.S." },
        text: {
          ko: "고려대학교 병설 보건대학 물리치료과",
          en: "Dept. of Physical Therapy, Korea University College of Health Science"
        }
      }
    ],
    career: [
      {
        period: { ko: "현임", en: "Current" },
        text: {
          ko: "청주대학교 보건의료과학대학 스포츠재활학과 부교수",
          en: "Associate Professor, Dept. of Sports Rehabilitation, Cheongju University"
        }
      },
      {
        period: { ko: "현임", en: "Current" },
        text: {
          ko: "미국 국립보건원(NIH) Associate Investigator",
          en: "Associate Investigator, National Institutes of Health (NIH)"
        }
      },
      {
        period: { ko: "전임", en: "Former" },
        text: {
          ko: "한국과학기술원(KAIST) 기계기술연구소 연수연구원 (Post-Doc.)",
          en: "Postdoctoral Fellow, KAIST Institute for Mechanical Technology"
        }
      },
      {
        period: { ko: "전임", en: "Former" },
        text: {
          ko: "미국 국립보건원(NIH) Clinical Center 재활의학과 Research Fellow",
          en: "Research Fellow, Dept. of Rehabilitation Medicine, NIH Clinical Center"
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
        period: { ko: "현임", en: "Current" },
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
          en: "Medical Device Advisory Committee Member, MFDS"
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
     대학원생 및 연구원 명단 (4명 + 실사 사진, 과제번호 등 과도한 디테일 제거)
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
      photo: "assets/member-park-dahoon-live.jpg",
      name: { ko: "박다훈", en: "DaHoon Park" },
      role: { ko: "박사과정", en: "Ph.D. Candidate" },
      affiliation: {
        ko: "일반대학원 보건의료학과 물리치료전공",
        en: "Dept. of Health & Medical Sciences (Physical Therapy)"
      },
      focus: {
        ko: "경피 전기신경억제(TINI), 근육시너지, 자세동요, 스마트폰 AI 동작평가",
        en: "TINI, Muscle Synergy, Postural Perturbation, Smartphone AI Motion Assessment"
      },
      aliases: ["DaHoon Park", "Dahoon Park", "Da-Hoon Park", "박다훈"]
    },
    {
      id: "yoon-uiyeol",
      isPi: false,
      photo: "assets/member-yoon-uiyeol-live.jpg",
      name: { ko: "윤의열", en: "Ui Yeol Yoon" },
      role: { ko: "박사과정", en: "Ph.D. Candidate" },
      affiliation: {
        ko: "일반대학원 보건의료학과 물리치료전공",
        en: "Dept. of Health & Medical Sciences (Physical Therapy)"
      },
      focus: {
        ko: "지역사회 재활운동, 치매 디지털치료제, 골다공증 저항운동, 임상 효용성 검증",
        en: "Community Rehab, Dementia Digital Therapeutics, Clinical Device Validation"
      },
      aliases: ["Ui Yeol Yoon", "Uiyeol Yoon", "윤의열"]
    },
    {
      id: "cho-minseok",
      isPi: false,
      photo: "assets/member-cho-minseok.jpg",
      name: { ko: "조민석", en: "Minseok Cho" },
      role: { ko: "석사과정", en: "M.S. Student" },
      affiliation: {
        ko: "보건의료대학원 스포츠의학과",
        en: "Dept. of Sports Medicine"
      },
      focus: {
        ko: "근육시너지 분석, AI 기반 노인 낙상 위험도 예측, 수동운반장비 생체역학",
        en: "Muscle Synergy, AI Fall-Risk Prediction in Older Adults, Ergonomics"
      },
      aliases: ["Minseok Cho", "조민석"]
    },
    {
      id: "yuk-jiyeon",
      isPi: false,
      photo: "assets/member-yuk-jiyeon-live.jpg",
      name: { ko: "육지연", en: "Jiyeon Yuk" },
      role: { ko: "연구원", en: "Researcher" },
      affiliation: {
        ko: "청주대학교 산학협력단 연구원",
        en: "Researcher, CJU Industry-Academic Cooperation Foundation"
      },
      focus: {
        ko: "뇌손상 보행 근육시너지, 표면근전도 동시활성 패턴 분석",
        en: "Pathological Gait Muscle Synergy, Surface EMG Co-activation Analysis"
      },
      aliases: ["Jiyeon Yuk", "육지연"]
    }
  ],

  /* ========================================================================
     학부연구원 명단 (5명, 추가 인원 확장 가능)
     ======================================================================== */
  undergrads: [
    {
      id: "park-jinwoo",
      photo: "assets/member-park-jinwoo.jpg",
      name: { ko: "박진우", en: "Jinwoo Park" },
      role: { ko: "학부연구원", en: "Undergraduate Researcher" },
      dept: { ko: "스포츠재활학과", en: "Dept. of Sports Rehabilitation" }
    },
    {
      id: "shin-dongseok",
      photo: "assets/member-shin-dongseok.jpg",
      name: { ko: "신동석", en: "Dongseok Shin" },
      role: { ko: "학부연구원", en: "Undergraduate Researcher" },
      dept: { ko: "스포츠재활학과", en: "Dept. of Sports Rehabilitation" }
    },
    {
      id: "bang-juwon",
      photo: "assets/member-bang-juwon.jpg",
      name: { ko: "방주원", en: "Juwon Bang" },
      role: { ko: "학부연구원", en: "Undergraduate Researcher" },
      dept: { ko: "스포츠재활학과", en: "Dept. of Sports Rehabilitation" }
    },
    {
      id: "yu-jaewon",
      photo: "assets/member-yu-jaewon.jpg",
      name: { ko: "유재원", en: "Jaewon Yu" },
      role: { ko: "학부연구원", en: "Undergraduate Researcher" },
      dept: { ko: "스포츠재활학과", en: "Dept. of Sports Rehabilitation" }
    },
    {
      id: "ahn-hyogyun",
      photo: "assets/member-ahn-hyogyun.jpg",
      name: { ko: "안효균", en: "Hyogyun Ahn" },
      role: { ko: "학부연구원", en: "Undergraduate Researcher" },
      dept: { ko: "스포츠재활학과", en: "Dept. of Sports Rehabilitation" }
    }
  ],

  /* ========================================================================
     연구실 출신 동문 (현재 소속 기관 명시 — 기존 홈페이지 정보 통합)
     ======================================================================== */
  alumni: [
    {
      id: "kim-jongcheol",
      isAlumni: true,
      name: { ko: "김종철", en: "Jongcheol Kim" },
      degree: { ko: "석사 졸업", en: "M.S. Graduate" },
      currentOrg: { ko: "고려대학교의료원", en: "Korea University Medical Center" },
      focus: {
        ko: "TINI 관절운동 재활시스템 개발, 한국연구재단 석사과정생 연구장려금 수행",
        en: "TINI Joint Motor Rehab System, NRF Master's Research Grant"
      },
      actionType: "project",
      projectId: "grant-2024-nrf-ms-kim",
      aliases: ["Jongcheol Kim", "Jong-Cheol Kim", "김종철"]
    },
    {
      id: "jeon-yuho",
      isAlumni: true,
      name: { ko: "전유호", en: "Yuho Jeon" },
      degree: { ko: "석사 졸업", en: "M.S. Graduate" },
      currentOrg: { ko: "충북체육회", en: "Chungbuk Sports Council" },
      focus: {
        ko: "숙련도별 스쿼트 근육 협응 패턴 분석, 태권도 3차원 동작분석",
        en: "Squat Muscle Coordination & Taekwondo 3D Motion Analysis"
      },
      aliases: ["Yuho Jeon", "Yu-Ho Jeon", "전유호"]
    },
    {
      id: "jeong-hyeyoung",
      isAlumni: true,
      name: { ko: "정혜영", en: "Hyeyoung Jeong" },
      degree: { ko: "석사 졸업", en: "M.S. Graduate" },
      currentOrg: { ko: "괴산군보건소", en: "Goesan Public Health Center" },
      focus: {
        ko: "농촌 고령자 대상 스마트 홈트레이닝 재활운동 효과 검증",
        en: "Smart Home-Training Rehabilitation in Rural Older Adults"
      },
      actionType: "pub",
      pubId: "2023-jeong-aospt",
      aliases: ["Hyeyoung Jeong", "정혜영"]
    },
    {
      id: "eom-geonhee",
      isAlumni: true,
      name: { ko: "엄건희", en: "GeonHee Eom" },
      degree: { ko: "석사 졸업", en: "M.S. Graduate" },
      currentOrg: { ko: "ABC피트니스", en: "ABC Fitness" },
      focus: {
        ko: "숙련자와 비숙련자의 백스쿼트 근육시너지 비교 분석",
        en: "Back Squat Muscle Synergy Comparison by Training Proficiency"
      },
      actionType: "pub",
      pubId: "2024-eom-aospt",
      aliases: ["GeonHee Eom", "엄건희"]
    },
    {
      id: "kwon-soonjae",
      isAlumni: true,
      name: { ko: "권순재", en: "Soonjae Kwon" },
      degree: { ko: "학부연구원", en: "Undergrad Researcher" },
      currentOrg: { ko: "독일 자를란트대 박사과정", en: "Saarland Univ. (Ph.D.)" },
      focus: {
        ko: "고성능 스포츠과학 및 축구 경기 데이터 머신러닝 분석, 전 KIST Europe 보조연구원",
        en: "High-Performance Sport & Football Data Machine Learning, Former KIST Europe Research Asst."
      },
      actionType: "none",
      aliases: ["Soonjae Kwon", "Sunjae Kwon", "권순재"]
    }
  ],

  /* ========================================================================
     그룹 1: 연구실 자체개발 기술 및 특허 시제품 (6종, 3x2 그리드)
     ======================================================================== */
  selfDeveloped: [
    {
      id: "dev-spine3d-lift",
      mediaStyle: "photo-dark",
      src: "assets/dev-spine3d-lift.jpg",
      width: 1216,
      height: 760,
      category: { ko: "자체개발 3D 생체역학 S/W", en: "In-House 3D Biomechanics S/W" },
      name: { ko: "내 척추 3D — 동작별 허리 통증 위험 및 자세 가이드", en: "My Spine 3D — Lifting Pain-Risk & Ergonomic Posture Guide" },
      desc: {
        ko: "허리 MRI 기반 3차원 척추 모델과 전신 골격 시뮬레이션을 연동해, 물건 들기 등 일상 동작의 통증 유발 확률과 안전한 권장 손잡이 높이를 직관적으로 안내하는 자체개발 소프트웨어입니다.",
        en: "In-house 3D spine software combining MRI lumbar modeling with full-body kinematics to estimate lifting pain risk and recommend safer handle heights."
      },
      specs: [
        { k: { ko: "개발 구분", en: "Type" }, v: { ko: "운동과학연구실 자체개발 3D 척추 통증 위험 및 안전 동작 가이드 S/W", en: "MSLab In-House 3D Lumbar Pain-Risk & Safe-Movement Guide" } },
        { k: { ko: "주요 기능", en: "Features" }, v: { ko: "동작별 허리 통증 위험도 산출, 안전 손잡이 높이 권고, 온몸 및 허리 속 전환 뷰", en: "Posture pain-risk estimation, ergonomic height advice, full-body & spine views" } }
      ],
      tracks: ["biomechanics", "digital"]
    },
    {
      id: "dev-spine3d-lumbar",
      mediaStyle: "photo-dark",
      src: "assets/dev-spine3d-lumbar.jpg",
      width: 1216,
      height: 777,
      category: { ko: "자체개발 3D 생체역학 S/W", en: "In-House 3D Biomechanics S/W" },
      name: { ko: "내 척추 3D — MRI 요추 디스크, 근활성 시뮬레이터", en: "My Spine 3D — MRI Lumbar Disc & Muscle Load Simulator" },
      desc: {
        ko: "스쿼트, 데드리프트, 맥켄지 신전 등 주요 운동 동작 중 요추 추간판(디스크)의 압박, 전단력, 수핵 이동 방향과 좌우 척추기립근 활성도를 실시간 3D로 시각화합니다.",
        en: "Visualizes real-time lumbar intervertebral disc compression, shear vectors, nucleus shift, and bilateral erector spinae activation across squats, deadlifts, and spinal exercises."
      },
      specs: [
        { k: { ko: "개발 구분", en: "Type" }, v: { ko: "운동과학연구실 자체개발 MRI 기반 요추 디스크, 근육 역학 시뮬레이터", en: "MSLab In-House MRI-Based Lumbar Disc & Muscle Simulator" } },
        { k: { ko: "주요 기능", en: "Features" }, v: { ko: "6종 운동 동작 재생, 디스크 압박 및 전단력 화살표, 좌우 기립근 쓰임(%) 정량 표시", en: "6 exercise animations, disc compression/shear vectors, bilateral erector spinae % readout" } }
      ],
      tracks: ["biomechanics", "digital"]
    },
    {
      id: "dev-kine3d",
      mediaStyle: "photo-dark",
      src: "assets/dev-kine3d-muscle.jpg",
      width: 800,
      height: 600,
      category: { ko: "자체개발 3D 모델링", en: "In-House 3D Modeling" },
      name: { ko: "인체 3D 전신 근육 활성 모델링 (Kine-3D)", en: "3D Full-Body Muscle Activation Modeling (Kine-3D)" },
      desc: {
        ko: "맨몸 스쿼트 등 전신 움직임에서 허벅지, 둔근, 허리 등 주요 근육에 걸리는 상대적 부하와 활성 분포를 다각도 3차원 근육 모델로 시각화합니다.",
        en: "In-house 3D full-body musculoskeletal visualization mapping relative muscular activation and lumbar load across multi-angle views."
      },
      specs: [
        { k: { ko: "개발 구분", en: "Type" }, v: { ko: "운동과학연구실 자체개발 전신 3D 근육 활성 시각화 모델", en: "MSLab In-House Full-Body 3D Muscle Visualization Tool" } },
        { k: { ko: "주요 기능", en: "Features" }, v: { ko: "전신 근육 활성 컬러맵, 허리 부하 백분율 표시, 근육, 피부 비침, 뼈대 뷰 전환", en: "Full-body muscle colormap, lumbar load %, muscle/skin/skeleton layer toggles" } }
      ],
      tracks: ["biomechanics", "digital"]
    },
    {
      id: "dev-tak-viewer",
      mediaStyle: "photo-dark",
      src: "assets/dev-tak-viewer.jpg",
      width: 1600,
      height: 960,
      category: { ko: "자체개발 분석 S/W", en: "In-House Motion S/W" },
      name: { ko: "TAK 뷰어 (Motive 동작 데이터 열람, 편집 S/W)", en: "TAK Viewer (Motive .tak 3D Viewer & Editor)" },
      desc: {
        ko: "OptiTrack Motive 촬영 파일(.tak, .takm)의 3차원 마커, 지면반력 그래프, 다중 파일 비교 및 구간 주석을 고가 라이선스 없이 빠르게 열람, 편집하는 자체개발 소프트웨어입니다.",
        en: "In-house Windows desktop software built in Rust for fast 3D marker inspection, force-plate graph review, multi-file comparison, and frame annotation of OptiTrack Motive (.tak/.takm) files."
      },
      specs: [
        { k: { ko: "개발 구분", en: "Type" }, v: { ko: "운동과학연구실 자체개발 Motive(.tak, .takm) 전용 3D 열람, 편집 소프트웨어", en: "MSLab In-House Native 3D Motion & Force-Plate Viewer/Editor" } },
        { k: { ko: "주요 기능", en: "Features" }, v: { ko: "최대 4분할 동시 재생, 3축 지면반력(Fx, Fy, Fz) 그래프, 마커 빈 구간 점검 및 주석 저장", en: "Up to 4 synchronized views, Fx/Fy/Fz force graphs, marker gap inspection & .takm comments" } }
      ],
      tracks: ["biomechanics", "synergy", "digital"]
    },
    {
      id: "dev-rom-app",
      mediaStyle: "cutout",
      src: "assets/dev-rom-app.jpg",
      width: 1200,
      height: 720,
      category: { ko: "자체개발 재활 앱", en: "In-House Mobile App" },
      name: { ko: "AI 척추 관절가동범위(ROM) 측정 앱", en: "AI Spinal ROM & McKenzie Rehab App" },
      desc: {
        ko: "스마트폰 센서와 AI 알고리즘을 활용해 집에서도 스스로 척추 각도와 재활 운동 수행 기록을 측정하고 추적할 수 있는 자체개발 어플리케이션입니다.",
        en: "In-house smartphone application using AI and sensors to automatically assess spinal range of motion and track home rehab."
      },
      specs: [
        { k: { ko: "개발 구분", en: "Type" }, v: { ko: "연구실 자체개발 스마트폰 AI 동작 및 ROM 평가 어플리케이션", en: "MSLab In-House AI Motion & Spinal ROM Mobile App" } },
        { k: { ko: "주요 기능", en: "Features" }, v: { ko: "실시간 관절가동범위(ROM) 자동 판정, 단계별 운동 가이드, 통증(NRS) 및 추이 기록", en: "Automated ROM measurement, exercise guidance, pain & progress tracking" } }
      ],
      tracks: ["digital"]
    },
    {
      id: "dev-tini",
      mediaStyle: "photo-contain",
      src: "assets/dev-tini-system.jpg",
      width: 1200,
      height: 680,
      category: { ko: "특허 원천기술", en: "Patented Technology" },
      name: { ko: "경피 전기신경억제(TINI) 자극 시스템", en: "TINI Electrical Nerve Inhibition System" },
      desc: {
        ko: "킬로헤르츠 대역 간섭전류를 피부 위로 안전하게 인가해 통증과 불수의적 근긴장을 편안하게 억제하는 연구실 자체개발 자극 시스템입니다.",
        en: "Non-invasive kilohertz interferential current system developed in-house for comfortable peripheral nerve inhibition."
      },
      specs: [
        { k: { ko: "관련 특허", en: "Patent" }, v: { ko: "국내 등록 제 10-2238627 호 (말초신경전도 억제를 위한 경피성 전기 신경 자극 장치)", en: "KR Patent No. 10-2238627 (Transcutaneous Electrical Nerve Stimulation Device)" } },
        { k: { ko: "주요 활용", en: "Application" }, v: { ko: "통증 완화, 뇌졸중 및 뇌성마비 발목 경직 억제 임상 연구", en: "Hypoalgesia and spasticity suppression clinical studies" } }
      ],
      tracks: ["tini"]
    },
    {
      id: "dev-cpm",
      mediaStyle: "photo",
      src: "assets/dev-cpm-tini.jpg",
      width: 1200,
      height: 614,
      category: { ko: "개량형 재활기기 (특허)", en: "Patented Rehab Device" },
      name: { ko: "개량형 발목 관절운동(CPM) 재활시스템", en: "Modified Ankle CPM Rehabilitation System" },
      desc: {
        ko: "지속적 수동 관절운동(CPM) 기기를 개량하여 경피 전기신경억제(TINI) 자극과 동기화한 관절 가동성 회복 재활기기입니다.",
        en: "Enhanced continuous passive motion (CPM) ankle device synchronized with TINI nerve inhibition for spasticity rehab."
      },
      specs: [
        { k: { ko: "관련 특허", en: "Patent" }, v: { ko: "국내 등록 제 10-2681128 호 및 국제 PCT 출원 (PCT/KR2023/000285)", en: "KR Patent No. 10-2681128 & PCT/KR2023/000285" } },
        { k: { ko: "주요 활용", en: "Application" }, v: { ko: "뇌손상 환자의 발목 경직 완화 및 관절가동범위 회복 중재", en: "Ankle spasticity relief and joint mobility recovery" } }
      ],
      tracks: ["tini"]
    },
    {
      id: "dev-patent-bike",
      mediaStyle: "schematic",
      src: "assets/sch-patent-bike.svg",
      width: 800,
      height: 600,
      category: { ko: "특허 개발 운동기기", en: "Patented Exercise Bike" },
      name: { ko: "발전 보조 충전 운동기기 (특허 자전거)", en: "Power-Generating Smart Exercise Bike (Patented)" },
      desc: {
        ko: "연구실 아이디어로 개발해 특허 등록을 마친 실내 운동 자전거로, 페달링 회전력으로 전력을 만들어 스마트폰을 직접 충전하며 기계적 저항을 조절할 수 있습니다.",
        en: "Patented exercise bicycle conceived by MSLab that converts pedaling power to charge smartphones while offering adjustable mechanical resistance."
      },
      specs: [
        { k: { ko: "관련 특허", en: "Patent" }, v: { ko: "국내 등록 제 10-2757993 호 (발전 보조 및 기계적 저항 조절 기능을 포함하는 운동기기)", en: "KR Patent No. 10-2757993 (Exercise Equipment with Power Generation & Resistance Control)" } },
        { k: { ko: "핵심 기능", en: "Key Feature" }, v: { ko: "페달링 자체 발전 스마트폰 충전 기능, 운동 속도별 LED 피드백, 기계적 저항 조절", en: "Pedal-powered smartphone charging, LED speed feedback, mechanical resistance control" } }
      ],
      tracks: ["biomechanics", "digital"]
    },
    {
      id: "dev-ankle-robot",
      mediaStyle: "cutout",
      src: "assets/study-ankle-robot.webp",
      width: 1100,
      height: 828,
      category: { ko: "웨어러블 보행 시제품", en: "Wearable Gait Prototype" },
      name: { ko: "TINI 연계 웨어러블 발목 보조 로봇", en: "TINI-Integrated Wearable Ankle Robot" },
      desc: {
        ko: "공압 구동기, 발바닥 압력 깔창 센서, 전기신경억제(TINI)를 결합해 걸을 때 발목 처짐을 막고 발등굽힘을 보조하는 연구실 실물 시스템입니다.",
        en: "Wearable prototype integrating pneumatic actuation, pressure insoles, and TINI stimulation to assist ankle dorsiflexion during gait."
      },
      specs: [
        { k: { ko: "핵심 구성", en: "Components" }, v: { ko: "공압 발목 구동기, FSR 족저압 깔창 센서, 경골신경 TINI 모듈", en: "Pneumatic Ankle Actuator, FSR Insole, Tibial-Nerve TINI Module" } },
        { k: { ko: "검증 연구", en: "Publication" }, v: { ko: "Gait & Posture (2023) 게재, 보행 중 발목 발등굽힘 개선 검증", en: "Published in Gait & Posture (2023)" } }
      ],
      tracks: ["tini", "biomechanics"]
    }
  ],

  /* ========================================================================
     그룹 2: 생체역학 계측장비 및 분석 소프트웨어 (9종, 3x3 그리드)
     ======================================================================== */
  equipment: [
    {
      id: "optitrack",
      mediaStyle: "cutout",
      src: "assets/eq-optitrack.png",
      width: 445,
      height: 294,
      category: { ko: "3D 광학식 동작분석 (14대)", en: "3D Motion Capture (14 Cams)" },
      name: { ko: "OptiTrack Prime 13", en: "OptiTrack Prime 13" },
      desc: {
        ko: "상부 트러스에 설치된 14대 적외선 카메라로 전신 반사 마커의 3차원 움직임을 고속 정밀 계측합니다.",
        en: "14 infrared optical cameras capturing full-body 3D marker trajectories at high speed."
      },
      specs: [
        { k: { ko: "보유 규모", en: "Configuration" }, v: { ko: "OptiTrack Prime 13 적외선 카메라 14대 (100~240 Hz)", en: "14 OptiTrack Prime 13 Cameras (100-240 Hz)" } }
      ],
      tracks: ["biomechanics", "synergy", "digital"]
    },
    {
      id: "sw-motive",
      mediaStyle: "photo-dark",
      src: "assets/eq-motive.jpg",
      width: 988,
      height: 635,
      category: { ko: "3D 동작분석 소프트웨어", en: "3D Motion Capture S/W" },
      name: { ko: "OptiTrack Motive", en: "OptiTrack Motive" },
      desc: {
        ko: "14대 광학 카메라 캘리브레이션, 43마커 전신 3D 골격 실시간 추적, 지면반력기 및 외부 센서 신호를 통합 수집하는 핵심 동작분석 소프트웨어입니다.",
        en: "Core optical capture software for 14-camera calibration, real-time 43-marker skeleton tracking, and synchronized force-plate/EMG acquisition."
      },
      specs: [
        { k: { ko: "주요 기능", en: "Capabilities" }, v: { ko: "실시간 3D 마커, 골격 트래킹, 지면반력 벡터 연동, C3D 데이터 추출", en: "Real-time 3D marker & skeleton tracking, GRF overlay, C3D export" } }
      ],
      tracks: ["biomechanics", "synergy", "digital"]
    },
    {
      id: "sw-visual3d",
      mediaStyle: "photo-contain",
      src: "assets/eq-visual3d.jpg",
      width: 1280,
      height: 653,
      category: { ko: "생체역학 분석 소프트웨어", en: "Biomechanics Analysis S/W" },
      name: { ko: "C-Motion Visual3D v6 Professional", en: "C-Motion Visual3D v6 Professional" },
      desc: {
        ko: "3차원 동작, 지면반력, 근전도 데이터를 결합해 6자유도 인체 분절 모델링, 관절 각도, 관절 모멘트, 역동역학 계산을 수행하는 표준 생체역학 분석 소프트웨어입니다.",
        en: "Industry-standard 6-DOF biomechanics modeling software computing joint kinematics, inverse dynamics moments, and synchronized EMG pipelines."
      },
      specs: [
        { k: { ko: "주요 기능", en: "Capabilities" }, v: { ko: "3D 역동역학(관절 각도, 힘, 모멘트), 보행, 스쿼트, 자세교란 정밀 파이프라인", en: "3D inverse dynamics, gait, squat, and perturbation pipelines" } }
      ],
      tracks: ["biomechanics", "synergy"]
    },
    {
      id: "emg-delsys",
      mediaStyle: "cutout",
      src: "assets/eq-emg-delsys.png",
      width: 900,
      height: 506,
      category: { ko: "16채널 무선 근전도", en: "16ch Wireless EMG" },
      name: { ko: "DELSYS Trigno Avanti", en: "DELSYS Trigno Avanti" },
      desc: {
        ko: "최대 16개 근육의 표면근전도 신호를 무선으로 동시 수집해 근육시너지와 근협응을 정밀 분석합니다.",
        en: "16-channel wireless surface EMG system for muscle synergy and coordination analysis."
      },
      specs: [
        { k: { ko: "채널 구성", en: "Channels" }, v: { ko: "무선 표면근전도 16채널 동시 계측 (1,000 Hz)", en: "16-Channel Wireless Surface EMG (1,000 Hz)" } }
      ],
      tracks: ["synergy", "biomechanics", "tini"]
    },
    {
      id: "bts-freeemg",
      mediaStyle: "cutout",
      src: "assets/eq-bts-freeemg.jpg",
      width: 426,
      height: 376,
      category: { ko: "초소형 무선 근전도", en: "Ultralight Wireless EMG" },
      name: { ko: "BTS FREEEMG 1000", en: "BTS FREEEMG 1000" },
      desc: {
        ko: "초소형, 경량 프로브 구조의 무선 표면근전도 시스템으로 동작 방해 없이 스포츠, 재활 및 임상 현장의 근활성 평가에 폭넓게 활용합니다.",
        en: "Ultralight wireless surface EMG system enabling unrestricted muscle activation assessment in sports and clinical rehabilitation."
      },
      specs: [
        { k: { ko: "장비 모델", en: "Model" }, v: { ko: "BTS Bioengineering FREEEMG 1000 초소형 무선 표면근전도", en: "BTS Bioengineering FREEEMG 1000 Wireless sEMG System" } }
      ],
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "amti",
      mediaStyle: "cutout",
      src: "assets/eq-amti-forceplate.jpg",
      width: 1024,
      height: 695,
      category: { ko: "3축 지면반력기 (총 4대)", en: "3-Axis Force Plates (4 Units)" },
      name: { ko: "지면반력기 (AMTI 2대, Bertec 2대)", en: "Force Plates (2 AMTI, 2 Bertec)" },
      desc: {
        ko: "보행로 매립형 AMTI 2대(BP400600, BMS400600)와 Bertec 지면반력기 2대, 총 4대로 보행, 스쿼트, 점프 시 3축 지면반력과 압력중심(CoP)을 계측합니다.",
        en: "Four 3-axis force plates (2 floor-embedded AMTI, 2 Bertec) measuring ground reaction forces, CoP, and joint moments."
      },
      specs: [
        { k: { ko: "보유 규모", en: "Configuration" }, v: { ko: "AMTI 지면반력기 2대 + Bertec 지면반력기 2대 (총 4대)", en: "2 AMTI Force Plates + 2 Bertec Force Plates (4 Total)" } }
      ],
      tracks: ["biomechanics", "synergy"]
    },
    {
      id: "perturbation",
      mediaStyle: "photo",
      src: "assets/eq-perturbation.jpg",
      width: 1280,
      height: 720,
      category: { ko: "낙상저항, 자세교란 장비", en: "Perturbation Platform" },
      name: { ko: "자세교란 이동 플랫폼", en: "Motorized Perturbation Platform" },
      desc: {
        ko: "예기치 않은 지면 이동을 정밀 속도로 유발하고 내장 지면반력기와 천장 안전 하네스로 낙상저항력과 자세 회복 반응을 안전하게 계측합니다.",
        en: "Triggers controlled unexpected surface translations with an embedded force plate and safety harness to quantify fall resistance."
      },
      specs: [
        { k: { ko: "주요 기능", en: "Function" }, v: { ko: "선형 구동 지면 이동 유발, 내장 지면반력기 및 천장 하네스 연동", en: "Linear surface translation with embedded force plate & safety harness" } }
      ],
      tracks: ["synergy"]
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
        ko: "무선 초음파 탐촉자와 태블릿을 연동해 배가로근 등 심부 근육의 두께와 연부조직 형태를 비침습적으로 실시간 확인합니다.",
        en: "Wireless linear ultrasound linked to a tablet for real-time non-invasive deep muscle thickness and soft-tissue imaging."
      },
      specs: [
        { k: { ko: "장비 모델", en: "Model" }, v: { ko: "HEALCERION SONON 300L 선형 무선 초음파", en: "HEALCERION SONON 300L Linear Wireless Ultrasound" } }
      ],
      tracks: ["biomechanics", "digital"]
    },
    {
      id: "esync-daq",
      mediaStyle: "photo-dark",
      src: "assets/eq-esync-motive.jpg",
      width: 1257,
      height: 884,
      category: { ko: "데이터 통합 동기화 시스템", en: "Hardware Sync & DAQ" },
      name: { ko: "OptiTrack eSync 2 및 NIDAQ 통합 동기화", en: "OptiTrack eSync 2 & NIDAQ Sync System" },
      desc: {
        ko: "광학 카메라 14대, 지면반력기 4대, 16채널 무선 근전도의 샘플링 클럭과 트리거 신호를 밀리초 단위로 완벽하게 동기화하여 동시 기록합니다.",
        en: "Hardware clock and trigger synchronization hub aligning 14 optical cameras, 4 force plates, and 16-channel EMG to millisecond precision."
      },
      specs: [
        { k: { ko: "동기화 구성", en: "Sync Setup" }, v: { ko: "OptiTrack eSync 2 + National Instruments DAQ (1,000 Hz 아날로그 동기)", en: "OptiTrack eSync 2 + NI-DAQ (1,000 Hz Analog Sync)" } }
      ],
      tracks: ["biomechanics", "synergy"]
    }
  ],

  /* ========================================================================
     그룹 3: 운동생리, 체성분 및 근력, 감각 평가 장비 (11종)
     ======================================================================== */
  assessmentEquipment: [
    {
      id: "metabolic-treadmill",
      mediaStyle: "photo",
      src: "assets/eq-cpet-real.jpg",
      width: 1000,
      height: 1233,
      category: { ko: "심폐운동부하, 호흡대사", en: "Cardiopulmonary / CPET" },
      name: { ko: "호흡가스 분석기 및 운동부하 트레드밀 (Ultima Series)", en: "Metabolic Gas Analyzer & Treadmill (MGC Ultima Series)" },
      desc: {
        ko: "MGC Diagnostics Ultima 호흡가스 분석기, 12유도 심전도, 운동부하 트레드밀을 연동해 최대산소섭취량(VO2max), 환기역치 및 심폐 대사 반응을 정밀 측정합니다.",
        en: "Integrated MGC Ultima metabolic gas analyzer, 12-lead ECG, and stress-test treadmill measuring VO2max, ventilatory threshold, and cardiopulmonary responses."
      },
      specs: [
        { k: { ko: "주요 구성", en: "System" }, v: { ko: "MGC Diagnostics Ultima Series 호흡가스 분석기, 심전도부하기, 트레드밀 연동", en: "MGC Diagnostics Ultima Series CPET, 12-Lead ECG & Stress Treadmill" } }
      ],
      tracks: ["digital", "biomechanics"]
    },
    {
      id: "wingate-ergometer",
      mediaStyle: "schematic",
      src: "assets/sch-wingate-ergometer.svg",
      width: 800,
      height: 600,
      category: { ko: "무산소성 파워 평가", en: "Anaerobic Power Testing" },
      name: { ko: "자전거 에르고미터 (Lode Excalibur Sport, 윈게이트)", en: "Cycle Ergometer (Lode Excalibur Sport, Wingate)" },
      desc: {
        ko: "정밀 전자부하 제어 자전거 에르고미터로 30초 윈게이트(Wingate) 무산소성 파워 검사, 최대 및 평균 출력, 근피로 지수 측정에 활용합니다.",
        en: "Precision electronically braked cycle ergometer (Lode Excalibur Sport) for 30-second Wingate anaerobic power and fatigue index testing."
      },
      specs: [
        { k: { ko: "장비 모델", en: "Model" }, v: { ko: "Lode Excalibur Sport 자전거 에르고미터 (윈게이트 무산소성 파워 평가)", en: "Lode Excalibur Sport Cycle Ergometer (Wingate Anaerobic Power)" } }
      ],
      tracks: ["biomechanics"]
    },
    {
      id: "inbody-analyzer",
      mediaStyle: "schematic",
      src: "assets/sch-inbody.svg",
      width: 800,
      height: 600,
      category: { ko: "체성분, 신체계측", en: "Body Composition" },
      name: { ko: "체성분 분석기 (InBody, 신장계 연동)", en: "Body Composition Analyzer (InBody & Stadiometer)" },
      desc: {
        ko: "다주파수 생체전기임피던스 방식으로 골격근량, 체지방률, 부위별 근육 균형 및 체수분을 정밀 분석해 운동 중재 전후 신체 조성 변화를 평가합니다.",
        en: "Multi-frequency bioelectrical impedance analyzer quantifying skeletal muscle mass, body fat percentage, segmental lean balance, and hydration."
      },
      specs: [
        { k: { ko: "주요 측정", en: "Metrics" }, v: { ko: "골격근량, 체지방률, 부위별 좌우 근육 균형, 기초대사량 및 신장 측정", en: "Skeletal muscle mass, body fat %, segmental muscle balance & height" } }
      ],
      tracks: ["digital", "biomechanics"]
    },
    {
      id: "blood-centrifuge",
      mediaStyle: "schematic",
      src: "assets/sch-blood-centrifuge.svg",
      width: 800,
      height: 600,
      category: { ko: "혈액 대사, 생화학 분석", en: "Blood & Centrifuge Analysis" },
      name: { ko: "혈액 분석기 및 원심분리기", en: "Blood Analyzer & Laboratory Centrifuge" },
      desc: {
        ko: "운동 부하 전후 혈액 시료의 원심분리 전처리와 대사, 피로 관련 혈액 지표 분석에 활용하는 운동생리 생화학 분석 장비입니다.",
        en: "Laboratory centrifuge and blood analysis instrumentation supporting pre/post-exercise metabolic and fatigue biomarker evaluation."
      },
      specs: [
        { k: { ko: "주요 활용", en: "Applications" }, v: { ko: "혈액 검체 원심분리 및 운동 생리, 대사 지표 분석", en: "Blood sample centrifugation and exercise metabolic biomarker assays" } }
      ],
      tracks: ["digital"]
    },
    {
      id: "reagent-fridge",
      mediaStyle: "schematic",
      src: "assets/sch-reagent-fridge.svg",
      width: 800,
      height: 600,
      category: { ko: "시약, 검체 정온 보관", en: "Reagent & Sample Storage" },
      name: { ko: "시약 및 검체 전용 냉장 보관장비", en: "Laboratory Reagent & Sample Refrigerator" },
      desc: {
        ko: "혈액 분석 시약과 생화학 검체를 정밀 제어 온도에서 안전하게 보관하여 실험 데이터의 재현성과 신뢰도를 유지합니다.",
        en: "Temperature-controlled laboratory refrigerator ensuring safe storage of assay reagents and biological specimens."
      },
      specs: [
        { k: { ko: "주요 기능", en: "Function" }, v: { ko: "연구용 시약 및 검체 정온 냉장 보관 설비", en: "Precision cold storage for laboratory reagents and samples" } }
      ],
      tracks: ["digital"]
    },
    {
      id: "microfet2",
      mediaStyle: "cutout",
      src: "assets/eq-microfet2.jpg",
      width: 598,
      height: 359,
      category: { ko: "디지털 휴대용 근력계", en: "Digital HHD" },
      name: { ko: "Hoggan MicroFET2 근력계", en: "Hoggan MicroFET2 Dynamometer" },
      desc: {
        ko: "관절별 최대 등척성 근력을 디지털 수치로 정밀하게 측정하는 임상 표준 휴대용 도수 근력계(Handheld Dynamometer)입니다.",
        en: "Clinical-standard digital handheld dynamometer for precise quantitative joint isometric strength testing."
      },
      specs: [
        { k: { ko: "장비 모델", en: "Model" }, v: { ko: "Hoggan Scientific MicroFET2 디지털 휴대용 근력계", en: "Hoggan Scientific MicroFET2 Digital Handheld Dynamometer" } }
      ],
      tracks: ["biomechanics", "tini"]
    },
    {
      id: "dynamometer",
      mediaStyle: "cutout",
      src: "assets/eq-dynamometer.jpg",
      width: 900,
      height: 603,
      category: { ko: "밀기, 당기기, 압통 겸용 동력계", en: "Push-Pull & PPT Gauge" },
      name: { ko: "Baseline Push-Pull 다기능 동력계", en: "Baseline Push-Pull & PPT Dynamometer" },
      desc: {
        ko: "다양한 어댑터를 교체해 밀기(Push), 당기기(Pull) 근력, 압통역치(PPT) 및 산업 현장의 인체공학적 힘 부하를 다목적으로 측정하는 동력계입니다.",
        en: "Multi-attachment force gauge measuring push strength, pull force, pressure pain threshold (PPT), and ergonomic workplace loads."
      },
      specs: [
        { k: { ko: "장비 구성", en: "Configuration" }, v: { ko: "Baseline Push-Pull Force Gauge (밀기 패드, 당기기 후크, 압통 팁 세트)", en: "Baseline Push-Pull Force Gauge with push pads, pull hooks & PPT tip" } }
      ],
      tracks: ["biomechanics", "tini"]
    },
    {
      id: "vonfrey",
      mediaStyle: "photo",
      src: "assets/eq-vonfrey.jpg",
      width: 800,
      height: 410,
      category: { ko: "피부 감각 역치 (20종)", en: "Sensory Threshold (20-Piece)" },
      name: { ko: "Aesthesio Von Frey 필라멘트", en: "Aesthesio Von Frey Filaments" },
      desc: {
        ko: "20단계 규격 압력 필라멘트로 피부 촉각 역치와 전기자극 전후 말초 감각 민감도 변화를 정량 평가합니다.",
        en: "20-piece calibrated monofilament set for cutaneous tactile threshold assessment."
      },
      specs: [
        { k: { ko: "장비 구성", en: "Configuration" }, v: { ko: "Aesthesio Precision Tactile Sensory Evaluator (20종 풀세트)", en: "Aesthesio 20-Piece Tactile Sensory Kit" } }
      ],
      tracks: ["tini"]
    },
    {
      id: "algometer-ppt",
      mediaStyle: "schematic",
      src: "assets/sch-algometer-ppt.svg",
      width: 800,
      height: 600,
      category: { ko: "압통역치(PPT) 정량 평가", en: "Pressure Pain Threshold" },
      name: { ko: "압통역치 측정기 (FPK 20 Pressure Algometer)", en: "Pressure Algometer (FPK 20 PPT Evaluator)" },
      desc: {
        ko: "1 cm² 표준 압력 탐촉자로 근막통증 유발점과 말초 부위의 압통 역치(PPT)를 정량 측정하며, TINI 전기자극 진통 효과 검증 연구에 핵심 활용합니다.",
        en: "Calibrated 1 cm² pressure algometer quantifying pressure pain threshold (PPT) in myofascial trigger-point and TINI hypoalgesia studies."
      },
      specs: [
        { k: { ko: "검증 활용", en: "Research Use" }, v: { ko: "FPK 20 Pressure Algometer (Scientific Reports 2023 등 임상 검증 활용)", en: "FPK 20 Pressure Algometer (Validated in Scientific Reports 2023)" } }
      ],
      tracks: ["tini"]
    },
    {
      id: "handgrip-digital",
      mediaStyle: "schematic",
      src: "assets/sch-handgrip-digital.svg",
      width: 800,
      height: 600,
      category: { ko: "상지, 전신 근력 지표", en: "Grip Strength Assessment" },
      name: { ko: "전자 악력계 (Digital Handgrip Dynamometer)", en: "Digital Handgrip Dynamometer" },
      desc: {
        ko: "디지털 로드셀 방식으로 좌우 손아귀 최대 악력과 대칭성을 0.1 kg 단위로 정밀 측정하며, 노인 근감소증 선별과 선수 기초체력 평가에 활용합니다.",
        en: "Digital load-cell handgrip dynamometer measuring bilateral peak grip force to 0.1 kg precision for sarcopenia screening and athletic assessment."
      },
      specs: [
        { k: { ko: "주요 활용", en: "Applications" }, v: { ko: "좌우 최대 악력 측정, 근감소증 및 상지 재활 경과 평가", en: "Bilateral peak grip strength, sarcopenia & upper-limb rehab tracking" } }
      ],
      tracks: ["biomechanics", "digital"]
    },
    {
      id: "back-dynamometer",
      mediaStyle: "schematic",
      src: "assets/sch-back-dynamometer.svg",
      width: 800,
      height: 600,
      category: { ko: "체간, 하지 신전 근력", en: "Back-Leg Dynamometry" },
      name: { ko: "배근력 측정장비 (Back-Leg Dynamometer)", en: "Back-Leg Strength Dynamometer" },
      desc: {
        ko: "기립 자세에서 당기는 힘을 통해 허리, 등 및 하지 전체의 신전 근력(배근력)을 측정하여 체간 안정성과 기초 근력 수준을 정량 평가합니다.",
        en: "Standing pull-up dynamometer evaluating isometric trunk, back, and lower-limb extension strength for core stability and baseline fitness."
      },
      specs: [
        { k: { ko: "주요 활용", en: "Applications" }, v: { ko: "체간 및 전신 신전 근력(배근력) 측정, 선수 및 일반인 기초 체력 평가", en: "Isometric back/leg extension force and athletic baseline profiling" } }
      ],
      tracks: ["biomechanics"]
    }
  ],

  /* ========================================================================
     그룹 4: 연구 및 전공 실습 공간 (5실 — 대표 1실 전폭 + 2x2 실습실 실사진)
     ======================================================================== */
  environments: [
    {
      id: "space-biomech-lab",
      featured: true,
      src: "assets/photo-lab-3d-render.jpg",
      width: 1200,
      height: 675,
      fit: "cover",
      category: { ko: "대표 전용 연구 공간", en: "Flagship Biomechanics Lab" },
      name: {
        ko: "1. 생체역학 분석 실험실 (3D 동작, 근전도, 자세교란 통합 계측)",
        en: "1. Biomechanics Analysis Lab (3D Motion, EMG & Perturbation)"
      },
      desc: {
        ko: "14대 OptiTrack 광학 카메라, 바닥 매립형 지면반력기 4대, 16채널 무선 근전도, 천장 안전 하네스 및 자세교란 플랫폼이 통합 구축된 연구 및 동작분석 실습 공간입니다.",
        en: "Flagship facility housing 14 OptiTrack cameras, 4 force plates, 16-channel wireless EMG, an overhead safety harness, and motorized perturbation platform."
      },
      specs: [
        { k: { ko: "주요 활용", en: "Usage" }, v: { ko: "국가 R&D 생체역학 계측, 대학원 연구, 4학년 동작분석(AI활용) 전공 실습", en: "National R&D testing, graduate research, and undergraduate motion analysis labs" } }
      ],
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "space-sling-rehab",
      src: "assets/space-sling-real.jpg",
      width: 880,
      height: 660,
      fit: "cover",
      category: { ko: "임상, 스포츠재활 실습 공간", en: "Clinical Rehab Simulation Lab" },
      name: {
        ko: "2. 스포츠재활센터 시뮬레이션 실습실 (슬링, 운동치료)",
        en: "2. Sports Rehabilitation Center Simulation Lab (Sling & Therapy)"
      },
      desc: {
        ko: "천장 현수 슬링(Sling) 시스템과 다수의 운동치료 베드를 갖춘 실제 스포츠재활센터 규모 시뮬레이션 공간으로, 코어 안정화, 도수 및 운동치료를 실습, 연구합니다.",
        en: "Full-scale simulated sports rehabilitation center with overhead sling systems and treatment plinths for core stabilization and therapeutic exercise."
      },
      specs: [
        { k: { ko: "주요 설비", en: "Facilities" }, v: { ko: "천장 현수 슬링(Sling) 시스템, 다인용 운동치료 베드, 해부학 모형 및 재활 소도구", en: "Overhead sling suspension systems, therapeutic plinths & rehab equipment" } }
      ],
      tracks: ["synergy", "tini"]
    },
    {
      id: "space-weight-pt",
      src: "assets/space-weight-real.jpg",
      width: 880,
      height: 660,
      fit: "cover",
      category: { ko: "웨이트, 트레이닝 실습 공간", en: "PT & Weight Training Lab" },
      name: {
        ko: "3. 퍼스널트레이닝센터 시뮬레이션 실습실 (웨이트 트레이닝)",
        en: "3. Personal Training Center Simulation Lab (Weight Training)"
      },
      desc: {
        ko: "파워랙, 프리웨이트, 저항성 트레이닝 기구와 트레드밀을 갖춘 퍼스널트레이닝 시뮬레이션 실습실로, 스쿼트 등 웨이트 동작 분석 및 근력 트레이닝을 연구합니다.",
        en: "Simulated PT studio outfitted with power racks, free weights, and treadmills for resistance exercise mechanics and training research."
      },
      specs: [
        { k: { ko: "주요 설비", en: "Facilities" }, v: { ko: "파워랙, 프리웨이트, 저항성 머신, 트레드밀 및 트레이닝 실기 장비", en: "Power racks, free weights, resistance machines & treadmills" } }
      ],
      tracks: ["biomechanics", "synergy"]
    },
    {
      id: "space-golf",
      src: "assets/space-golf-real.jpg",
      width: 880,
      height: 660,
      fit: "cover",
      category: { ko: "종목 특화 실기, 분석 공간", en: "Screen Golf Practice Lab" },
      name: {
        ko: "4. 골프 실습실 (스크린골프 스윙 분석)",
        en: "4. Golf Practice Lab (Screen Golf & Swing Analysis)"
      },
      desc: {
        ko: "실내 스크린골프 시뮬레이터(GTR)를 갖춘 전용 골프 실습실로, 골프 스윙과 퍼팅의 생체역학적 분석 및 골프 상해 예방, 맞춤형 운동 지도를 연구합니다.",
        en: "Dedicated indoor screen golf simulator bay (GTR) supporting biomechanical swing/putting evaluation and golf injury-prevention studies."
      },
      specs: [
        { k: { ko: "주요 설비", en: "Facilities" }, v: { ko: "GTR 스크린골프 시뮬레이터 타석, 스윙 궤적 및 임팩트 분석 환경", en: "GTR screen golf simulator bay with swing & impact tracking" } }
      ],
      tracks: ["biomechanics"]
    },
    {
      id: "space-physiology",
      src: "assets/space-physio-real.jpg",
      width: 880,
      height: 660,
      fit: "cover",
      category: { ko: "운동생리, 심폐부하 측정 공간", en: "Exercise Physiology Lab" },
      name: {
        ko: "5. 운동생리 실습실 (호흡가스, 트레드밀, 에르고미터, 인바디)",
        en: "5. Exercise Physiology Lab (CPET, Treadmill, Ergometer & InBody)"
      },
      desc: {
        ko: "MGC Ultima 호흡가스 분석기 연동 트레드밀, Lode Excalibur Sport 자전거 에르고미터, InBody 체성분 분석기, 혈액 및 원심분리 설비를 활용해 심폐기능과 운동 대사를 평가합니다.",
        en: "Houses the MGC Ultima metabolic analyzer, stress treadmill, Lode Excalibur Sport ergometer, InBody, and blood/centrifuge systems for physiological assessment."
      },
      specs: [
        { k: { ko: "주요 설비", en: "Facilities" }, v: { ko: "호흡가스 분석기, 연동 트레드밀, Lode 자전거 에르고미터, InBody, 혈액 분석 및 원심분리기", en: "Metabolic cart, treadmill, Lode ergometer, InBody & blood/centrifuge systems" } }
      ],
      tracks: ["digital", "biomechanics"]
    }
  ],

  auxiliaryTools: [
    {
      label: { ko: "재활, 균형 및 근막이완 소도구", en: "Rehab, Balance & Mobility Tools" },
      items: {
        ko: "보수볼(BOSU), 토구(TOGU) 밸런스 패드, 폼롤러, 굿볼(Goodball), 저항성 탄력밴드(세라밴드), 짐볼, 밸런스 보드 등",
        en: "BOSU balance trainers, TOGU balance pads, foam rollers, Goodball myofascial tools, resistance bands, stability balls, and balance boards"
      }
    },
    {
      label: { ko: "트레이닝 및 현장 실기 기자재", en: "Strength & Field Practical Equipment" },
      items: {
        ko: "파워랙 및 프리웨이트(바벨, 덤벨), 케틀벨, 메디신볼, 천장 현수 슬링(Sling) 소도구, 도수 및 스포츠 테이핑 실습 기자재 등",
        en: "Power racks, free weights (barbells & dumbbells), kettlebells, medicine balls, overhead sling accessories, and manual/sports taping kits"
      }
    }
  ],

  publications: [
    /* ---------- 2026 (2편: intl 1, kci 1) ---------- */
    {
      id: "2026-kim-aospt",
      era: "mslab",
      year: 2026,
      index: "kci",
      title: "Muscle Coordination Analysis in Postural Control during Support Surface Translations: A Methodological Review",
      titleKo: "지지면 이동 중 자세 제어에서의 근육 협응 분석: 방법론적 고찰",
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
      index: "scie",
      title: "Comparative Analysis of Muscle Coordination Patterns During Squatting in Trained and Untrained Individuals",
      titleKo: "숙련자와 비숙련자의 스쿼트 동작 중 근육 협응 패턴 비교 분석",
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
      index: "scopus",
      title: "Does body weight support improve neural and biomechanical measures during treadmill gait in children with unilateral cerebral palsy?",
      titleKo: "편측 뇌성마비 아동의 트레드밀 보행 시 체중 지지가 신경 및 생체역학 지표에 미치는 영향",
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
      titleKo: "근전도 기술 분야 국가 R&D 동향: 스포츠재활 및 물리치료 분야 융합 가능성 탐색",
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
      index: "scie",
      title: "Inter-subject variability in muscle synergies during squatting movements",
      titleKo: "스쿼트 동작 중 나타나는 근육시너지의 개인 간 변동성 분석",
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
      titleKo: "운동 숙련도에 따른 스쿼트의 생체역학적 특성 이해: 운동형상학, 운동역학 및 근활성도 중심으로",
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
      titleKo: "영국 스포츠재활사협회(BASRaT) 교육 프레임워크 관점에서 본 국내 스포츠재활학과 교육과정 현황",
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
      titleKo: "골다공증 관리: 약물치료와 저항운동의 상승효과 고찰",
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
      titleKo: "스마트 홈트레이닝이 농촌 노인의 하지근력과 우울감에 미치는 영향",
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
      index: "scie",
      title: "Kilohertz-frequency interferential current induces hypoalgesic effects more comfortably than TENS",
      titleKo: "킬로헤르츠 간섭전류 자극이 기존 TENS보다 편안하게 통증 완화 효과를 유도하는 기전",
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
      titleKo: "치매 관리를 위한 디지털치료기기 국가 연구개발 현황",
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
      index: "scie",
      title: "Combining transcutaneous interferential-current for nerve inhibition with a robotic assistant device for increasing ankle dorsiflexion in walking",
      titleKo: "보행 중 발목 발등굽힘 증가를 위한 경피 전기신경억제(TINI)와 웨어러블 보조 로봇의 결합",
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
      index: "scie",
      title: "Evaluation of the resection efficiency and safety of an enhanced power plasma generator using cadaveric intervertebral discs",
      titleKo: "사체 추간판을 이용한 고출력 플라즈마 발생기의 절제 효율 및 안전성 평가",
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
      titleKo: "신체활동부족 해결 방안으로서 국내 운동 서비스의 실제: 사적재와 공공재 관점에서",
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
      titleKo: "지역사회 장애인 재활운동 및 체육 프로그램 운영 현황 분석: 충청북도 사례를 중심으로",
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
      index: "scie",
      title: "External walking environment differentially affects muscle synergies in children with cerebral palsy and typical development",
      titleKo: "외부 보행 환경이 뇌성마비 아동과 정상 발달 아동의 근육시너지에 미치는 차별적 영향",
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
      index: "scie",
      title: "Greater Reliance on Cerebral Palsy-Specific Muscle Synergies During Gait Relates to Poorer Temporal-Spatial Performance Measures",
      titleKo: "보행 중 뇌성마비 특이적 근육시너지 의존도 증가와 시공간적 보행 수행 저하의 관련성",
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
      titleKo: "스포츠의학의 역사적 고찰 및 발전과정",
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
      index: "scie",
      title: "Specific muscle coordination patterns of taekwondo roundhouse kick in athletes and non-athletes",
      titleKo: "태권도 선수와 일반인의 돌려차기 동작에서 나타나는 특이적 근육 협응 패턴",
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
      index: "scie",
      title: "Mu Rhythm during Standing and Walking Is Altered in Children with Unilateral Cerebral Palsy Compared to Children with Typical Development",
      titleKo: "편측 뇌성마비 아동과 정상 발달 아동의 기립 및 보행 시 뇌파 뮤(Mu) 리듬 변화 비교",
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
      index: "scie",
      title: "Development and Clinical Evaluation of a Web-Based Upper Limb Home Rehabilitation System Using a Smartwatch and Machine Learning Model for Chronic Stroke Survivors",
      titleKo: "만성 뇌졸중 생존자를 위한 스마트워치와 머신러닝 기반 웹 상지 가정 재활 시스템 개발 및 임상 평가",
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
      index: "scie",
      title: "Children With Unilateral Cerebral Palsy Utilize More Cortical Resources for Similar Motor Output During Treadmill Gait",
      titleKo: "편측 뇌성마비 아동이 트레드밀 보행 시 유사한 운동 출력을 위해 더 많은 대뇌 피질 자원을 활용하는 현상",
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
      index: "scie",
      title: "Inter-dependence between mathematically independent variability components in human multi-finger force control",
      titleKo: "인간 다중 손가락 힘 조절에서 수학적으로 독립된 변동성 성분 간의 상호 의존성",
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
      titleKo: "무릎 푸시업 플러스 운동 시 슬링과 진동기의 적용이 건강한 성인의 체간 근육 활성도에 미치는 영향",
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
      index: "scopus",
      title: "Choice of Muscles for Extracting Consistent Motor Modules: The Effect of Trial-to-Trial Electromyography Repeatability",
      titleKo: "일관된 운동 모듈 추출을 위한 근육 선택: 반복 시행 근전도 재현성의 영향",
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
      index: "scie",
      title: "Transcutaneous high-frequency alternating current for rapid reversible muscle force reduction below pain threshold",
      titleKo: "통증 역치 이하에서 빠르고 가역적인 근력 감소를 유도하는 경피 고주파 교류전류 기법",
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
      index: "scie",
      title: "Artificial Neural Network Learns Clinical Assessment of Spasticity in Modified Ashworth Scale",
      titleKo: "수정 애쉬워스 척도(MAS) 기반 임상 경직 평가를 학습하는 인공신경망 모델",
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
      index: "scie",
      title: "A soft massage tool is advantageous for compressing deep soft tissue with low muscle tension: Therapeutic evidence for self-myofascial release",
      titleKo: "부드러운 마사지 도구가 낮은 근긴장으로 심부 연부조직을 압박하는 이점: 자가 근막이완의 치료적 근거",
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
      index: "scie",
      title: "Muscle Synergies for Turning During Human Walking",
      titleKo: "인간 보행 중 방향 전환 동작을 위한 근육시너지 분석",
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
      index: "scie",
      title: "Optimal Parameters for Intervertebral Disk Resection Using Aqua-Plasma Beams",
      titleKo: "아쿠아 플라즈마 빔을 이용한 추간판 절제의 최적 매개변수 분석",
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
      titleKo: "세라밴드 사용 유무에 따른 플랭크 운동 시 신체 근육 활성도의 비교 분석",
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
      index: "scie",
      title: "Technical development of transcutaneous electrical nerve inhibition using medium-frequency alternating current",
      titleKo: "중주파 교류전류를 이용한 경피 전기신경억제(TINI)의 기술적 개발",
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
      index: "scie",
      title: "Children With Cerebral Palsy Have Greater Stride-to-Stride Variability of Muscle Synergies During Gait Than Typically Developing Children",
      titleKo: "뇌성마비 아동의 보행 시 정상 발달 아동보다 크게 나타나는 걸음 간 근육시너지 변동성",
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
      index: "scie",
      title: "Specific muscle synergies in national elite female ice hockey players in response to unexpected external perturbation",
      titleKo: "예기치 않은 외부 자세교란에 대한 국가대표 여자 아이스하키 선수의 특이적 근육시너지",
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
      index: "scie",
      title: "The relation between abdominal muscle asymmetry and trunk postural stability: An ultrasound imaging study",
      titleKo: "복부 근육 비대칭과 체간 자세 안정성의 관계: 초음파 영상 연구",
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
      index: "scie",
      title: "Feasibility of Navigable Percutaneous Disk Decompressor (L'DISQ-C) for Cervical Disk Herniation",
      titleKo: "경추 추간판 탈출증 치료를 위한 방향 조절형 경피적 디스크 감압기(L'DISQ-C)의 타당성 평가",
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
      titleKo: "보행 과정에서 발생하는 복합 근육 활성의 양성 및 음성 공변 메커니즘",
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
      index: "scie",
      title: "Examining impairment of adaptive compensation for stabilizing motor repetitions in stroke survivors",
      titleKo: "뇌졸중 생존자의 반복 운동 안정화를 위한 적응 보상 기능 저하 분석",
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
      index: "scie",
      title: "Design of virtual reality training program for prevention of falling in the elderly: A pilot study on complex versus balance exercises",
      titleKo: "노인 낙상 예방을 위한 가상현실(VR) 훈련 프로그램 설계: 복합 운동과 균형 운동의 예비 연구",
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
      index: "scie",
      title: "Novel Methods to Enhance Precision and Reliability in Muscle Synergy Identification during Walking",
      titleKo: "보행 중 근육시너지 식별의 정밀도와 신뢰도를 높이는 새로운 가계도(Pedigree) 분석 방법론",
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
      index: "scie",
      title: "Deficits in motor abilities for multi-finger force control in hemiparetic stroke survivors",
      titleKo: "편마비 뇌졸중 생존자의 다중 손가락 힘 조절 운동 능력 결함 분석",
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
      index: "scie",
      title: "Abdominal hollowing and bracing strategies increase joint stability in the trunk region during sudden support surface translation",
      titleKo: "갑작스러운 지지면 이동 시 복부 드로잉과 브레이싱 전략이 체간 관절 안정성에 미치는 효과",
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
      index: "scie",
      title: "Reliability of histographic analysis for paraspinal muscle degeneration in patients with unilateral back pain using magnetic resonance imaging",
      titleKo: "편측 요통 환자의 척추주위근 퇴행에 대한 MRI 히스토그램 분석의 신뢰도 검증",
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
      index: "scie",
      title: "Intensive unilateral core training improves trunk stability without preference for trunk left or right rotation",
      titleKo: "집중 편측 코어 훈련이 좌우 회전 편향 없이 체간 안정성을 향상시키는 효과",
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
      index: "scie",
      title: "Cutaneous sensory feedback plays a critical role in agonist-antagonist co-activation",
      titleKo: "주동근과 길항근의 동시 활성화에서 피부 감각 피드백의 핵심 역할",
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
      index: "scie",
      title: "Changes in Ankle Range of Motion and Muscle Strength in Habitual Wearers of High-Heeled Shoes",
      titleKo: "하이힐 습관적 착용자의 발목 관절가동범위와 근력 변화 분석",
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
      index: "scie",
      title: "A neuromuscular strategy to prevent spinal torsion: Backward perturbation alters asymmetry of transversus abdominis muscle thickness into symmetry",
      titleKo: "척추 비틀림 방지를 위한 신경근 전략: 후방 자세교란이 배가로근 두께 비대칭을 대칭으로 전환하는 기전",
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
      index: "scie",
      title: "Intensive unilateral neuromuscular training on non-dominant side of low back improves balanced muscle response and spinal stability",
      titleKo: "요부 비우세측 집중 편측 신경근 훈련이 균형 잡힌 근육 반응과 척추 안정성에 미치는 효과",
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
      index: "scie",
      title: "Tactile feedback plays a critical role in maximum finger force production",
      titleKo: "최대 손가락 힘 생성 과정에서 촉각 피드백이 수행하는 핵심 역할",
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
     국내외 특허 전체 (총 18건: 국내 등록 9건 + 국제 PCT/미국 및 국내 출원 9건)
     ======================================================================== */
  patents: [
    // --- 국내 등록 특허 (9건) ---
    {
      id: "patent-10-3041808",
      group: "registered",
      year: "2026",
      title: {
        ko: "장애인과 부처간 연계를 위한 통합 건강관리 플랫폼 서비스 제공시스템 및 방법",
        en: "Integrated Health Management Platform System and Method for Connecting People with Disabilities and Government Ministries"
      },
      inventors: { ko: "특허권자: 대한민국(국립재활원장), 청주대학교 산학협력단", en: "Assignees: Republic of Korea (NRC), Cheongju Univ. IACF" },
      detail: { ko: "등록 제 10-3041808 호", en: "KR Patent No. 10-3041808" },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2776439",
      group: "registered",
      year: "2025",
      title: {
        ko: "평발 교정기",
        en: "Flatfoot Correction Orthosis"
      },
      inventors: { ko: "특허권자: 청주대학교 산학협력단", en: "Assignee: Cheongju Univ. IACF" },
      detail: { ko: "등록 제 10-2776439 호", en: "KR Patent No. 10-2776439" },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2757993",
      group: "registered",
      year: "2025",
      title: {
        ko: "발전 보조 및 기계적 저항 조절 기능을 포함하는 운동기기",
        en: "Exercise Equipment with Electric Power Generation Assistance and Mechanical Resistance Control"
      },
      inventors: { ko: "특허권자: 청주대학교 산학협력단", en: "Assignee: Cheongju Univ. IACF" },
      detail: { ko: "등록 제 10-2757993 호 (페달링 스마트폰 충전 특허 자전거)", en: "KR Patent No. 10-2757993 (Pedal-Powered Smart Charging Bike)" },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2694054",
      group: "registered",
      year: "2024",
      title: {
        ko: "장애인 재활 및 건강관리를 위한 연계서비스 제공시스템 및 방법",
        en: "Linked Rehabilitation and Health Management Service System and Method for People with Disabilities"
      },
      inventors: { ko: "특허권자: 대한민국", en: "Assignee: Republic of Korea" },
      detail: { ko: "등록 제 10-2694054 호", en: "KR Patent No. 10-2694054" },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2681128",
      group: "registered",
      year: "2024",
      title: {
        ko: "전기신경전도억제를 이용한 관절운동 재활시스템 및 방법",
        en: "System and Method for Joint Movement Rehabilitation Using Transcutaneous Interferential-Current Nerve Inhibition"
      },
      inventors: { ko: "특허권자: 청주대학교 산학협력단", en: "Assignee: Cheongju Univ. IACF" },
      detail: { ko: "등록 제 10-2681128 호 (TINI 연계 개량형 CPM 재활시스템)", en: "KR Patent No. 10-2681128 (TINI-Integrated CPM System)" },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2238627",
      group: "registered",
      year: "2021",
      title: {
        ko: "말초신경전도 억제를 위한 경피성 전기 신경 자극 장치 및 그 제어방법",
        en: "Transcutaneous Electrical Nerve Stimulation Device and Control Method for Peripheral Nerve Conduction Inhibition"
      },
      inventors: { ko: "특허권자: 청주대학교 산학협력단", en: "Assignee: Cheongju Univ. IACF" },
      detail: { ko: "등록 제 10-2238627 호", en: "KR Patent No. 10-2238627" },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2122907",
      group: "registered",
      year: "2020",
      title: {
        ko: "상지 관절 안정화 운동을 위한 운동보조기",
        en: "Exercise Assist Device for Upper Extremity Joint Stabilization Training"
      },
      inventors: { ko: "특허권자: 청주대학교 산학협력단", en: "Assignee: Cheongju Univ. IACF" },
      detail: { ko: "등록 제 10-2122907 호", en: "KR Patent No. 10-2122907" },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2110938",
      group: "registered",
      year: "2020",
      title: {
        ko: "발 처짐 방지 기능을 갖는 보행 재활 보조 장치",
        en: "Gait Rehabilitation Assistive Device with Foot-Drop Prevention"
      },
      inventors: { ko: "특허권자: 청주대학교 산학협력단", en: "Assignee: Cheongju Univ. IACF" },
      detail: { ko: "등록 제 10-2110938 호", en: "KR Patent No. 10-2110938" },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    {
      id: "patent-10-2073093",
      group: "registered",
      year: "2020",
      title: {
        ko: "신체 균형 측정 시스템",
        en: "Body Balance Measurement System"
      },
      inventors: { ko: "특허권자: 청주대학교 산학협력단", en: "Assignee: Cheongju Univ. IACF" },
      detail: { ko: "등록 제 10-2073093 호", en: "KR Patent No. 10-2073093" },
      status: { ko: "특허 등록", en: "Registered" },
      accent: true
    },
    // --- 국제(PCT, 미국) 및 국내 출원 특허 (9건) ---
    {
      id: "patent-pct-2023-000285",
      group: "filed",
      year: "2023",
      title: {
        ko: "전기신경전도억제를 이용한 관절운동 재활시스템 및 방법 (PCT 국제출원)",
        en: "System and Method for Joint Movement Rehabilitation Using Transcutaneous Nerve Inhibition (PCT)"
      },
      inventors: { ko: "출원인: 청주대학교 산학협력단", en: "Applicant: Cheongju Univ. IACF" },
      detail: { ko: "국제출원 PCT/KR2023/000285", en: "PCT/KR2023/000285" },
      status: { ko: "PCT 국제출원", en: "PCT Filed" },
      accent: false
    },
    {
      id: "patent-10-2019-0073323",
      group: "filed",
      year: "2019",
      title: {
        ko: "근육시너지 라이브러리를 이용한 운동 코칭 시스템 및 근육시너지 특성 산출방법",
        en: "Motor Performance Coaching System Based on Muscle Synergy Library"
      },
      inventors: { ko: "출원인: 청주대학교 산학협력단", en: "Applicant: Cheongju Univ. IACF" },
      detail: { ko: "출원 제 10-2019-0073323 호", en: "KR Application No. 10-2019-0073323" },
      status: { ko: "특허 출원", en: "Filed" },
      accent: false
    },
    {
      id: "patent-10-2017-0178687",
      group: "filed",
      year: "2017",
      title: {
        ko: "전극 어레이를 구비하는 운동 보조 장치 및 그 제어 방법",
        en: "Exercise Assist Device with Electrode Array and Control Method"
      },
      inventors: { ko: "출원인: 한국과학기술원(KAIST)", en: "Applicant: KAIST" },
      detail: { ko: "출원 제 10-2017-0178687 호", en: "KR Application No. 10-2017-0178687" },
      status: { ko: "특허 출원", en: "Filed" },
      accent: false
    },
    {
      id: "patent-10-2017-0078606",
      group: "filed",
      year: "2017",
      title: {
        ko: "하이브리드형 운동 보조 장치",
        en: "Hybrid Exercise Assistive Device"
      },
      inventors: { ko: "출원인: 한국과학기술원(KAIST)", en: "Applicant: KAIST" },
      detail: { ko: "출원 제 10-2017-0078606 호", en: "KR Application No. 10-2017-0078606" },
      status: { ko: "특허 출원", en: "Filed" },
      accent: false
    },
    {
      id: "patent-10-2017-0051050",
      group: "filed",
      year: "2017",
      title: {
        ko: "운동 보조 장치 및 그 제어 방법 (분할출원)",
        en: "Exercise Assistive Device and Control Method (Divisional)"
      },
      inventors: { ko: "출원인: 한국과학기술원(KAIST)", en: "Applicant: KAIST" },
      detail: { ko: "출원 제 10-2017-0051050 호", en: "KR Application No. 10-2017-0051050" },
      status: { ko: "특허 출원", en: "Filed" },
      accent: false
    },
    {
      id: "patent-10-2017-0050876",
      group: "filed",
      year: "2017",
      title: {
        ko: "운동 보조 장치 및 그 제어 방법",
        en: "Exercise Assistive Device and Control Method"
      },
      inventors: { ko: "출원인: 한국과학기술원(KAIST)", en: "Applicant: KAIST" },
      detail: { ko: "출원 제 10-2017-0050876 호", en: "KR Application No. 10-2017-0050876" },
      status: { ko: "특허 출원", en: "Filed" },
      accent: false
    },
    {
      id: "patent-10-2017-0001390",
      group: "filed",
      year: "2017",
      title: {
        ko: "전기적 신경 차단을 이용한 불수의적 운동 억제와 수의적 운동 보조 장치를 결합한 재활 치료 장치 및 그 제어 방법",
        en: "Rehabilitation Device Combining Electrical Nerve Block and Voluntary Motion Assistance"
      },
      inventors: { ko: "출원인: 한국과학기술원(KAIST)", en: "Applicant: KAIST" },
      detail: { ko: "출원 제 10-2017-0001390 호", en: "KR Application No. 10-2017-0001390" },
      status: { ko: "특허 출원", en: "Filed" },
      accent: false
    },
    {
      id: "patent-10-2016-0096159",
      group: "filed",
      year: "2016",
      title: {
        ko: "피부 자극 장치",
        en: "A Skin Stimulating Device"
      },
      inventors: { ko: "발명자: 김유신", en: "Inventor: Yushin Kim" },
      detail: { ko: "출원 제 10-2016-0096159 호", en: "KR Application No. 10-2016-0096159" },
      status: { ko: "특허 출원", en: "Filed" },
      accent: false
    },
    {
      id: "patent-us-62-354254",
      group: "filed",
      year: "2016",
      title: {
        ko: "A Skin Stimulating Device (피부 자극 장치, 미국 가출원)",
        en: "A Skin Stimulating Device (US Provisional)"
      },
      inventors: { ko: "발명자: 김유신", en: "Inventor: Yushin Kim" },
      detail: { ko: "미국 출원 US 62/354,254", en: "US Provisional App. 62/354,254" },
      status: { ko: "미국 출원", en: "US Filed" },
      accent: false
    }
  ],

  awards: [
    {
      year: "2026",
      title: {
        ko: "박사우수장학금 (이공계, AI우수장학부)",
        en: "Ph.D. Excellence Scholarship (STEM, AI Excellence Track)"
      },
      recipients: { ko: "박다훈", en: "DaHoon Park" },
      venue: { ko: "한국장학재단 (KOSAF)", en: "Korea Student Aid Foundation (KOSAF)" },
      badge: { ko: "장학금 선정", en: "Scholarship" },
      accent: true
    },
    {
      year: "2024",
      title: {
        ko: "대상 (우수포스터) — Muscle co-activation patterns of pathological gait in patients with brain injury using muscle synergy analysis",
        en: "Grand Prize (Best Poster) — Muscle co-activation patterns of pathological gait in patients with brain injury using muscle synergy analysis"
      },
      recipients: { ko: "육지연, 박다훈, 김유신", en: "Jiyeon Yuk, DaHoon Park, Yushin Kim" },
      venue: { ko: "대한스포츠물리치료학회 학술대회", en: "KSSPT Annual Conference" },
      badge: { ko: "대상", en: "Grand Prize" },
      accent: true
    },
    {
      year: "2024",
      title: {
        ko: "최우수상 — The Effects of Kilohertz Interferential Current for Nerve Inhibition on Gait Kinematics in Individuals with Brain Injury",
        en: "Top Excellence Award — The Effects of Kilohertz Interferential Current for Nerve Inhibition on Gait Kinematics in Individuals with Brain Injury"
      },
      recipients: { ko: "김종철, 박다훈, 김유신", en: "Jongcheol Kim, DaHoon Park, Yushin Kim" },
      venue: { ko: "대한스포츠물리치료학회 학술대회", en: "KSSPT Annual Conference" },
      badge: { ko: "최우수상", en: "Top Excellence" },
      accent: true
    },
    {
      year: "2024",
      title: {
        ko: "우수상 (우수포스터) — The Status of Electromyography Related National R&D Projects",
        en: "Excellence Award (Best Poster) — The Status of Electromyography Related National R&D Projects"
      },
      recipients: { ko: "박다훈, 김유신", en: "DaHoon Park, Yushin Kim" },
      venue: { ko: "대한스포츠물리치료학회 학술대회", en: "KSSPT Annual Conference" },
      badge: { ko: "우수상", en: "Excellence" },
      accent: true
    },
    {
      year: "2021",
      title: {
        ko: "우수 논문상 — 태권도 숙련도 차이에 따른 돌려차기 운동 가변성 비교 분석",
        en: "Best Paper Award — Comparative Analysis of Movement Variability in Taekwondo Roundhouse Kick by Skill Level"
      },
      recipients: { ko: "전유호, 지용석, 김유신", en: "Yuho Jeon, Yong-Seok Ji, Yushin Kim" },
      venue: { ko: "대한무도학회", en: "Korean Alliance of Martial Arts" },
      badge: { ko: "우수논문상", en: "Best Paper" },
      accent: true
    }
  ],

  books: [],

  /* ========================================================================
     대학원생 연구장려금 하이라이트 (과제번호 제거, 간결 표기)
     ======================================================================== */
  projectHighlight: {
    title: {
      ko: "한국연구재단(NRF) 석박사과정생 연구장려금 연속 선정 (4건)",
      en: "Consecutive NRF Graduate Student Research Grants (4 Awarded)"
    },
    detail: {
      ko: "박다훈(박사과정), 조민석(석사과정), 육지연(석사 졸업), 김종철(석사 졸업)",
      en: "DaHoon Park (Ph.D. Candidate), Minseok Cho (M.S. Student), Jiyeon Yuk (M.S. Graduate), Jongcheol Kim (M.S. Graduate)"
    }
  },

  /* ========================================================================
     수행 프로젝트 (구체적 날짜 및 과제번호 제거 — 구분 + 진행 상태 중심, 홍영기 교수 연구 추가)
     ======================================================================== */
  grants: [
    // --- 진행 중 (6건) ---
    {
      id: "grant-2025-nrf-core",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: { ko: "과학기술정보통신부, 한국연구재단(NRF)", en: "MSIT, National Research Foundation of Korea (NRF)" },
      title: {
        ko: "균형상실 반응 기반 낙상저항력 예측모델 개발",
        en: "Development of a Fall-Resistance Prediction Model Based on Balance-Loss Responses"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "갑작스러운 균형 상실 시 낙상을 막아내는 능력을 예측하는 모델 구축",
        en: "Building a multimodal prediction model for fall resistance during balance loss"
      }
    },
    {
      id: "grant-2024-kdca-knhanes",
      cat: "public",
      catLabel: { ko: "정부, 공공", en: "Public" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: { ko: "질병관리청", en: "Korea Disease Control and Prevention Agency (KDCA)" },
      title: {
        ko: "국민건강영양조사 신체활동량 측정조사 운영 및 질 관리",
        en: "Operation and Quality Management of Physical Activity Monitoring for KNHANES"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "전국 단위 신체활동량 측정조사 운영 및 데이터 질 관리 3년 연속 주관",
        en: "Leading nationwide accelerometer physical activity monitoring for three consecutive years"
      }
    },
    {
      id: "grant-hong-ai-rom",
      cat: "public",
      catLabel: { ko: "정부, 공공", en: "Public" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: { ko: "청주대학교 공동연구 (홍영기 교수 연구실 협력)", en: "Cheongju University Collaborative Study (with Prof. Young-Ki Hong)" },
      title: {
        ko: "AI 알고리즘을 활용한 어플리케이션 기반 관절가동범위(ROM) 평가 및 생체역학 분석 연구",
        en: "Application-Based ROM Evaluation and Biomechanical Analysis Utilizing AI Algorithms"
      },
      pi: { ko: "연구책임자 홍영기 교수, 공동연구 운동과학연구실", en: "PI: Prof. Young-Ki Hong, Co-Research: MSLab" },
      outcome: {
        ko: "스마트폰 AI 앱을 이용한 척추 관절가동범위 자동 측정 및 3차원 동작분석 타당성 검증",
        en: "Validating an AI smartphone app for spinal ROM assessment against 3D motion capture"
      }
    },
    {
      id: "grant-2026-boardingpass",
      cat: "industry",
      catLabel: { ko: "민간, 산학", en: "Industry" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: { ko: "주식회사 보딩패스 (HEIMTA)", en: "BoardingPass Inc. (HEIMTA)" },
      title: {
        ko: "근골격계 회복을 위한 웨어러블 복합자극 디바이스의 사용성 및 효용성 평가 연구",
        en: "Usability and Efficacy Evaluation of a Wearable Multi-Modal Recovery Device"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "웨어러블 복합자극기의 현장 사용성 및 근골격계 회복 효과 검증",
        en: "Evaluating usability and musculoskeletal recovery efficacy"
      }
    },
    {
      id: "grant-2026-nrf-ms-cho",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: { ko: "교육부, 한국연구재단(NRF) 석사과정생 연구장려금", en: "Ministry of Education, NRF Master's Student Research Grant" },
      title: {
        ko: "근육시너지 분석과 CNN을 활용한 노인의 낙상 위험도 예측",
        en: "Fall-Risk Prediction in Older Adults Using Muscle Synergy Analysis and CNN"
      },
      pi: { ko: "연구책임자 조민석 (지도교수 김유신)", en: "Student PI: Minseok Cho (Advisor: Yushin Kim)" }
    },
    {
      id: "grant-2025-nrf-phd-park",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "ongoing",
      statusLabel: { ko: "진행 중", en: "Ongoing" },
      agency: { ko: "교육부, 한국연구재단(NRF) 박사과정생 연구장려금", en: "Ministry of Education, NRF Ph.D. Student Research Grant" },
      title: {
        ko: "근육협응패턴 기반 평가체계 및 운동학습 중재의 효과 검증: 비예측적 균형상실 시 운동조절 전략 분석",
        en: "Muscle Coordination Assessment and Motor Learning Intervention during Unpredictable Balance Loss"
      },
      pi: { ko: "연구책임자 박다훈 (지도교수 김유신)", en: "Student PI: DaHoon Park (Advisor: Yushin Kim)" },
      links: [
        { type: "awards", label: { ko: "수상 기록 보기", en: "View Award Record" } }
      ]
    },
    // --- 완료 (16건) ---
    {
      id: "grant-2025-barup",
      cat: "industry",
      catLabel: { ko: "민간, 산학", en: "Industry" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "주식회사 바럽, ㈜에스알(SR)", en: "Barup Inc. & SR Corporation" },
      title: {
        ko: "청소카트 사용에 따른 근골격계 부담의 생체역학적 분석",
        en: "Biomechanical Analysis of Musculoskeletal Load during Cleaning Cart Operation"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "인체공학적 손잡이 개선을 통한 작업자 척추 및 하지 근육 부담 감소 입증",
        en: "Validated significant back and lower-limb muscle load reduction via ergonomic redesign"
      },
      links: [
        { type: "pub", pubId: "2025-cho-aospt-mhe", label: { ko: "관련 논문", en: "Paper" } }
      ]
    },
    {
      id: "grant-2023-nrf-mckenzie",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "과학기술정보통신부, 한국연구재단(NRF)", en: "MSIT, National Research Foundation of Korea (NRF)" },
      title: {
        ko: "스마트 헬스케어 기술을 활용한 맥켄지 운동 및 평가 시스템 개발",
        en: "Development of a McKenzie Exercise and Assessment System Using Smart Healthcare Technology"
      },
      pi: { ko: "공동연구 참여 김유신", en: "Co-Investigator: Yushin Kim" },
      outcome: {
        ko: "스마트폰 센서 기반 척추 ROM 자동 측정 앱 및 AI 맥켄지 평가 시스템 개발",
        en: "Developed smartphone-based spinal ROM assessment app and AI McKenzie framework"
      },
      links: [
        { type: "pub", pubId: "2024-park-aospt-ai", label: { ko: "관련 논문", en: "Paper" } }
      ]
    },
    {
      id: "grant-2024-nrf-ms-yuk",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "교육부, 한국연구재단(NRF) 석사과정생 연구장려금", en: "Ministry of Education, NRF Master's Student Research Grant" },
      title: {
        ko: "근육 시너지 분석을 활용한 뇌병변 환자의 병적 보행 근육협응패턴 규명",
        en: "Identifying Pathological Gait Muscle Coordination Patterns in Brain Injury via Muscle Synergy Analysis"
      },
      pi: { ko: "연구책임자 육지연 (지도교수 김유신)", en: "Student PI: Jiyeon Yuk (Advisor: Yushin Kim)" },
      outcome: { ko: "대한스포츠물리치료학회 학술대회 대상 수상", en: "KSSPT Annual Conference Grand Prize" },
      links: [
        { type: "awards", label: { ko: "수상 기록 보기", en: "View Award" } }
      ]
    },
    {
      id: "grant-2024-nrf-ms-kim",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "교육부, 한국연구재단(NRF) 석사과정생 연구장려금", en: "Ministry of Education, NRF Master's Student Research Grant" },
      title: {
        ko: "뇌병변 장애인의 경직 억제를 위한 킬로헤르츠 간섭전류 기반 관절운동시스템 개발 및 효용성 연구",
        en: "Kilohertz Interferential Current Joint Motor System for Spasticity Suppression in Brain Injury"
      },
      pi: { ko: "연구책임자 김종철 (지도교수 김유신)", en: "Student PI: Jongcheol Kim (Advisor: Yushin Kim)" },
      outcome: { ko: "대한스포츠물리치료학회 학술대회 최우수상 수상", en: "KSSPT Annual Conference Top Excellence Award" },
      links: [
        { type: "awards", label: { ko: "수상 기록 보기", en: "View Award" } }
      ]
    },
    {
      id: "grant-ncs-moe",
      cat: "public",
      catLabel: { ko: "정부, 공공", en: "Public" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "교육부", en: "Ministry of Education" },
      title: {
        ko: "NCS학습모듈 개발 (기초회복 프로그램 관리, 전문회복 프로그램 관리)",
        en: "National Competency Standards (NCS) Learning Module Development for Recovery Program Management"
      },
      pi: { ko: "연구참여 김유신", en: "Investigator: Yushin Kim" }
    },
    {
      id: "grant-chungbuk-dtx",
      cat: "public",
      catLabel: { ko: "정부, 공공", en: "Public" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "충북과학기술포럼", en: "Chungbuk Science & Technology Forum" },
      title: {
        ko: "디지털 치료제 기반 스마트 의료기기 사업화지원센터 구축사업 기획",
        en: "Planning of a Digital Therapeutics-Based Smart Medical Device Commercialization Support Center"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" }
    },
    {
      id: "grant-2024-asean",
      cat: "public",
      catLabel: { ko: "정부, 공공", en: "Public" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "상명대학교 천안산학협력단 (ASEAN FIELD)", en: "Sangmyung University IACF (ASEAN FIELD)" },
      title: {
        ko: "한아세안 스포츠의학교육 프로그램 KPI 분석연구",
        en: "KPI Evaluation Study of the Korea-ASEAN Sports Medicine Education Program"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" }
    },
    {
      id: "grant-2021-goesan",
      cat: "public",
      catLabel: { ko: "정부, 공공", en: "Public" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "괴산군 중흥보건진료소", en: "Jungheung Primary Health Care Post, Goesan County" },
      title: {
        ko: "농촌 고령자 대상 스마트 홈트레이닝 시범 운영 및 효과 검증",
        en: "Pilot Implementation and Validation of Smart Home-Training for Rural Older Adults"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      links: [
        { type: "pub", pubId: "2023-jeong-aospt", label: { ko: "관련 논문", en: "Paper" } }
      ]
    },
    {
      id: "grant-2021-nrc",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "보건복지부, 국립재활원", en: "Ministry of Health and Welfare, National Rehabilitation Center" },
      title: {
        ko: "지역사회복귀 장애인의 신체활동 증진을 위한 기존 부처 서비스 연계 시범 프로그램 개발 및 유효성 검증",
        en: "Inter-Ministerial Community Physical Activity Program for People with Disabilities"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "장애인 재활, 건강관리 부처 연계 플랫폼 개발 및 국내 특허 2건 등록",
        en: "Developed an inter-ministerial rehab platform and registered 2 Korean patents"
      },
      links: [
        { type: "patents", label: { ko: "관련 특허", en: "Patent" } }
      ]
    },
    {
      id: "grant-2021-nrf-tini",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "과학기술정보통신부, 한국연구재단(NRF)", en: "MSIT, National Research Foundation of Korea (NRF)" },
      title: {
        ko: "전기신경전도억제 기술을 이용한 관절운동재활시스템 개발",
        en: "Development of a Joint Motor Rehabilitation System Using Electrical Nerve Conduction Inhibition"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      outcome: {
        ko: "Scientific Reports, Gait & Posture 게재 및 국내 특허 등록, PCT 국제출원 완료",
        en: "Published in Scientific Reports & Gait & Posture; registered KR patent & PCT filing"
      },
      links: [
        { type: "pub", pubId: "2023-park-scirep", label: { ko: "관련 논문", en: "Paper" } },
        { type: "pub", pubId: "2023-kim-gaitpost", label: { ko: "관련 논문", en: "Paper" } }
      ]
    },
    {
      id: "grant-2021-keit",
      cat: "industry",
      catLabel: { ko: "민간, 산학", en: "Industry" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "산업통상자원부, 케어룸의료산업㈜", en: "MOTIE & CareRoom Medical Industry Co." },
      title: {
        ko: "요양 고령자의 운동관리 편의성을 높이기 위한 모션베드와 운동기기 도킹 디자인 및 ICT 재활운동관리 시스템 개발",
        en: "Motion-Bed Docking Exercise Design and ICT Rehabilitation System for Care-Facility Older Adults"
      },
      pi: { ko: "공동연구개발기관 책임자 김유신", en: "Co-R&D Lead: Yushin Kim" }
    },
    {
      id: "grant-2020-nrf-spine",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "과학기술정보통신부, 한국연구재단(NRF)", en: "MSIT, National Research Foundation of Korea (NRF)" },
      title: {
        ko: "스마트폰 카메라를 이용한 인공지능 기반 척추 관절 가동성 평가 시스템 개발 및 검증",
        en: "AI-Based Spinal Joint Mobility Assessment System Using a Smartphone Camera"
      },
      pi: { ko: "공동연구 참여 김유신", en: "Co-Investigator: Yushin Kim" },
      links: [
        { type: "pub", pubId: "2024-park-aospt-ai", label: { ko: "관련 논문", en: "Paper" } }
      ]
    },
    {
      id: "grant-2018-goodball",
      cat: "industry",
      catLabel: { ko: "민간, 산학", en: "Industry" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "굿볼아카데미", en: "GoodBall Academy" },
      title: {
        ko: "굿볼을 활용한 근육 및 근막 이완 치료 효과 연구",
        en: "Therapeutic Effects of a Soft Massage Tool (GoodBall) on Muscle and Myofascial Release"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      links: [
        { type: "pub", pubId: "2019-kim-ctim", label: { ko: "관련 논문", en: "Paper" } }
      ]
    },
    {
      id: "grant-2018-nrf",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "과학기술정보통신부, 한국연구재단(NRF)", en: "MSIT, National Research Foundation of Korea (NRF)" },
      title: {
        ko: "뇌손상 환자의 발목 경직 억제 및 보행 능력 개선을 위한 비수술적 전기 자극 기술 개발 및 응용",
        en: "Non-Surgical Electrical Stimulation for Suppressing Ankle Spasticity and Improving Gait in Brain Injury"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" },
      links: [
        { type: "pub", pubId: "2019-kim-jne", label: { ko: "관련 논문", en: "Paper" } },
        { type: "patents", label: { ko: "관련 특허", en: "Patent" } }
      ]
    },
    {
      id: "grant-2017-nrf",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "교육부, 한국연구재단(NRF)", en: "Ministry of Education, NRF" },
      title: {
        ko: "뇌 손상 환자에게 발생하는 비자발적 신경 전도 억제를 위한 비침습형 전기 치료 기술 개발",
        en: "Non-Invasive Electrical Therapy for Suppressing Involuntary Nerve Conduction in Brain Injury"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" }
    },
    {
      id: "grant-mohw-synergy",
      cat: "national",
      catLabel: { ko: "국가 R&D", en: "National R&D" },
      status: "completed",
      statusLabel: { ko: "완료", en: "Completed" },
      agency: { ko: "보건복지부, 한국보건산업진흥원", en: "Ministry of Health and Welfare, KHIDI" },
      title: {
        ko: "뇌 손상 환자의 전신 협응 메커니즘 규명을 위한 공동운동 조직화 분석 및 재활 치료 프로토콜 개발",
        en: "Whole-Body Coordination Organization Analysis and Rehabilitation Protocol Development in Brain Injury"
      },
      pi: { ko: "연구책임자 김유신", en: "PI: Yushin Kim" }
    }
  ],

  /* ========================================================================
     공식 채널, 참여 안내 및 자주 묻는 질문 (틀린 08동 이전 안내 제거, 간결화)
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
        ko: "청주대학교 스포츠재활학과 전공 실습, 근전도 및 생체역학 실험 소개, KASRaT 교육인증 학과 안내와 움직임 해설 영상을 공유합니다.",
        en: "Shares sports rehabilitation lab practice, EMG and biomechanics demonstrations, and movement explainers."
      },
      videos: [
        {
          date: "2026.10",
          tag: { ko: "실험 검증", en: "Lab Validation" },
          title: { ko: "헤임타 신제품 효과 검증 실험", en: "Product Biomechanical Validation Experiment" },
          url: "https://www.youtube.com/watch?v=_HCaWx69tFA"
        },
        {
          date: "2026.09",
          tag: { ko: "학과 안내", en: "Dept. Guide" },
          title: { ko: "다시 뛰는 순간을 설계하는 사람, 스포츠재활사", en: "Designing the Return to Movement: Sport Rehabilitator" },
          url: "https://www.youtube.com/watch?v=hoW62bYpG30"
        },
        {
          date: "2026.11",
          tag: { ko: "전공 실습", en: "Lab Practice" },
          title: { ko: "[스포츠테이핑] 무지외반증 테이핑 방법", en: "Sports Taping Practice: Hallux Valgus" },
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
        en: "Join during semesters or breaks to learn 3D motion capture, wireless EMG, and conference presentations."
      }
    },
    {
      badge: { ko: "대학원", en: "Graduate" },
      title: { ko: "석사, 박사과정 진학", en: "M.S. & Ph.D. Programs" },
      desc: {
        ko: "보건의료대학원 스포츠의학과(석사) 및 일반대학원 보건의료학과 물리치료전공(박사)에서 심화 연구를 수행합니다.",
        en: "Pursue M.S. (Sports Medicine) or Ph.D. (Physical Therapy, Health Sciences) research in movement science."
      }
    },
    {
      badge: { ko: "산학, 임상", en: "Collaboration" },
      title: { ko: "임상 및 산업체 공동연구", en: "Clinical & Industry R&D" },
      desc: {
        ko: "의료기관 임상 평가, 작업 생체역학, 웨어러블 및 재활기기 유효성 검증 등 근거 기반 공동연구를 수행합니다.",
        en: "Evidence-based collaborative studies in clinical gait/EMG evaluation, ergonomics, and device validation."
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
          ko: "석사과정은 보건의료대학원 스포츠의학과, 박사과정은 일반대학원 보건의료학과 물리치료전공으로 진학하며 석사 졸업 후 박사 연계 진학도 가능합니다. 전일제 연구 참여와 직장 병행 진학 모두 사전 상담을 통해 안내합니다.",
          en: "M.S. in Sports Medicine and Ph.D. in Physical Therapy (General Graduate School), supporting both full-time and working-professional inquiries."
        }
      },
      {
        num: "02",
        title: { ko: "과제 참여 인건비 및 국가 장려금 지도", en: "Stipends & National Fellowships" },
        desc: {
          ko: "국가 R&D, 정부 용역, 민간 산학 과제를 수행하며 전일제 참여 대학원생은 규정에 따라 연구 인건비를 지원받을 수 있습니다. 한국연구재단 석박사과정생 연구장려금과 국가 우수장학금 도전도 체계적으로 지도합니다.",
          en: "Full-time graduate researchers participating in active projects may receive stipends under university guidelines, with structured mentoring for NRF fellowships."
        }
      },
      {
        num: "03",
        title: { ko: "실전 계측 역량 및 졸업 후 진로", en: "Hands-On Skills & Career Paths" },
        desc: {
          ko: "3차원 모션캡처, 무선 근전도, 지면반력기, Visual3D, Python, MATLAB을 직접 다루며 주저자 논문과 학술대회 발표 경험을 쌓습니다. 졸업생들은 대학병원, 체육회, 보건소, 국내외 대학원, 헬스케어 현장으로 진출하고 있습니다.",
          en: "Hands-on training with 3D motion capture, EMG, force plates, Visual3D, and Python prepares graduates for medical centers, sports councils, public health, Ph.D. programs, and healthcare R&D."
        }
      },
      {
        num: "04",
        title: { ko: "사전 연구실 견학 및 면담", en: "Pre-Application Visit & Meeting" },
        desc: {
          ko: "진학을 고민하는 학생은 지원 전 연구실을 방문해 계측 장비를 살펴보고 지도교수 및 재학생과 사전 면담을 나눌 수 있습니다. 관심 분야와 희망 일정을 적어 이메일(kimy@cju.ac.kr)로 편하게 문의해 주세요.",
          en: "Prospective applicants are welcome to visit the lab and meet the PI and students before applying. Email kimy@cju.ac.kr to arrange a visit."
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
        ko: "네. 생체역학, 근전도, 재활 연구에 관심이 있는 학부생이라면 학기 중 또는 방학에 학부연구원으로 참여할 수 있습니다. 학부 연구 경험을 바탕으로 국내 대학원 진학 및 해외 유학으로 이어진 사례도 있으며, 간단한 소개와 관심 분야를 적어 이메일(kimy@cju.ac.kr)로 문의해 주세요.",
        en: "Yes. Undergraduates interested in biomechanics or rehabilitation may join during semesters or breaks. Email kimy@cju.ac.kr with your interests."
      }
    },
    {
      q: {
        ko: "대학원 진학 시 특정 전공이나 프로그래밍 경험이 필수인가요?",
        en: "Is a specific degree or programming background required for graduate admission?"
      },
      a: {
        ko: "물리치료학, 스포츠재활학, 체육학, 의공학 등 다양한 전공의 지원자를 환영합니다. MATLAB, Python, Visual3D 같은 분석 도구는 입학 후 연구실 세미나와 프로젝트 과정에서 차근차근 익힐 수 있습니다.",
        en: "Applicants from physical therapy, sports rehab, kinesiology, and biomedical engineering are welcome. Analytical tools are learned step by step after joining."
      }
    },
    {
      q: {
        ko: "임상 기관이나 산업체의 장비 활용 및 공동연구 협력도 가능한가요?",
        en: "Does MSLab collaborate with hospitals or industry partners?"
      },
      a: {
        ko: "가능합니다. 작업 생체역학 검증, 웨어러블 및 재활기기 효용성 평가, 임상 보행 및 근전도 분석 등 다양한 산학, 임상 공동연구를 수행해 왔습니다. 구체적인 연구 목적을 이메일(kimy@cju.ac.kr)로 공유해 주시면 협의 가능합니다.",
        en: "Yes. We collaborate on ergonomic validation, rehabilitation device evaluation, and clinical gait/EMG analysis. Please reach out via kimy@cju.ac.kr."
      }
    }
  ],

  /* ========================================================================
     UI 공통 다국어 사전 (i18n — v7.0)
     ======================================================================== */
  i18n: {
    ko: {
      newsShowAll: "전체 소식",
      newsCollapse: "접기",
      trackDetailBtn: "대표 논문 및 상세 보기",
      drawerSectionGallery: "연구 현장 및 시각화",
      drawerSectionFeaturedPapers: "대표 논문",
      drawerSectionEquip: "주요 활용 장비 및 개발 기술",
      drawerSectionProjects: "연관 프로젝트",
      drawerCtaAll: "이 분야 논문 전체 보기",
      drawerClose: "닫기",
      drawerFigZoom: "크게 보기 ↗",
      projCatLabels: {
        all: "전체",
        national: "국가 R&D",
        public: "정부, 공공",
        industry: "민간, 산학"
      },
      projOngoingOnly: "진행 중만 보기",
      projRailSummary: function (ongoing, completed) {
        return "진행 중 " + ongoing + "건, 완료 " + completed + "건";
      },
      projEmpty: "선택한 조건에 해당하는 프로젝트가 없습니다.",
      projOutcomeLabel: "주요 내용",
      piContact: "연락처 및 공간 안내",
      piOffice: "교수연구실",
      piDeptOffice: "학과 사무실",
      piEmail: "이메일",
      piEducation: "학력",
      piCareer: "주요 경력",
      piActivities: "대외 학술활동",
      piPrintBtn: "약력 인쇄, PDF",
      alumniNote: "이외에도 다수의 학부 연구참여생과 졸업생이 임상, 체육, 연구 현장에서 활동하고 있습니다.",
      memberRecordsBtn: "실적 보기",
      lightboxPrev: "이전 항목",
      lightboxNext: "다음 항목",
      lightboxTracks: "연계 연구 분야",
      lightboxSeePubs: "관련 분야 논문 보기",
      ytFeaturedHeading: "대표 공개 영상",
      indexLabels: {
        all: "전체",
        scie: "국제 SCIE",
        scopus: "국제 SCOPUS",
        kci: "국내 KCI",
        invited: "초청"
      },
      badgeShort: {
        scie: "국제 SCIE",
        scopus: "국제 SCOPUS",
        kci: "국내 KCI",
        invited: "초청"
      },
      yearAll: "전체 연도",
      memberAll: "전체 저자",
      authorChipsLabel: "저자",
      activeTrackPrefix: "연구 분야",
      activeMemberPrefix: "구성원",
      activeAlumniPrefix: "동문",
      activeYearPrefix: "연도",
      matchedStatus: function (shown, matched, total) {
        if (matched === total && shown < matched) {
          return "총 " + total + "편 중 최신 " + shown + "편 표시";
        }
        return "총 " + total + "편 중 " + matched + "편 일치";
      },
      priorMatchedStatus: function (matched, total) {
        return "대표 국제 저널 " + total + "편 중 " + matched + "편 표시 (전체 32편)";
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
      patentsRegHeading: function (n) { return "국내 등록 특허 (" + n + "건)"; },
      patentsFiledHeading: function (n) { return "국제(PCT, 미국) 및 국내 출원 특허 (" + n + "건)"; },
      awardsHeading: function (n) { return "학술 수상 및 장학 (" + n + "건)"; },
      pubSecSub: function (mslab, prior, patents, regCount, awards) {
        return "학술 논문 " + mslab + "편(누적 " + (mslab + prior) + "편), 국내외 특허 " + patents + "건(등록 " + regCount + "건), 학술 수상 및 장학 " + awards + "건입니다.";
      },
      tabPriorCount: "대표 12 / 총 32"
    },
    en: {
      newsShowAll: "All News",
      newsCollapse: "Collapse",
      trackDetailBtn: "Featured Papers & Details",
      drawerSectionGallery: "Lab Visuals & Systems",
      drawerSectionFeaturedPapers: "Representative Publications",
      drawerSectionEquip: "Equipment & In-House Technologies",
      drawerSectionProjects: "Related Projects",
      drawerCtaAll: "View All Papers in This Track",
      drawerClose: "Close",
      drawerFigZoom: "Enlarge ↗",
      projCatLabels: {
        all: "All",
        national: "National R&D",
        public: "Public",
        industry: "Industry"
      },
      projOngoingOnly: "Ongoing Only",
      projRailSummary: function (ongoing, completed) {
        return ongoing + " Ongoing, " + completed + " Completed";
      },
      projEmpty: "No projects match the selected filters.",
      projOutcomeLabel: "Overview",
      piContact: "Contact & Office",
      piOffice: "Office",
      piDeptOffice: "Dept. Office",
      piEmail: "Email",
      piEducation: "Education",
      piCareer: "Career",
      piActivities: "Professional Activities",
      piPrintBtn: "Print CV, PDF",
      alumniNote: "In addition to graduate alumni, many undergraduate researchers have advanced into clinical, sports, and graduate research fields.",
      memberRecordsBtn: "View Records",
      lightboxPrev: "Previous item",
      lightboxNext: "Next item",
      lightboxTracks: "Linked Research Tracks",
      lightboxSeePubs: "See Related Publications",
      ytFeaturedHeading: "Featured Public Videos",
      indexLabels: {
        all: "All",
        scie: "SCIE",
        scopus: "SCOPUS",
        kci: "KCI",
        invited: "Invited"
      },
      badgeShort: {
        scie: "SCIE",
        scopus: "SCOPUS",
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
        return "Showing " + matched + " of " + total + " selected international papers (32 total)";
      },
      moreExpand: function (remaining) {
        return "Show remaining " + remaining + " papers";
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
      patentsRegHeading: function (n) { return "Registered Korean Patents (" + n + ")"; },
      patentsFiledHeading: function (n) { return "International (PCT, US) & Domestic Patent Applications (" + n + ")"; },
      awardsHeading: function (n) { return "Academic Awards & Scholarships (" + n + ")"; },
      pubSecSub: function (mslab, prior, patents, regCount, awards) {
        return mslab + " lab articles (" + (mslab + prior) + " total), " + patents + " patents (" + regCount + " registered), and " + awards + " awards.";
      },
      tabPriorCount: "12 of 32"
    }
  }
};
