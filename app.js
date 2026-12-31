/* ==========================================================================
   청주대학교 스포츠재활학과 운동과학연구실 (MSLab) 인터랙션 엔진 (v6.0)
   - 무빌드 정적 호스팅 및 file:// 완벽 호환
   - 독립 최상위 #projects (18건, 4분류 필터 + 진행 중 토글 + 과제-논문/수상/특허 직결)
   - 84편 논문 3탭 다중 필터, 4대 연구 실증 드로어, 15종 순백 라이트박스(즉시 로드)
   ========================================================================== */

(function () {
  "use strict";

  var D = window.MSLAB_DATA;
  if (!D) return;

  /* ========================================================================
     1. 상태 및 미디어 레지스트리 (15종 갤러리 + 브랜드/인물 4종 = 총 19 에셋)
     ======================================================================== */
  var state = {
    lang: "ko",
    newsExpanded: false,
    projCat: "all",
    projOngoingOnly: false,
    highlightedProjectId: null,
    pubTab: "mslab",
    indexFilter: "all",
    yearFilter: "all",
    memberFilter: "all",
    trackFilter: "all",
    searchQuery: "",
    priorQuery: "",
    pubExpanded: false,
    openCiteIds: {},
    currentMediaId: null,
    currentDrawerTrackId: null,
    heroIdx: 0,
    heroPaused: false
  };

  var REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var toastTimer = null;
  var heroTimer = null;
  var heroResizeTimer = null;
  var lastDrawerTrigger = null;
  var lastLightboxTrigger = null;
  var suppressFocusRestore = false;

  var MSLAB_PUBS = D.publications.filter(function (p) { return p.era === "mslab"; });
  var PRIOR_PUBS = D.publications.filter(function (p) { return p.era === "prior"; });
  var ALL_PEOPLE = D.members.concat(D.alumni || []);

  var AUTHOR_CHIP_IDS = ["kim-yushin", "park-dahoon", "yoon-uiyeol", "cho-minseok", "yuk-jiyeon", "jeon-yuho"];
  var PROJ_CAT_ORDER = ["all", "national", "public", "industry"];

  var HERO_MEDIA = [
    {
      id: "hero-lab",
      kind: "hero",
      src: "assets/hero-lab-real.jpg",
      width: 768,
      height: 877,
      fit: "cover",
      posTop: true,
      category: { ko: "통합 계측 환경", en: "Integrated Lab" },
      name: { ko: "운동과학연구실 통합 계측 환경", en: "MSLab Integrated Measurement Lab" },
      desc: {
        ko: "천장 안전 하네스, 자세교란 플랫폼, 14대 OptiTrack 모션캡처 카메라 및 실시간 모니터링 화면이 통합 운용되는 청주대학교 운동과학연구실 현장입니다.",
        en: "Integrated laboratory combining an overhead safety harness, motorized perturbation platform, 14 OptiTrack cameras, and synchronized monitoring."
      },
      specs: [
        { k: { ko: "설치 공간", en: "Facility" }, v: { ko: "청주대학교 운동과학연구실 (전용 생체역학 계측공간)", en: "Movement Science Lab, Cheongju University (Dedicated Biomechanics Facility)" } },
        { k: { ko: "핵심 계측", en: "Core Capture" }, v: { ko: "3D 동작분석 14대 + 무선 EMG 16채널 + 지면반력기 동기 수집", en: "14-Cam 3D Motion + 16ch Wireless EMG + Force Plates" } }
      ],
      tracks: ["synergy", "biomechanics"]
    },
    {
      id: "hero-motive",
      kind: "hero",
      src: "assets/hero-motive-grf.jpg",
      width: 1173,
      height: 864,
      fit: "contain-dark",
      dark: true,
      category: { ko: "실시간 3D 동작 및 지면반력", en: "Live 3D Motion & GRF" },
      name: { ko: "43마커 3D 동작 및 AMTI 지면반력 동기 계측", en: "43-Marker 3D Motion & Dual AMTI Force Capture" },
      desc: {
        ko: "전신 43개 반사 마커와 바닥 매립형 AMTI 지면반력기 2대에서 수집되는 3축 지면반력(GRF) 벡터를 실시간으로 동기화하여 확인합니다.",
        en: "Displays synchronized full-body 43 reflective markers alongside real-time 3-axis ground reaction force vectors from dual AMTI force plates."
      },
      specs: [
        { k: { ko: "소프트웨어", en: "Software" }, v: { ko: "OptiTrack Motive 실시간 스트리밍 및 동기화", en: "OptiTrack Motive Live Streaming & Sync" } },
        { k: { ko: "지면반력기", en: "Force Plates" }, v: { ko: "바닥 매립형 AMTI BP400600, BMS400600 2대", en: "2 Floor-Embedded AMTI Plates (BP400600, BMS400600)" } }
      ],
      tracks: ["biomechanics", "synergy"]
    },
    {
      id: "hero-truss",
      kind: "hero",
      src: "assets/hero-optitrack-truss.jpg",
      width: 1280,
      height: 720,
      fit: "cover",
      category: { ko: "광학식 카메라 어레이", en: "Optical Camera Array" },
      name: { ko: "OptiTrack Prime 13 14대 어레이", en: "14-Camera OptiTrack Prime 13 Array" },
      desc: {
        ko: "실험실 상부 트러스 둘레에 배치된 14대의 OptiTrack Prime 13 적외선 카메라가 사각지대 없이 전신 반사 마커의 3차원 궤적을 고속 추적합니다.",
        en: "Fourteen OptiTrack Prime 13 infrared cameras mounted around the overhead truss track full-body reflective markers at high speed without occlusion."
      },
      specs: [
        { k: { ko: "카메라 구성", en: "Array" }, v: { ko: "OptiTrack Prime 13 적외선 광학 카메라 14대 (100~240 Hz)", en: "14 OptiTrack Prime 13 Infrared Optical Cameras (100-240 Hz)" } },
        { k: { ko: "주요 활용", en: "Applications" }, v: { ko: "보행, 스쿼트, 자세교란 및 산업 인체공학 3D 분석", en: "Gait, Squat, Perturbation & Occupational Biomechanics" } }
      ],
      tracks: ["biomechanics", "synergy"]
    },
    {
      id: "hero-perturb",
      kind: "hero",
      src: "assets/photo-perturb-real.jpg",
      width: 1100,
      height: 804,
      fit: "cover",
      category: { ko: "자세교란 균형 실험", en: "Perturbation Experiment" },
      name: { ko: "자세교란 플랫폼 균형 회복 및 낙상저항력 측정", en: "Perturbation Platform Balance & Fall-Resistance Test" },
      desc: {
        ko: "천장 안전 하네스를 착용한 상태에서 예기치 않은 지지면 이동에 대한 자세 회복 반응과 다채널 근육 협응 패턴을 계측합니다.",
        en: "Measures balance recovery responses and multichannel muscle coordination during unexpected surface translations under an overhead harness."
      },
      specs: [
        { k: { ko: "주요 계측", en: "Measurements" }, v: { ko: "다채널 무선 근전도, 전신 3D 관절 운동학, 지면반력 동기 계측", en: "Wireless EMG, Full-Body 3D Kinematics & Ground Reaction Forces" } }
      ],
      tracks: ["synergy"]
    },
    {
      id: "hero-lab-3d",
      kind: "hero",
      src: "assets/photo-lab-3d-render.jpg",
      width: 1200,
      height: 675,
      fit: "cover",
      category: { ko: "생체역학 분석 실험실", en: "Biomechanics Lab" },
      name: { ko: "3차원 동작, 근전도, 지면반력 통합 실험실 전경", en: "Integrated 3D Motion, EMG & Force-Plate Lab" },
      desc: {
        ko: "14대 광학 카메라, 바닥 매립형 지면반력기 4대, 자세교란 플랫폼과 안전 하네스를 한 공간에 통합 구축한 전용 생체역학 연구실입니다.",
        en: "Dedicated biomechanics facility housing 14 optical cameras, 4 force plates, a perturbation platform, and an overhead harness."
      },
      specs: [
        { k: { ko: "주요 설비", en: "Equipment" }, v: { ko: "OptiTrack Prime 13 14대, AMTI 및 Bertec 지면반력기 4대, DELSYS 16ch EMG", en: "14 OptiTrack Cameras, 4 Force Plates (AMTI & Bertec), 16ch DELSYS EMG" } }
      ],
      tracks: ["biomechanics", "synergy"]
    },
    {
      id: "hero-kdca",
      kind: "hero",
      src: "assets/photo-prof-lecture.jpg",
      width: 707,
      height: 530,
      fit: "cover",
      posTop: true,
      category: { ko: "국가 조사 성과공유회", en: "National Survey Symposium" },
      name: { ko: "질병관리청 국민건강영양조사 성과공유회 현장", en: "KDCA KNHANES Physical Activity Symposium" },
      desc: {
        ko: "운동과학연구실이 3년 연속 주관하는 질병관리청 국민건강영양조사 신체활동량 측정조사 성과공유회 및 학술 발표 현장입니다.",
        en: "Annual symposium sharing findings from the KDCA KNHANES nationwide physical activity monitoring project led by MSLab."
      },
      specs: [
        { k: { ko: "주관 과제", en: "Project" }, v: { ko: "질병관리청 국민건강영양조사 신체활동량 측정조사 (3년 연속 주관)", en: "KDCA KNHANES Physical Activity Monitoring (3 Consecutive Years)" } }
      ],
      tracks: ["digital"]
    }
  ];

  var STUDY_MEDIA = [
    {
      id: "study-synergy-clusters",
      kind: "study",
      src: "assets/study-synergy-clusters.webp",
      width: 1140,
      height: 1280,
      fit: "contain",
      category: { ko: "출판 연구 그림 (AOSPT 2024)", en: "Published Figure (AOSPT 2024)" },
      name: { ko: "백스쿼트 5종 근육시너지 클러스터 활성 곡선 및 근육 가중치", en: "Five Back-Squat Muscle Synergy Cluster Activations & Weights" },
      desc: {
        ko: "숙련자(n = 9)와 비숙련자(n = 8)의 백스쿼트 동작에서 추출한 5종 근육시너지 클러스터의 시간 활성 곡선과 근육별 가중치 비교 결과입니다. 주동 협응(Cluster 3) 발현율은 숙련자 77.8% vs 비숙련자 25.0%(p = 0.029)로 유의한 차이를 보였습니다.",
        en: "Comparison of five back-squat muscle synergy clusters between trained (n = 9) and untrained (n = 8) adults. Primary Cluster 3 prevalence was 77.8% vs. 25.0% (p = 0.029)."
      },
      specs: [
        { k: { ko: "출판 출처", en: "Citation" }, v: { ko: "Eom, Park & Kim (2024), AOSPT 20(1):91-102", en: "Eom, Park & Kim (2024), AOSPT 20(1):91-102" } },
        { k: { ko: "핵심 결과", en: "Key Result" }, v: { ko: "Cluster 3 발현율 숙련자 77.8% vs 비숙련자 25.0% (z = 2.176, p = 0.029)", en: "Cluster 3 prevalence 77.8% vs. 25.0% (z = 2.176, p = 0.029)" } }
      ],
      tracks: ["synergy"]
    },
    {
      id: "study-tini-ppt",
      kind: "study",
      src: "assets/study-tini-ppt.webp",
      width: 1200,
      height: 692,
      fit: "contain",
      category: { ko: "출판 연구 그림 (Scientific Reports 2023)", en: "Published Figure (Scientific Reports 2023)" },
      name: { ko: "TINI vs TENS 4부위 압통 역치(PPT) 시계열 변화", en: "TINI vs. TENS Pressure Pain Threshold (PPT) Across Four Sites" },
      desc: {
        ko: "성인 31명 대상 교차실험에서 경골신경 TINI 20분 적용 시 엄지(+8.57%, p = 0.014) 및 새끼발가락(+14.65%, p = 0.025) 부위의 압통 역치가 유의하게 상승하고 자극 종료 30분 후까지 유지되었습니다.",
        en: "In a 31-adult crossover trial, 20 min tibial-nerve TINI elevated pressure pain thresholds at the great toe (+8.57%, p = 0.014) and fifth toe (+14.65%, p = 0.025) through 30 min post-stimulation."
      },
      specs: [
        { k: { ko: "출판 출처", en: "Citation" }, v: { ko: "Park & Kim (2023), Scientific Reports 13:8644 (CC BY 4.0)", en: "Park & Kim (2023), Scientific Reports 13:8644 (CC BY 4.0)" } },
        { k: { ko: "신뢰도 및 안전성", en: "Reliability & Safety" }, v: { ko: "측정 신뢰도 ICC 0.80~0.99, 이상반응 0건", en: "Measurement ICC 0.80-0.99, 0 adverse events" } }
      ],
      tracks: ["tini"]
    },
    {
      id: "study-tini-vas",
      kind: "study",
      src: "assets/study-tini-vas.webp",
      width: 1200,
      height: 477,
      fit: "contain",
      category: { ko: "출판 연구 그림 (Scientific Reports 2023)", en: "Published Figure (Scientific Reports 2023)" },
      name: { ko: "TINI vs 기존 TENS 자극 불편감(VAS) 비교", en: "Stimulation Discomfort (VAS) Comparison: TINI vs. TENS" },
      desc: {
        ko: "동일한 교차실험(n = 31)에서 TINI는 기존 경피신경전기자극(TENS) 대비 주관적 자극 불편감 점수가 유의하게 낮았습니다(VAS 3.81 ± 0.45 vs 5.18 ± 0.39, p = 0.014).",
        en: "Within the same 31-adult crossover trial, TINI elicited significantly lower subjective discomfort than conventional TENS (VAS 3.81 ± 0.45 vs. 5.18 ± 0.39, p = 0.014)."
      },
      specs: [
        { k: { ko: "출판 출처", en: "Citation" }, v: { ko: "Park & Kim (2023), Scientific Reports 13:8644 (CC BY 4.0)", en: "Park & Kim (2023), Scientific Reports 13:8644 (CC BY 4.0)" } },
        { k: { ko: "핵심 결과", en: "Key Result" }, v: { ko: "자극 불편감 VAS 3.81 ± 0.45 vs 5.18 ± 0.39 (p = 0.014)", en: "Discomfort VAS 3.81 ± 0.45 vs. 5.18 ± 0.39 (p = 0.014)" } }
      ],
      tracks: ["tini"]
    },
    {
      id: "study-knhanes-actigraph",
      kind: "study",
      src: "assets/study-knhanes-actigraph.webp",
      width: 1080,
      height: 592,
      fit: "contain",
      category: { ko: "국가 조사 표준 프로토콜 (질병관리청)", en: "National Survey Protocol (KDCA)" },
      name: { ko: "질병관리청 국민건강영양조사 ActiGraph 허리 가속도계 표준 착용", en: "KDCA KNHANES Standard Waist-Worn ActiGraph Protocol" },
      desc: {
        ko: "청주대학교 운동과학연구실이 3년 연속(2024~2026) 주관하는 질병관리청 국민건강영양조사 신체활동량 측정조사의 ActiGraph 가속도계 표준 착용 및 질 관리 프로토콜입니다.",
        en: "Standard waist-worn ActiGraph accelerometer protocol for the KDCA KNHANES physical activity monitoring project led by MSLab for three consecutive years (2024-2026)."
      },
      specs: [
        { k: { ko: "주관 과제", en: "National Project" }, v: { ko: "질병관리청 국민건강영양조사 제9기 3차(2024) ~ 제10기 2차(2026) 신체활동량 측정조사", en: "KDCA KNHANES IX-3 (2024) through X-2 (2026) Physical Activity Monitoring" } },
        { k: { ko: "연계 연구", en: "Related Research" }, v: { ko: "스마트폰 경부 ROM 타당도(R² = 0.75~0.85), 디지털 재활 R&D 분석", en: "Smartphone Cervical ROM Validity (R² = 0.75-0.85) & Digital Rehab R&D" } }
      ],
      tracks: ["digital"]
    }
  ];

  var MEDIA_ITEMS = buildMediaItems();

  function buildMediaItems() {
    var list = [];
    var seen = {};
    function pushUnique(item) {
      if (!item || !item.id || seen[item.id]) return;
      seen[item.id] = true;
      list.push(item);
    }
    HERO_MEDIA.forEach(pushUnique);
    (D.selfDeveloped || []).forEach(function (dev) {
      pushUnique({
        id: dev.id,
        kind: "developed",
        src: dev.src,
        width: dev.width,
        height: dev.height,
        fit: dev.mediaStyle === "photo-dark" ? "contain-dark" : (dev.mediaStyle === "cutout" ? "cutout" : "cover"),
        category: dev.category,
        name: dev.name,
        desc: dev.desc,
        specs: dev.specs,
        tracks: dev.tracks || []
      });
    });
    (D.environments || []).forEach(function (e) {
      pushUnique({
        id: e.id,
        kind: "environment",
        src: e.src,
        width: e.width,
        height: e.height,
        fit: e.fit,
        category: e.category,
        name: e.name,
        desc: e.desc,
        specs: e.specs,
        tracks: e.tracks || []
      });
    });
    (D.equipment || []).concat(D.assessmentEquipment || []).forEach(function (eq) {
      var fitMode = "cover";
      if (eq.mediaStyle === "cutout") fitMode = "cutout";
      else if (eq.mediaStyle === "photo-dark") fitMode = "contain-dark";
      else if (eq.mediaStyle === "photo-contain" || eq.mediaStyle === "schematic") fitMode = "contain";
      pushUnique({
        id: eq.id,
        kind: "equipment",
        src: eq.src,
        width: eq.width,
        height: eq.height,
        fit: fitMode,
        category: eq.category,
        name: eq.name,
        desc: eq.desc,
        specs: eq.specs,
        tracks: eq.tracks || []
      });
    });
    (D.researchTracks || []).forEach(function (tr) {
      (tr.gallery || []).forEach(function (g) {
        pushUnique({
          id: g.mediaId,
          kind: "track",
          src: g.src,
          width: g.width,
          height: g.height,
          fit: g.fit === "contain" ? "contain" : "cover",
          category: tr.title,
          name: g.caption,
          desc: tr.desc,
          specs: [],
          tracks: [tr.id]
        });
      });
    });
    STUDY_MEDIA.forEach(pushUnique);
    return list;
  }

  function L(obj) {
    if (obj == null) return "";
    if (typeof obj === "string" || typeof obj === "number") return String(obj);
    return obj[state.lang] !== undefined ? obj[state.lang] : (obj.ko || obj.en || "");
  }

  function t() {
    return D.i18n[state.lang] || D.i18n.ko;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function findTrack(id) {
    for (var i = 0; i < D.researchTracks.length; i++) {
      if (D.researchTracks[i].id === id) return D.researchTracks[i];
    }
    return null;
  }

  function findPerson(id) {
    for (var i = 0; i < ALL_PEOPLE.length; i++) {
      if (ALL_PEOPLE[i].id === id) return ALL_PEOPLE[i];
    }
    return null;
  }

  function findMedia(id) {
    for (var i = 0; i < MEDIA_ITEMS.length; i++) {
      if (MEDIA_ITEMS[i].id === id) return MEDIA_ITEMS[i];
    }
    return null;
  }

  function findPub(id) {
    for (var i = 0; i < D.publications.length; i++) {
      if (D.publications[i].id === id) return D.publications[i];
    }
    return null;
  }

  function findProject(id) {
    for (var i = 0; i < D.grants.length; i++) {
      if (D.grants[i].id === id) return D.grants[i];
    }
    return null;
  }

  function countMemberPubs(memberId) {
    var count = 0;
    for (var i = 0; i < MSLAB_PUBS.length; i++) {
      if (MSLAB_PUBS[i].memberIds && MSLAB_PUBS[i].memberIds.indexOf(memberId) !== -1) {
        count++;
      }
    }
    return count;
  }

  function showToast(msg) {
    var el = byId("toast");
    if (!el) return;
    var host = document.querySelector("dialog[open]") || document.body;
    if (el.parentNode !== host) host.appendChild(el);
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
      if (el.parentNode !== document.body) document.body.appendChild(el);
    }, 2800);
  }

  function copyText(text, successMsg) {
    var fallback = function () {
      var prevFocus = document.activeElement;
      try {
        var host = document.querySelector("dialog[open]") || document.body;
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        ta.style.left = "-9999px";
        host.appendChild(ta);
        ta.focus();
        ta.select();
        var ok = document.execCommand("copy");
        host.removeChild(ta);
        if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
        showToast(ok ? successMsg : t().copyFailed);
      } catch (err) {
        showToast(t().copyFailed);
      }
    };

    if (
      window.location.protocol !== "file:" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function" &&
      window.isSecureContext
    ) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }, fallback);
    } else {
      fallback();
    }
  }

  /* ========================================================================
     2. 서지 포매터 (APA 7판 & BibTeX)
     ======================================================================== */
  function formatPubTitleHtml(pub) {
    var m = pub.title.match(/^(.*?)\s*\(([^()]*[가-힣][^()]*)\)$/);
    if (m) {
      if (state.lang === "ko") {
        return esc(m[1]) + ' <span class="pub-title-ko">(' + esc(m[2]) + ")</span>";
      }
      return esc(m[1]);
    }
    if (state.lang === "ko" && pub.titleKo && !/[가-힣]/.test(pub.title)) {
      return esc(pub.title) + ' <span class="pub-title-ko">(' + esc(pub.titleKo) + ")</span>";
    }
    return esc(pub.title);
  }

  function formatJournal(pub) {
    if (state.lang === "en" && pub.journalEn) return pub.journalEn;
    return pub.journal;
  }

  function formatVenueLine(pub) {
    var parts = [formatJournal(pub)];
    if (pub.volume) {
      parts.push(pub.issue ? (pub.volume + "(" + pub.issue + ")") : pub.volume);
    }
    if (pub.pages) parts.push(pub.pages);
    return parts.join(", ");
  }

  function formatApa(pub) {
    var venue = formatJournal(pub);
    var volIssue = "";
    if (pub.volume) {
      volIssue = ", " + pub.volume + (pub.issue ? "(" + pub.issue + ")" : "");
    }
    var pages = pub.pages ? (", " + pub.pages) : "";
    var doi = pub.doi ? (" https://doi.org/" + pub.doi) : "";
    return pub.authors + " (" + pub.year + "). " + pub.title + ". " + venue + volIssue + pages + "." + doi;
  }

  function formatBibtex(pub) {
    var key = String(pub.id || ("mslab" + pub.year)).replace(/[^a-zA-Z0-9_-]/g, "");
    var authorsBib = String(pub.authors || "").replace(/,\s*/g, " and ");
    var lines = [
      "@article{" + key + ",",
      "  author  = {" + authorsBib + "},",
      "  title   = {" + pub.title + "},",
      "  journal = {" + (pub.journalEn || pub.journal) + "},",
      "  year    = {" + pub.year + "}" + (pub.volume || pub.pages || pub.doi ? "," : "")
    ];
    if (pub.volume) lines.push("  volume  = {" + pub.volume + "}" + (pub.issue || pub.pages || pub.doi ? "," : ""));
    if (pub.issue) lines.push("  number  = {" + pub.issue + "}" + (pub.pages || pub.doi ? "," : ""));
    if (pub.pages) lines.push("  pages   = {" + pub.pages + "}" + (pub.doi ? "," : ""));
    if (pub.doi) lines.push("  doi     = {" + pub.doi + "}");
    lines.push("}");
    return lines.join("\n");
  }

  function highlightLabAuthors(authorsStr) {
    var html = esc(authorsStr);
    var aliases = [];
    ALL_PEOPLE.forEach(function (p) {
      (p.aliases || []).forEach(function (a) {
        if (a && a.length >= 2) aliases.push(a);
      });
    });
    aliases.sort(function (a, b) { return b.length - a.length; });
    var unique = [];
    aliases.forEach(function (a) {
      if (unique.indexOf(a) === -1) unique.push(a);
    });
    if (!unique.length) return html;
    var pattern = unique.map(function (a) {
      return a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("|");
    var re = new RegExp("\\b(" + pattern + ")\\b|(" + pattern + ")", "g");
    return html.replace(re, function (m) {
      return '<span class="author-mark">' + m + "</span>";
    });
  }

  /* ========================================================================
     3. 정적 DOM 언어 동기화 및 동적 지표 바인딩
     ======================================================================== */
  function syncStaticLanguageDom() {
    document.documentElement.lang = state.lang;
    document.title = L(D.site.title);
    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", L(D.site.description));

    document.querySelectorAll("[data-ko][data-en]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + state.lang);
    });
    document.querySelectorAll("[data-placeholder-ko][data-placeholder-en]").forEach(function (el) {
      el.setAttribute("placeholder", el.getAttribute("data-placeholder-" + state.lang));
    });
    document.querySelectorAll("[data-aria-ko][data-aria-en]").forEach(function (el) {
      el.setAttribute("aria-label", el.getAttribute("data-aria-" + state.lang));
    });
    document.querySelectorAll(".lang-switch button[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === state.lang));
    });
  }

  function updateDynamicCounts() {
    var mslabCount = MSLAB_PUBS.length;
    var priorTotal = D.site.priorTotalCount;
    var totalPubs = mslabCount + priorTotal;
    var patentCount = D.patents.length;
    var regCount = D.patents.filter(function (p) { return p.group === "registered"; }).length;
    var filedCount = patentCount - regCount;
    var awardCount = D.awards.length;
    var ipTotal = patentCount + awardCount + (D.books ? D.books.length : 0);
    var grantCount = D.grants.length;
    var ongoingCount = D.grants.filter(function (g) { return g.status === "ongoing"; }).length;
    var completedCount = grantCount - ongoingCount;
    var devCount = (D.selfDeveloped || []).length;
    var eqCount = (D.equipment || []).length + (D.assessmentEquipment || []).length;
    var spaceCount = (D.environments || []).length;

    var elMslab = byId("count-mslab");
    var elPrior = byId("count-prior");
    var elPat = byId("count-patents");
    var pubSub = byId("pub-sec-sub");
    var projRailStat = byId("proj-rail-summary");

    if (elMslab) elMslab.textContent = String(mslabCount);
    if (elPrior) elPrior.textContent = t().tabPriorCount;
    if (elPat) elPat.textContent = String(ipTotal);
    if (pubSub) pubSub.textContent = t().pubSecSub(mslabCount, priorTotal, patentCount, regCount, awardCount);
    if (projRailStat) projRailStat.textContent = t().projRailSummary(ongoingCount, completedCount);

    var sPapers = byId("stat-papers-num");
    var sPapersLbl = byId("stat-papers-label");
    var sGrants = byId("stat-grants-num");
    var sPatents = byId("stat-patents-num");
    var sPatentsLbl = byId("stat-patents-label");
    var sEquip = byId("stat-equip-num");
    if (sPapers) sPapers.textContent = String(mslabCount);
    if (sPapersLbl) {
      sPapersLbl.textContent = state.lang === "ko"
        ? ("연구실 논문, 지도교수 누적 " + totalPubs + "편")
        : ("Lab articles (" + totalPubs + " PI career total)");
    }
    if (sGrants) sGrants.textContent = String(grantCount);
    if (sPatents) sPatents.textContent = String(patentCount);
    if (sPatentsLbl) {
      sPatentsLbl.textContent = state.lang === "ko"
        ? ("국내외 특허 (등록 " + regCount + "건, 출원 " + filedCount + "건)")
        : ("Patents (" + regCount + " Registered, " + filedCount + " Filed)");
    }
    if (sEquip) sEquip.textContent = String(devCount + eqCount);
    var sEquipLbl = byId("stat-equip-label");
    if (sEquipLbl) {
      sEquipLbl.textContent = state.lang === "ko"
        ? ("자체개발 " + devCount + "종, 계측장비 및 S/W " + eqCount + "종, 실습공간 " + spaceCount + "실")
        : (devCount + " In-House Tech, " + eqCount + " Systems & S/W, " + spaceCount + " Practice Labs");
    }

    var linkPubs = byId("hero-link-pubs");
    var linkProj = byId("hero-link-projects");
    if (linkPubs) {
      linkPubs.textContent = state.lang === "ko"
        ? ("연구 성과 " + mslabCount + "편 보기 →")
        : ("View " + mslabCount + " Publications →");
    }
    if (linkProj) {
      linkProj.textContent = state.lang === "ko"
        ? ("수행 프로젝트 " + grantCount + "건 →")
        : ("View " + grantCount + " Projects →");
    }
  }

  /* ========================================================================
     3.5 히어로 3카드 자동 슬라이드 캐러셀 (대학 홈페이지 스타일)
     ======================================================================== */
  function getHeroPerView() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 960) return 2;
    return 3;
  }

  function renderHeroCarousel() {
    var track = byId("hero-carousel-track");
    if (!track) return;
    var slides = HERO_MEDIA.concat(HERO_MEDIA.slice(0, 3));
    track.innerHTML = slides.map(function (item, idx) {
      var cls = "hero-carousel__slide";
      if (item.dark) cls += " hero-carousel__slide--dark";
      if (item.posTop) cls += " hero-carousel__slide--top";
      var label = L(item.name);
      var loadAttr = idx < 3 ? 'loading="eager"' : 'loading="lazy"';
      return (
        '<button type="button" class="' + cls + '" data-media-id="' + esc(item.id) + '" aria-label="' + esc(label) + '">' +
          '<img src="' + esc(item.src) + '" alt="' + esc(label) + '" width="' + item.width + '" height="' + item.height + '" ' + loadAttr + ' decoding="async">' +
          '<span class="hero-carousel__slide-label">' + esc(label) + "</span>" +
        "</button>"
      );
    }).join("");
    applyHeroTransform(false);
    updateHeroCaptionAndCounter();
  }

  function applyHeroTransform(animate) {
    var track = byId("hero-carousel-track");
    if (!track) return;
    var firstSlide = track.querySelector(".hero-carousel__slide");
    if (!firstSlide) return;
    var gap = 10;
    var stepPx = firstSlide.getBoundingClientRect().width + gap;
    if (!animate || REDUCED_MOTION) {
      track.style.transition = "none";
    } else {
      track.style.transition = "";
    }
    track.style.transform = "translate3d(" + (-state.heroIdx * stepPx) + "px, 0, 0)";
    if (!animate) {
      void track.offsetWidth;
      track.style.transition = "";
    }
  }

  function updateHeroCaptionAndCounter() {
    var total = HERO_MEDIA.length;
    var baseIdx = ((state.heroIdx % total) + total) % total;
    var counter = byId("hero-carousel-counter");
    if (counter) counter.textContent = (baseIdx + 1) + " / " + total;
    var cap = byId("hero-carousel-cap");
    if (cap) {
      var perView = getHeroPerView();
      var names = [];
      for (var i = 0; i < perView; i++) {
        names.push(L(HERO_MEDIA[(baseIdx + i) % total].name));
      }
      cap.textContent = names.join(" | ");
    }
    var pauseBtn = byId("hero-pause-btn");
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", String(state.heroPaused));
      pauseBtn.textContent = state.heroPaused ? "▶" : "❚❚";
      pauseBtn.setAttribute("aria-label", state.heroPaused
        ? (state.lang === "ko" ? "자동 슬라이드 재생" : "Play auto-slide")
        : (state.lang === "ko" ? "자동 슬라이드 일시정지" : "Pause auto-slide"));
    }
  }

  function stepHeroCarousel(delta) {
    var total = HERO_MEDIA.length;
    if (delta > 0) {
      state.heroIdx += 1;
      applyHeroTransform(true);
      updateHeroCaptionAndCounter();
      if (state.heroIdx >= total) {
        setTimeout(function () {
          state.heroIdx = 0;
          applyHeroTransform(false);
        }, 580);
      }
    } else if (delta < 0) {
      if (state.heroIdx <= 0) {
        state.heroIdx = total;
        applyHeroTransform(false);
      }
      state.heroIdx -= 1;
      applyHeroTransform(true);
      updateHeroCaptionAndCounter();
    }
  }

  function stopHeroAutoSlide() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function startHeroAutoSlide() {
    stopHeroAutoSlide();
    if (REDUCED_MOTION || state.heroPaused) return;
    heroTimer = setInterval(function () {
      stepHeroCarousel(1);
    }, 4000);
  }

  function initHeroCarouselEvents() {
    var carousel = byId("hero-carousel");
    if (carousel) {
      carousel.addEventListener("mouseenter", stopHeroAutoSlide);
      carousel.addEventListener("mouseleave", startHeroAutoSlide);
      carousel.addEventListener("focusin", stopHeroAutoSlide);
      carousel.addEventListener("focusout", startHeroAutoSlide);
    }
    window.addEventListener("resize", function () {
      if (heroResizeTimer) clearTimeout(heroResizeTimer);
      heroResizeTimer = setTimeout(function () {
        applyHeroTransform(false);
        updateHeroCaptionAndCounter();
      }, 120);
    });
    startHeroAutoSlide();
  }

  /* ========================================================================
     4. 카드 없는 3행 텍스트 소식 원장
     ======================================================================== */
  function renderNews() {
    var list = byId("news-grid");
    var toggle = byId("news-toggle");
    if (!list) return;

    var items = state.newsExpanded ? D.news : D.news.slice(0, 3);
    list.innerHTML = items.map(function (n) {
      return (
        '<li class="news-row">' +
          '<button type="button" class="news-row__btn" data-news-id="' + esc(n.id) + '">' +
            '<span class="news-row__date">' + esc(n.date) + "</span>" +
            '<span class="news-row__cat">' + esc(L(n.category)) + "</span>" +
            '<span class="news-row__body">' +
              '<span class="news-row__title">' + esc(L(n.title)) + "</span>" +
              '<span class="news-row__summary">' + esc(L(n.summary)) + "</span>" +
            "</span>" +
            '<span class="news-row__arrow" aria-hidden="true">→</span>' +
          "</button>" +
        "</li>"
      );
    }).join("");

    if (toggle) {
      toggle.setAttribute("aria-expanded", String(state.newsExpanded));
      toggle.textContent = state.newsExpanded
        ? (t().newsCollapse + " ▴")
        : (t().newsShowAll + " (" + D.news.length + ") ▾");
    }
  }

  /* ========================================================================
     5. 4대 연구 분야 (#about — 1열 수평 분할 에디토리얼 행)
     ======================================================================== */
  function renderResearchTracks() {
    var list = byId("research-grid");
    if (!list) return;

    list.innerHTML = D.researchTracks.map(function (tr, idx) {
      var tagsLine = tr.tags.map(function (tg) { return esc(L(tg)); }).join(" | ");
      var galleryHtml = (tr.gallery || []).map(function (g) {
        var darkCls = (g.bg === "#0a1019" || g.bg === "#0f1724") ? " track-thumb--dark" : "";
        var fitCls = g.fit === "contain" ? " track-thumb--contain" : " track-thumb--cover";
        return (
          '<figure class="track-gallery__item">' +
            '<button type="button" class="track-thumb' + darkCls + fitCls + '" data-media-id="' + esc(g.mediaId) + '" aria-label="' + esc(L(g.caption)) + '">' +
              '<img src="' + esc(g.src) + '" alt="' + esc(L(g.caption)) + '" width="' + g.width + '" height="' + g.height + '" loading="lazy" decoding="async">' +
            "</button>" +
            '<figcaption class="track-gallery__cap">' + esc(L(g.caption)) + "</figcaption>" +
          "</figure>"
        );
      }).join("");

      var numStr = "0" + (idx + 1);
      var paperCount = (tr.featuredPapers || []).length;
      var btnText = state.lang === "ko"
        ? (t().trackDetailBtn + " (" + paperCount + "편) →")
        : (t().trackDetailBtn + " (" + paperCount + ") →");

      return (
        '<article class="research-card-v7">' +
          '<div class="research-card-v7__head">' +
            '<div class="research-card-v7__titles">' +
              '<span class="research-card-v7__num">' + numStr + "</span>" +
              "<div>" +
                '<h3 class="research-row__title">' + esc(L(tr.title)) + "</h3>" +
                '<p class="research-row__en ko-sub-en">' + esc(tr.enSubtitle) + "</p>" +
              "</div>" +
            "</div>" +
            '<button type="button" class="flat-btn flat-btn--sm" data-open-track="' + esc(tr.id) + '">' + esc(btnText) + "</button>" +
          "</div>" +
          '<p class="research-row__desc">' + esc(L(tr.desc)) + "</p>" +
          '<div class="track-gallery' + ((tr.gallery && tr.gallery.length === 4) ? " track-gallery--4" : "") + '">' + galleryHtml + "</div>" +
          '<div class="research-row__foot">' +
            '<span class="inline-tags">' + tagsLine + "</span>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ========================================================================
     6. 독립 최상위 수행 프로젝트 (#projects, 18건)
     ======================================================================== */
  function renderProjects() {
    var tr = t();
    var hiMount = byId("project-highlight");
    if (hiMount && D.projectHighlight) {
      hiMount.innerHTML =
        '<p class="proj-highlight__title">' + esc(L(D.projectHighlight.title)) + "</p>" +
        '<p class="proj-highlight__detail">' + esc(L(D.projectHighlight.detail)) + "</p>";
    }

    var counts = { all: D.grants.length, national: 0, public: 0, industry: 0 };
    D.grants.forEach(function (g) {
      if (counts[g.cat] !== undefined) counts[g.cat]++;
    });

    var tabsEl = byId("proj-tabs");
    if (tabsEl) {
      tabsEl.innerHTML = PROJ_CAT_ORDER.map(function (key) {
        var active = state.projCat === key;
        return (
          '<button type="button" role="tab" aria-selected="' + String(active) + '" tabindex="' + (active ? "0" : "-1") + '" data-proj-cat="' + key + '">' +
            "<span>" + esc(tr.projCatLabels[key]) + "</span>" +
            '<span class="tab-count">' + counts[key] + "</span>" +
          "</button>"
        );
      }).join("");
    }

    var toggleInput = byId("proj-ongoing-toggle");
    if (toggleInput) toggleInput.checked = state.projOngoingOnly;

    var filtered = D.grants.filter(function (g) {
      if (state.projCat !== "all" && g.cat !== state.projCat) return false;
      if (state.projOngoingOnly && g.status !== "ongoing") return false;
      return true;
    });

    var listEl = byId("projects-list");
    var emptyEl = byId("proj-empty");
    if (!listEl) return;

    listEl.innerHTML = filtered.map(function (g) {
      var isHi = state.highlightedProjectId === g.id;
      var statusCls = g.status === "ongoing" ? "project-item__status--ongoing" : "project-item__status--completed";
      var agencyHtml = esc(L(g.agency));
      var outcomeHtml = g.outcome
        ? '<p class="project-item__outcome"><strong>' + esc(tr.projOutcomeLabel) + ":</strong> " + esc(L(g.outcome)) + "</p>"
        : "";

      var linksHtml = "";
      if (g.links && g.links.length) {
        linksHtml = g.links.map(function (lk) {
          if (lk.type === "pub") {
            var pub = findPub(lk.pubId);
            var jumpBtn = '<button type="button" class="project-link-btn" data-jump-pub="' + esc(lk.pubId) + '">' + esc(L(lk.label)) + " →</button>";
            var doiBtn = (pub && pub.doi)
              ? '<a class="project-link-btn" href="https://doi.org/' + esc(pub.doi) + '" target="_blank" rel="noopener noreferrer">DOI ↗</a>'
              : "";
            return '<div class="project-link-pair">' + jumpBtn + doiBtn + "</div>";
          }
          if (lk.type === "awards") {
            return '<button type="button" class="project-link-btn" data-jump-awards>' + esc(L(lk.label)) + " →</button>";
          }
          if (lk.type === "patents") {
            return '<button type="button" class="project-link-btn" data-jump-patents>' + esc(L(lk.label)) + " →</button>";
          }
          return "";
        }).join("");
      }

      return (
        '<li class="project-item' + (isHi ? " is-highlight" : "") + '" data-project-id="' + esc(g.id) + '">' +
          '<div class="project-item__meta">' +
            '<span class="project-item__cat project-item__cat--bold">' + esc(L(g.catLabel)) + "</span>" +
            '<span class="project-item__status ' + statusCls + '">' + esc(L(g.statusLabel)) + "</span>" +
          "</div>" +
          '<div class="project-item__main">' +
            '<p class="project-item__agency">' + agencyHtml + "</p>" +
            '<h3 class="project-item__title">' + esc(L(g.title)) + "</h3>" +
            '<p class="project-item__pi">' + esc(L(g.pi)) + "</p>" +
            outcomeHtml +
          "</div>" +
          '<div class="project-item__links">' + linksHtml + "</div>" +
        "</li>"
      );
    }).join("");

    listEl.hidden = filtered.length === 0;
    if (emptyEl) emptyEl.hidden = filtered.length > 0;
  }

  /* ========================================================================
     7. 구성원 (#people — 평면 건축 레이아웃 + 연구원 4인 + 졸업생 2인)
     ======================================================================== */
  function renderTimeline(items) {
    return (
      '<ul class="pi-timeline">' +
      items.map(function (item) {
        var pText = L(item.period);
        var pHtml = '<span class="pi-timeline__period">' + esc(pText) + "</span>";
        if (pText === "현임" || pText === "Current") {
          pHtml = '<span class="pi-timeline__period"><span class="pi-badge pi-badge--current">' + esc(pText) + "</span></span>";
        } else if (pText === "전임" || pText === "Former") {
          pHtml = '<span class="pi-timeline__period"><span class="pi-badge pi-badge--former">' + esc(pText) + "</span></span>";
        }
        return (
          "<li>" +
            pHtml +
            '<span class="pi-timeline__text">' + esc(L(item.text)) + "</span>" +
          "</li>"
        );
      }).join("") +
      "</ul>"
    );
  }

  function renderPi() {
    var mount = byId("pi-card-mount");
    if (!mount) return;
    var pi = D.pi;
    var tr = t();

    var links = pi.links.map(function (lk) {
      return '<a class="flat-btn flat-btn--sm" href="' + esc(lk.url) + '" target="_blank" rel="noopener noreferrer">' + esc(lk.label) + " ↗</a>";
    }).join("") +
      '<button type="button" class="flat-btn flat-btn--sm" id="print-btn-pi" data-print-page>' + esc(tr.piPrintBtn) + "</button>";

    mount.innerHTML =
      '<article class="pi-block">' +
        '<div class="pi-head">' +
          '<div class="pi-identity">' +
            '<img class="pi-photo" src="' + esc(pi.photo) + '" alt="' + esc(L(pi.photoAlt)) + '" width="451" height="600" loading="lazy" decoding="async">' +
            '<div class="pi-id-body">' +
              '<div class="pi-id-row">' +
                '<h3 class="pi-name">' + esc(L(pi.name)) + "</h3>" +
                '<span class="pi-en ko-sub-en">' + esc(pi.enSubtitle) + "</span>" +
              "</div>" +
              '<div class="pi-id-sub">' +
                '<p class="pi-affil">' + esc(L(pi.affiliation)) + "</p>" +
                '<div class="pi-links">' + links + "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="pi-body">' +
          "<div>" +
            '<div class="pi-meta-block">' +
              '<h4 class="pi-meta-title">' + esc(tr.piContact) + "</h4>" +
              '<dl class="pi-contact-list">' +
                '<div class="pi-contact-row"><dt>' + esc(tr.piOffice) + "</dt><dd>" + esc(L(D.site.office)) + "</dd></div>" +
                '<div class="pi-contact-row"><dt>' + esc(tr.piDeptOffice) + "</dt><dd>" + esc(L(D.site.deptOffice)) + "</dd></div>" +
                '<div class="pi-contact-row"><dt>' + esc(tr.piEmail) + '</dt><dd><a href="mailto:' + esc(D.site.email) + '">' + esc(D.site.email) + "</a></dd></div>" +
              "</dl>" +
            "</div>" +
            '<div class="pi-meta-block">' +
              '<h4 class="pi-meta-title">' + esc(tr.piEducation) + "</h4>" +
              renderTimeline(pi.education) +
            "</div>" +
          "</div>" +
          "<div>" +
            '<div class="pi-meta-block">' +
              '<h4 class="pi-meta-title">' + esc(tr.piCareer) + "</h4>" +
              renderTimeline(pi.career) +
            "</div>" +
            '<div class="pi-meta-block">' +
              '<h4 class="pi-meta-title">' + esc(tr.piActivities) + "</h4>" +
              renderTimeline(pi.activities) +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>";
  }

  function renderMembers() {
    var tbody = byId("members-tbody");
    if (!tbody) return;
    var researchers = D.members.filter(function (m) { return !m.isPi; });
    var tr = t();

    tbody.innerHTML = researchers.map(function (m) {
      var btnLabel = tr.memberRecordsBtn + " →";
      var avatarHtml = m.photo
        ? '<img class="member-avatar" src="' + esc(m.photo) + '" alt="' + esc(L(m.name)) + '" width="54" height="72" loading="lazy" decoding="async">'
        : '<span class="member-avatar member-avatar--init" aria-hidden="true">' + esc(L(m.name).slice(0, 1)) + "</span>";
      return (
        "<tr>" +
          "<td>" +
            '<button type="button" class="member-name-btn member-name-btn--with-photo" data-jump-member="' + esc(m.id) + '">' +
              avatarHtml +
              "<span>" +
                "<strong>" + esc(L(m.name)) + "</strong>" +
                '<span class="member-en ko-sub-en">' + esc(m.name.en) + "</span>" +
              "</span>" +
            "</button>" +
          "</td>" +
          "<td>" +
            '<span class="role-label">' + esc(L(m.role)) + "</span>" +
            '<span class="role-affil">' + esc(L(m.affiliation)) + "</span>" +
          "</td>" +
          "<td>" + esc(L(m.focus)) + "</td>" +
          '<td class="ledger-cell--center">' +
            '<button type="button" class="member-action-btn" data-jump-member="' + esc(m.id) + '">' + esc(btnLabel) + "</button>" +
          "</td>" +
        "</tr>"
      );
    }).join("");
  }

  function renderUndergrads() {
    var mount = byId("undergrads-grid");
    if (!mount) return;
    mount.innerHTML = (D.undergrads || []).map(function (u) {
      var photoHtml = u.photo
        ? '<img class="undergrad-card__img" src="' + esc(u.photo) + '" alt="' + esc(L(u.name)) + '" width="54" height="72" loading="lazy" decoding="async">'
        : '<span class="member-avatar member-avatar--init" aria-hidden="true">' + esc(L(u.name).slice(0, 1)) + "</span>";
      return (
        '<article class="undergrad-card">' +
          photoHtml +
          '<div class="undergrad-card__body">' +
            '<strong class="undergrad-card__name">' + esc(L(u.name)) + "</strong>" +
            '<span class="undergrad-card__en ko-sub-en">' + esc(u.name.en) + "</span>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderAlumni() {
    var tbody = byId("alumni-tbody");
    if (!tbody) return;

    var tr = t();
    var recBtnLabel = tr.memberRecordsBtn + " →";
    tbody.innerHTML = (D.alumni || []).map(function (a) {
      var cnt = countMemberPubs(a.id);
      var nameCell = "";
      var actionCell = "";
      var avatarHtml = a.photo
        ? '<img class="member-avatar" src="' + esc(a.photo) + '" alt="' + esc(L(a.name)) + '" width="42" height="54" loading="lazy" decoding="async">'
        : "";
      var nameInner = avatarHtml +
        "<span><strong>" + esc(L(a.name)) + "</strong>" +
        '<span class="member-en ko-sub-en">' + esc(a.name.en) + "</span></span>";
      var nameBtnCls = a.photo ? "member-name-btn member-name-btn--with-photo" : "member-name-btn";
      if (a.actionType === "none" || (!a.actionType && cnt === 0)) {
        nameCell = '<div class="' + nameBtnCls + '" style="cursor:default;">' + nameInner + "</div>";
        actionCell = '<span style="color:var(--ink-500); font-size:0.8rem;">—</span>';
      } else if (a.actionType === "project" && a.projectId) {
        nameCell =
          '<button type="button" class="' + nameBtnCls + '" data-jump-project="' + esc(a.projectId) + '" data-jump-project-cat="national">' +
            nameInner +
          "</button>";
        actionCell =
          '<button type="button" class="member-action-btn" data-jump-project="' + esc(a.projectId) + '" data-jump-project-cat="national">' + esc(recBtnLabel) + "</button>";
      } else if (a.actionType === "pub" && a.pubId) {
        nameCell =
          '<button type="button" class="' + nameBtnCls + '" data-jump-pub="' + esc(a.pubId) + '">' +
            nameInner +
          "</button>";
        actionCell =
          '<button type="button" class="member-action-btn" data-jump-pub="' + esc(a.pubId) + '">' + esc(recBtnLabel) + "</button>";
      } else if (a.actionType === "awards") {
        nameCell =
          '<button type="button" class="' + nameBtnCls + '" data-jump-awards>' +
            nameInner +
          "</button>";
        actionCell =
          '<button type="button" class="member-action-btn" data-jump-awards>' + esc(recBtnLabel) + "</button>";
      } else {
        nameCell =
          '<button type="button" class="' + nameBtnCls + '" data-jump-member="' + esc(a.id) + '">' +
            nameInner +
          "</button>";
        actionCell =
          '<button type="button" class="member-action-btn" data-jump-member="' + esc(a.id) + '">' + esc(recBtnLabel) + "</button>";
      }
      return (
        "<tr>" +
          "<td>" + nameCell + "</td>" +
          '<td><span class="role-label">' + esc(L(a.degree)) + "</span></td>" +
          '<td><span class="alumni-org-badge">' + esc(L(a.currentOrg)) + "</span></td>" +
          "<td>" + esc(L(a.focus)) + "</td>" +
          '<td class="ledger-cell--center">' + actionCell + "</td>" +
        "</tr>"
      );
    }).join("");
  }

  /* ========================================================================
     8. 보유 장비 및 자체개발 기술 (#equipment)
     ======================================================================== */
  function renderEquipCardHtml(eq) {
    var mediaClass = "equip-card__media--photo";
    if (eq.mediaStyle === "cutout") mediaClass = "equip-card__media--cutout";
    else if (eq.mediaStyle === "photo-dark") mediaClass = "equip-card__media--dark";
    else if (eq.mediaStyle === "photo-contain") mediaClass = "equip-card__media--contain";
    else if (eq.mediaStyle === "schematic") mediaClass = "equip-card__media--schematic";
    return (
      '<button type="button" class="equip-card" data-media-id="' + esc(eq.id) + '">' +
        '<div class="equip-card__media ' + mediaClass + '">' +
          '<img src="' + esc(eq.src) + '" alt="' + esc(L(eq.name)) + '" width="' + eq.width + '" height="' + eq.height + '" loading="lazy" decoding="async">' +
        "</div>" +
        '<div class="equip-card__body">' +
          '<span class="equip-card__cat">' + esc(L(eq.category)) + "</span>" +
          '<h4 class="equip-card__name">' + esc(L(eq.name)) + "</h4>" +
          '<p class="equip-card__desc">' + esc(L(eq.desc)) + "</p>" +
        "</div>" +
      "</button>"
    );
  }

  function renderFacilities() {
    var devGrid = byId("dev-grid");
    if (devGrid && D.selfDeveloped) {
      devGrid.innerHTML = D.selfDeveloped.map(renderEquipCardHtml).join("");
    }

    var envGrid = byId("env-grid");
    if (envGrid) {
      envGrid.innerHTML = D.environments.map(function (env) {
        var mediaMod = "";
        if (env.fit === "contain-dark") mediaMod = " env-card__media--dark";
        else if (env.fit === "contain") mediaMod = " env-card__media--contain";
        return (
          '<button type="button" class="env-card' + (env.featured ? " env-card--featured" : "") + '" data-media-id="' + esc(env.id) + '">' +
            '<div class="env-card__media' + mediaMod + (env.fit === "cover" ? " env-card__media--cover" : "") + '">' +
              '<img src="' + esc(env.src) + '" alt="' + esc(L(env.name)) + '" width="' + env.width + '" height="' + env.height + '" loading="lazy" decoding="async">' +
            "</div>" +
            '<div class="env-card__body">' +
              '<span class="equip-card__cat">' + esc(L(env.category)) + "</span>" +
              '<h4 class="env-card__name">' + esc(L(env.name)) + "</h4>" +
              '<p class="env-card__desc">' + esc(L(env.desc)) + "</p>" +
            "</div>" +
          "</button>"
        );
      }).join("");
    }

    var eqGrid = byId("equip-grid");
    if (eqGrid) {
      eqGrid.innerHTML = D.equipment.map(renderEquipCardHtml).join("");
    }

    var assessGrid = byId("assess-grid");
    if (assessGrid && D.assessmentEquipment) {
      assessGrid.innerHTML = D.assessmentEquipment.map(renderEquipCardHtml).join("");
    }

    var auxMount = byId("aux-tools-mount");
    if (auxMount && D.auxiliaryTools) {
      auxMount.innerHTML = D.auxiliaryTools.map(function (row) {
        return (
          '<div class="aux-tools__row">' +
            '<span class="aux-tools__label">' + esc(L(row.label)) + "</span>" +
            '<span class="aux-tools__items">' + esc(L(row.items)) + "</span>" +
          "</div>"
        );
      }).join("");
    }
  }

  /* ========================================================================
     9. 연구 성과 (#publications — 3개 밑줄 탭, 각진 필터, 3열 원장)
     ======================================================================== */
  function getFilteredMslabPubs() {
    var q = state.searchQuery.trim().toLowerCase();
    return MSLAB_PUBS.filter(function (p) {
      if (state.indexFilter !== "all" && p.index !== state.indexFilter) return false;
      if (state.yearFilter !== "all") {
        if (state.yearFilter === "2018-2021") {
          if (p.year > 2021) return false;
        } else if (String(p.year) !== state.yearFilter) {
          return false;
        }
      }
      if (state.memberFilter !== "all") {
        if (!p.memberIds || p.memberIds.indexOf(state.memberFilter) === -1) return false;
      }
      if (state.trackFilter !== "all") {
        if (!p.tracks || p.tracks.indexOf(state.trackFilter) === -1) return false;
      }
      if (q) {
        var hay = [p.title, p.titleKo || "", p.authors, p.journal, p.journalEn || "", String(p.year), p.doi || ""].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function hasActiveMslabFilters() {
    return (
      state.indexFilter !== "all" ||
      state.yearFilter !== "all" ||
      state.memberFilter !== "all" ||
      state.trackFilter !== "all" ||
      state.searchQuery.trim() !== ""
    );
  }

  function renderPubFilters() {
    var tr = t();
    var idxCounts = { all: MSLAB_PUBS.length, scie: 0, scopus: 0, kci: 0, invited: 0 };
    MSLAB_PUBS.forEach(function (p) {
      if (idxCounts[p.index] !== undefined) idxCounts[p.index]++;
    });

    var idxWrap = byId("index-filters");
    if (idxWrap) {
      idxWrap.innerHTML = ["all", "scie", "scopus", "kci", "invited"].map(function (key) {
        var active = state.indexFilter === key;
        return (
          '<button type="button" class="filter-chip' + (active ? " is-active" : "") + '" data-index-filter="' + key + '" aria-pressed="' + String(active) + '">' +
            esc(tr.indexLabels[key]) + " (" + idxCounts[key] + ")" +
          "</button>"
        );
      }).join("");
    }

    var yearSel = byId("year-select");
    if (yearSel) {
      var yearOpts = [
        { val: "all", label: tr.yearAll },
        { val: "2026", label: "2026" },
        { val: "2025", label: "2025" },
        { val: "2024", label: "2024" },
        { val: "2023", label: "2023" },
        { val: "2022", label: "2022" },
        { val: "2018-2021", label: "2018~2021" }
      ];
      yearSel.innerHTML = yearOpts.map(function (o) {
        return '<option value="' + o.val + '"' + (state.yearFilter === o.val ? " selected" : "") + ">" + esc(o.label) + "</option>";
      }).join("");
    }

    var memWrap = byId("member-filters");
    if (memWrap) {
      var chips = ['<span class="filter-label-inline">' + esc(tr.authorChipsLabel) + "</span>"];
      chips.push(
        '<button type="button" class="filter-chip' + (state.memberFilter === "all" ? " is-active" : "") + '" data-member-filter="all" aria-pressed="' + String(state.memberFilter === "all") + '">' +
          esc(tr.memberAll) +
        "</button>"
      );
      AUTHOR_CHIP_IDS.forEach(function (pid) {
        var person = findPerson(pid);
        if (!person) return;
        var active = state.memberFilter === pid;
        chips.push(
          '<button type="button" class="filter-chip' + (active ? " is-active" : "") + '" data-member-filter="' + esc(pid) + '" aria-pressed="' + String(active) + '">' +
            esc(L(person.name)) +
          "</button>"
        );
      });
      memWrap.innerHTML = chips.join("");
    }
  }

  function renderPubItem(pub) {
    var tr = t();
    var isOpen = Boolean(state.openCiteIds[pub.id]);
    var badgeLabel = tr.badgeShort[pub.index] || pub.index;
    var doiHtml = pub.doi
      ? '<a class="pub-btn pub-btn--doi" href="https://doi.org/' + esc(pub.doi) + '" target="_blank" rel="noopener noreferrer">DOI ↗</a>'
      : "";

    var citeHtml = "";
    if (isOpen) {
      citeHtml =
        '<div class="cite-box">' +
          "<div>" +
            '<div class="cite-box__head">' +
              '<span class="cite-box__label">APA 7th</span>' +
              '<button type="button" class="pub-btn" data-copy-apa="' + esc(pub.id) + '">' + esc(tr.copyApa) + "</button>" +
            "</div>" +
            '<p class="cite-box__text">' + esc(formatApa(pub)) + "</p>" +
          "</div>" +
          "<div>" +
            '<div class="cite-box__head">' +
              '<span class="cite-box__label">BibTeX</span>' +
              '<button type="button" class="pub-btn" data-copy-bib="' + esc(pub.id) + '">' + esc(tr.copyBibtex) + "</button>" +
            "</div>" +
            '<pre class="cite-box__pre">' + esc(formatBibtex(pub)) + "</pre>" +
          "</div>" +
        "</div>";
    }

    return (
      '<li class="pub-item" data-pub-id="' + esc(pub.id) + '">' +
        '<div class="pub-item__meta">' +
          '<span class="pub-year">' + esc(pub.year) + "</span>" +
          '<span class="pub-badge pub-badge--' + esc(pub.index) + '">' + esc(badgeLabel) + "</span>" +
        "</div>" +
        '<div class="pub-item__body">' +
          '<h4 class="pub-item__title">' + formatPubTitleHtml(pub) + "</h4>" +
          '<p class="pub-item__authors">' + highlightLabAuthors(pub.authors) + "</p>" +
          '<p class="pub-item__venue">' + esc(formatVenueLine(pub)) + "</p>" +
        "</div>" +
        '<div class="pub-item__actions">' +
          '<button type="button" class="pub-btn" data-toggle-cite="' + esc(pub.id) + '" aria-expanded="' + String(isOpen) + '">' + esc(isOpen ? tr.citeClose : tr.citeBtn) + "</button>" +
          doiHtml +
        "</div>" +
        citeHtml +
      "</li>"
    );
  }

  function renderMslabList() {
    var listEl = byId("mslab-pub-list");
    var emptyEl = byId("pub-empty");
    var moreBtn = byId("pub-more-btn");
    var countEl = byId("pub-result-count");
    var chipsEl = byId("active-chips");
    var resetBtn = byId("pub-reset-btn");
    if (!listEl) return;

    var tr = t();
    var matched = getFilteredMslabPubs();
    var filtered = hasActiveMslabFilters();
    var visible = (!filtered && !state.pubExpanded) ? matched.slice(0, 10) : matched;

    listEl.innerHTML = visible.map(renderPubItem).join("");
    listEl.hidden = matched.length === 0;
    if (emptyEl) emptyEl.hidden = matched.length > 0;
    if (countEl) countEl.textContent = tr.matchedStatus(visible.length, matched.length, MSLAB_PUBS.length);
    if (resetBtn) resetBtn.hidden = !filtered;

    if (chipsEl) {
      var activeChips = [];
      if (state.trackFilter !== "all") {
        var trk = findTrack(state.trackFilter);
        if (trk) {
          activeChips.push('<span class="active-chip">' + esc(tr.activeTrackPrefix) + ": " + esc(L(trk.title)) + '<button type="button" data-clear-filter="track" aria-label="Clear">×</button></span>');
        }
      }
      if (state.memberFilter !== "all") {
        var person = findPerson(state.memberFilter);
        if (person) {
          var prefix = person.isAlumni ? tr.activeAlumniPrefix : tr.activeMemberPrefix;
          activeChips.push('<span class="active-chip">' + esc(prefix) + ": " + esc(L(person.name)) + '<button type="button" data-clear-filter="member" aria-label="Clear">×</button></span>');
        }
      }
      if (state.yearFilter !== "all") {
        activeChips.push('<span class="active-chip">' + esc(tr.activeYearPrefix) + ": " + esc(state.yearFilter) + '<button type="button" data-clear-filter="year" aria-label="Clear">×</button></span>');
      }
      chipsEl.innerHTML = activeChips.join("");
    }

    if (moreBtn) {
      if (filtered || matched.length <= 10) {
        moreBtn.hidden = true;
      } else {
        moreBtn.hidden = false;
        moreBtn.textContent = state.pubExpanded
          ? tr.moreCollapse
          : tr.moreExpand(matched.length - 10);
      }
    }
  }

  function renderPriorList() {
    var listEl = byId("prior-pub-list");
    var emptyEl = byId("prior-empty");
    var countEl = byId("prior-result-count");
    if (!listEl) return;

    var q = state.priorQuery.trim().toLowerCase();
    var matched = PRIOR_PUBS.filter(function (p) {
      if (!q) return true;
      var hay = [p.title, p.titleKo || "", p.authors, p.journal, String(p.year), p.doi || ""].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    listEl.innerHTML = matched.map(renderPubItem).join("");
    listEl.hidden = matched.length === 0;
    if (emptyEl) emptyEl.hidden = matched.length > 0;
    if (countEl) countEl.textContent = t().priorMatchedStatus(matched.length, PRIOR_PUBS.length);
  }

  function renderPatentsAndAwards() {
    var mount = byId("patents-panel-mount");
    if (!mount) return;
    var tr = t();

    function renderPatItem(p) {
      var tagCls = p.group === "registered" ? "record-tag" : "record-tag record-tag--muted";
      return (
        '<li class="record-item">' +
          '<span class="record-item__period">' + esc(p.year) + "</span>" +
          "<div>" +
            '<span class="record-item__agency">' + esc(L(p.inventors)) + "</span>" +
            '<h4 class="record-item__title">' + esc(L(p.title)) + "</h4>" +
            '<p class="record-item__sub">' + esc(L(p.detail)) + "</p>" +
          "</div>" +
          '<span class="' + tagCls + '">' + esc(L(p.status)) + "</span>" +
        "</li>"
      );
    }

    var regPats = D.patents.filter(function (p) { return p.group === "registered"; });
    var filedPats = D.patents.filter(function (p) { return p.group !== "registered"; });

    var awardItems = D.awards.map(function (a) {
      return (
        '<li class="record-item">' +
          '<span class="record-item__period">' + esc(a.year) + "</span>" +
          "<div>" +
            '<span class="record-item__agency">' + esc(L(a.recipients)) + "</span>" +
            '<h4 class="record-item__title">' + esc(L(a.title)) + "</h4>" +
            '<p class="record-item__sub">' + esc(L(a.venue)) + "</p>" +
          "</div>" +
          '<span class="record-tag">' + esc(L(a.badge)) + "</span>" +
        "</li>"
      );
    }).join("");

    mount.innerHTML =
      '<div class="record-group" id="patents-group">' +
        '<h3 class="sub-label">' + esc(tr.patentsRegHeading(regPats.length)) + "</h3>" +
        '<ul class="record-list">' + regPats.map(renderPatItem).join("") + "</ul>" +
      "</div>" +
      '<div class="record-group" id="patents-filed-group">' +
        '<h3 class="sub-label">' + esc(tr.patentsFiledHeading(filedPats.length)) + "</h3>" +
        '<ul class="record-list">' + filedPats.map(renderPatItem).join("") + "</ul>" +
      "</div>" +
      '<div class="record-group" id="awards-group">' +
        '<h3 class="sub-label">' + esc(tr.awardsHeading(D.awards.length)) + "</h3>" +
        '<ul class="record-list">' + awardItems + "</ul>" +
      "</div>";
  }

  function syncPubTabsUi() {
    document.querySelectorAll("[data-pub-tab]").forEach(function (tab) {
      var isSel = tab.getAttribute("data-pub-tab") === state.pubTab;
      tab.setAttribute("aria-selected", String(isSel));
      tab.setAttribute("tabindex", isSel ? "0" : "-1");
    });
    document.querySelectorAll("[data-pub-panel]").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-pub-panel") !== state.pubTab;
    });
  }

  function setPubTab(tabKey) {
    if (tabKey === "grants") {
      jumpToProjects("all", null);
      return;
    }
    if (["mslab", "prior", "patents"].indexOf(tabKey) === -1) return;
    state.pubTab = tabKey;
    syncPubTabsUi();
  }

  /* ========================================================================
     10. 참여 안내, FAQ 및 공식 YouTube 채널 (#contact)
     ======================================================================== */
  function renderJoinTracks() {
    var mount = byId("join-tracks-mount");
    if (mount) {
      mount.innerHTML = D.joinTracks.map(function (jt) {
        return (
          '<article class="join-cell">' +
            '<span class="join-cell__cat">' + esc(L(jt.badge)) + "</span>" +
            '<h3 class="join-cell__title">' + esc(L(jt.title)) + "</h3>" +
            '<p class="join-cell__desc">' + esc(L(jt.desc)) + "</p>" +
          "</article>"
        );
      }).join("");
    }

    var gradMount = byId("grad-support-mount");
    if (gradMount && D.gradSupport) {
      var cardsHtml = D.gradSupport.items.map(function (item) {
        return (
          '<article class="grad-support-cell">' +
            '<div class="grad-support-cell__head">' +
              '<span class="grad-support-cell__num">' + esc(item.num) + "</span>" +
              '<h4 class="grad-support-cell__title">' + esc(L(item.title)) + "</h4>" +
            "</div>" +
            '<p class="grad-support-cell__desc">' + esc(L(item.desc)) + "</p>" +
          "</article>"
        );
      }).join("");
      gradMount.innerHTML =
        '<h3 class="sub-label">' + esc(L(D.gradSupport.heading)) + "</h3>" +
        '<div class="grad-support-grid">' + cardsHtml + "</div>";
    }
  }

  function renderFaq() {
    var mount = byId("faq-mount");
    if (!mount) return;
    mount.innerHTML = D.faq.map(function (item) {
      return (
        '<details class="faq-item">' +
          "<summary>" + esc(L(item.q)) + "</summary>" +
          '<div class="faq-item__body">' + esc(L(item.a)) + "</div>" +
        "</details>"
      );
    }).join("");
  }

  function renderYoutubeBlock() {
    var mount = byId("outreach-mount");
    if (!mount) return;
    var yt = D.outreach.youtube;
    var tr = t();

    var videos = yt.videos.map(function (v) {
      return (
        '<a class="yt-video-link" href="' + esc(v.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="yt-video-tag">' + esc(L(v.tag)) + "</span>" +
          '<span class="yt-video-name">' + esc(L(v.title)) + "</span>" +
          '<span class="yt-video-date">' + esc(v.date) + " ↗</span>" +
        "</a>"
      );
    }).join("");

    mount.innerHTML =
      '<div class="yt-grid">' +
        "<div>" +
          '<h3 class="yt-info__title">' + esc(L(yt.title)) + "</h3>" +
          '<a class="flat-btn flat-btn--sm" href="' + esc(yt.url) + '" target="_blank" rel="noopener noreferrer">' + esc(L(yt.cta)) + " (" + esc(yt.handle) + ") ↗</a>" +
        "</div>" +
        "<div>" +
          '<h4 class="yt-videos__title">' + esc(tr.ytFeaturedHeading) + "</h4>" +
          '<div class="yt-video-list">' + videos + "</div>" +
        "</div>" +
      "</div>";
  }

  /* ========================================================================
     11. 네이티브 <dialog> 1: 연구 분야 상세 드로어 (0px 각진 패널 + 연관 프로젝트)
     ======================================================================== */
  function openTrackDrawer(trackId, triggerEl) {
    var trk = findTrack(trackId);
    var dialog = byId("track-drawer");
    var shell = byId("drawer-shell");
    if (!trk || !dialog || !shell) return;

    if (!dialog.open) {
      lastDrawerTrigger = triggerEl || document.activeElement;
    }
    state.currentDrawerTrackId = trackId;
    var tr = t();

    var easyPointsHtml = (trk.easyPoints || []).map(function (pt) {
      return "<li>" + esc(L(pt)) + "</li>";
    }).join("");

    var galleryHtml = (trk.gallery || []).map(function (g) {
      var darkCls = (g.bg === "#0a1019" || g.bg === "#0f1724") ? " drawer__figure-frame--dark" : "";
      return (
        '<figure class="drawer__gal-item">' +
          '<button type="button" class="drawer__figure-btn" data-drawer-equip="' + esc(g.mediaId) + '">' +
            '<div class="drawer__figure-frame drawer__figure-frame--sm' + darkCls + '">' +
              '<img class="drawer__figure-img" src="' + esc(g.src) + '" alt="' + esc(L(g.caption)) + '" width="' + g.width + '" height="' + g.height + '" decoding="async">' +
            "</div>" +
          "</button>" +
          '<figcaption class="drawer__figure-cap">' + esc(L(g.caption)) + "</figcaption>" +
        "</figure>"
      );
    }).join("");

    var featuredCardsHtml = (trk.featuredPapers || []).map(function (fp) {
      var pub = findPub(fp.pubId);
      if (!pub) return "";
      var badgeText = tr.badgeShort[pub.index] || L(fp.badge);
      var badgeCls = "fp-card__badge";
      if (pub.index === "scopus") badgeCls += " fp-card__badge--scopus";
      else if (pub.index === "kci") badgeCls += " fp-card__badge--kci";
      var doiBtn = pub.doi
        ? '<a class="flat-btn flat-btn--sm" href="https://doi.org/' + esc(pub.doi) + '" target="_blank" rel="noopener noreferrer">DOI 원문 보기 ↗</a>'
        : "";
      var figHtml = fp.figure
        ? '<div class="fp-card__media"><img src="' + esc(fp.figure) + '" alt="' + esc(pub.title) + '" loading="lazy" decoding="async"></div>'
        : "";
      return (
        '<article class="fp-card' + (fp.figure ? " fp-card--with-media" : "") + '">' +
          figHtml +
          '<div class="fp-card__body">' +
            '<div class="fp-card__meta">' +
              '<span class="' + badgeCls + '">' + esc(badgeText) + "</span>" +
              '<span class="fp-card__journal">' + esc(formatJournal(pub)) + " (" + esc(pub.year) + ")</span>" +
            "</div>" +
            '<h5 class="fp-card__title">' + formatPubTitleHtml(pub) + "</h5>" +
            '<p class="fp-card__summary">' + esc(L(fp.plainSummary)) + "</p>" +
            '<div class="fp-card__foot">' +
              '<span class="fp-card__authors">' + esc(pub.authors) + "</span>" +
              doiBtn +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    var equipHtml = (trk.equipmentIds || []).map(function (eqId) {
      var m = findMedia(eqId);
      if (!m) return "";
      return '<button type="button" class="flat-btn flat-btn--sm" data-drawer-equip="' + esc(eqId) + '">' + esc(L(m.name)) + "</button>";
    }).join("");

    var projectsHtml = "";
    if (trk.projectIds && trk.projectIds.length) {
      var projChips = trk.projectIds.map(function (pid) {
        var pr = findProject(pid);
        if (!pr) return "";
        var shortTitle = L(pr.title);
        if (shortTitle.length > 36) shortTitle = shortTitle.slice(0, 36) + "...";
        return '<button type="button" class="flat-btn flat-btn--sm" data-drawer-project="' + esc(pid) + '">' + esc(shortTitle) + " →</button>";
      }).join("");
      if (projChips) {
        projectsHtml =
          '<div class="drawer__sec">' +
            '<h4 class="drawer__sec-title">' + esc(tr.drawerSectionProjects) + "</h4>" +
            '<div class="drawer__chip-list">' + projChips + "</div>" +
          "</div>";
      }
    }

    shell.innerHTML =
      '<div class="drawer__head">' +
        "<div>" +
          '<h3 class="drawer__title" id="drawer-title">' + esc(L(trk.title)) + "</h3>" +
          '<p class="drawer__en ko-sub-en">' + esc(trk.enSubtitle) + "</p>" +
        "</div>" +
        '<button type="button" class="dialog-close" data-close-drawer aria-label="' + esc(tr.drawerClose) + '">×</button>' +
      "</div>" +
      '<div class="drawer__body">' +
        '<div class="drawer__sec">' +
          '<p class="drawer__protocol">' + esc(L(trk.desc)) + "</p>" +
          '<ul class="drawer__easy-list">' + easyPointsHtml + "</ul>" +
        "</div>" +
        '<div class="drawer__sec">' +
          '<h4 class="drawer__sec-title">' + esc(tr.drawerSectionGallery) + "</h4>" +
          '<div class="drawer__gal-grid' + ((trk.gallery && trk.gallery.length === 4) ? " drawer__gal-grid--4" : "") + '">' + galleryHtml + "</div>" +
        "</div>" +
        '<div class="drawer__sec">' +
          '<h4 class="drawer__sec-title">' + esc(tr.drawerSectionFeaturedPapers) + "</h4>" +
          '<div class="fp-stack">' + featuredCardsHtml + "</div>" +
        "</div>" +
        '<div class="drawer__sec">' +
          '<h4 class="drawer__sec-title">' + esc(tr.drawerSectionEquip) + "</h4>" +
          '<div class="drawer__chip-list">' + equipHtml + "</div>" +
        "</div>" +
        projectsHtml +
      "</div>" +
      '<div class="drawer__foot">' +
        '<button type="button" class="flat-btn flat-btn--primary" data-drawer-filter-pub="' + esc(trk.id) + '">' + esc(tr.drawerCtaAll) + " →</button>" +
      "</div>";

    if (!dialog.open) dialog.showModal();
  }

  /* ========================================================================
     12. 네이티브 <dialog> 2: 순백 라이트박스 (15종 썸네일 즉시 로드 + 포커스 복원)
     ======================================================================== */
  function openLightbox(mediaId, triggerEl) {
    var item = findMedia(mediaId);
    var dialog = byId("media-lightbox");
    var shell = byId("lightbox-shell");
    if (!item || !dialog || !shell) return;

    if (!dialog.open) {
      lastLightboxTrigger = triggerEl || document.activeElement;
    }
    state.currentMediaId = mediaId;
    var tr = t();
    var idx = MEDIA_ITEMS.indexOf(item);
    var prevId = MEDIA_ITEMS[(idx - 1 + MEDIA_ITEMS.length) % MEDIA_ITEMS.length].id;
    var nextId = MEDIA_ITEMS[(idx + 1) % MEDIA_ITEMS.length].id;

    var stageClass = "lightbox__stage";
    if (item.fit === "contain-dark") stageClass += " lightbox__stage--dark";
    if (item.fit === "cutout") stageClass += " lightbox__stage--cutout";

    var specsHtml = (item.specs || []).map(function (sp) {
      return '<div class="lightbox__spec-row"><dt>' + esc(L(sp.k)) + "</dt><dd>" + esc(L(sp.v)) + "</dd></div>";
    }).join("");

    var tracksHtml = "";
    if (item.tracks && item.tracks.length) {
      var chips = item.tracks.map(function (tid) {
        var tk = findTrack(tid);
        return tk ? ('<button type="button" class="flat-btn flat-btn--sm" data-lb-pub-track="' + esc(tid) + '">' + esc(L(tk.title)) + "</button>") : "";
      }).join("");
      tracksHtml =
        '<div class="lightbox__tracks">' +
          '<span class="lightbox__tracks-label">' + esc(tr.lightboxTracks) + "</span>" +
          '<div class="drawer__chip-list">' + chips + "</div>" +
          '<button type="button" class="flat-btn flat-btn--primary flat-btn--sm" data-lb-pub-track="' + esc(item.tracks[0]) + '">' + esc(tr.lightboxSeePubs) + " →</button>" +
        "</div>";
    }

    var filmstripHtml = MEDIA_ITEMS.map(function (m) {
      var active = m.id === mediaId;
      var cutCls = (m.fit === "cutout" || m.fit === "contain") ? " lb-thumb--cutout" : "";
      return (
        '<button type="button" class="lb-thumb' + cutCls + (active ? " is-active" : "") + '" data-lb-goto="' + esc(m.id) + '" aria-label="' + esc(L(m.name)) + '">' +
          '<img src="' + esc(m.src) + '" alt="' + esc(L(m.name)) + '" decoding="async">' +
        "</button>"
      );
    }).join("");

    shell.innerHTML =
      '<div class="lightbox__head">' +
        "<div>" +
          '<span class="lightbox__cat">' + esc(L(item.category)) + " (" + (idx + 1) + "/" + MEDIA_ITEMS.length + ")</span>" +
          '<h3 class="lightbox__title" id="lightbox-title">' + esc(L(item.name)) + "</h3>" +
        "</div>" +
        '<div class="lightbox__nav">' +
          '<button type="button" class="dialog-close" data-lb-goto="' + esc(prevId) + '" aria-label="' + esc(tr.lightboxPrev) + '">‹</button>' +
          '<button type="button" class="dialog-close" data-lb-goto="' + esc(nextId) + '" aria-label="' + esc(tr.lightboxNext) + '">›</button>' +
          '<button type="button" class="dialog-close" data-close-lightbox aria-label="' + esc(tr.drawerClose) + '">×</button>' +
        "</div>" +
      "</div>" +
      '<div class="lightbox__body">' +
        '<div class="' + stageClass + '">' +
          '<img src="' + esc(item.src) + '" alt="' + esc(L(item.name)) + '" width="' + item.width + '" height="' + item.height + '">' +
        "</div>" +
        '<div class="lightbox__info">' +
          '<p class="lightbox__desc">' + esc(L(item.desc)) + "</p>" +
          '<dl class="lightbox__specs">' + specsHtml + "</dl>" +
          tracksHtml +
        "</div>" +
      "</div>" +
      '<div class="lightbox__strip" id="lightbox-strip">' + filmstripHtml + "</div>";

    if (!dialog.open) dialog.showModal();
    var activeThumb = shell.querySelector(".lb-thumb.is-active");
    if (activeThumb && activeThumb.scrollIntoView) {
      activeThumb.scrollIntoView({ inline: "nearest", block: "nearest" });
    }
  }

  /* ========================================================================
     13. 내비게이션 점프, 구버전 해시 호환 및 6섹션 스크롤 스파이
     ======================================================================== */
  function scrollToEl(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
  }

  function scrollToSection(id) {
    scrollToEl(byId(id));
  }

  function resetMslabFilters() {
    state.indexFilter = "all";
    state.yearFilter = "all";
    state.memberFilter = "all";
    state.trackFilter = "all";
    state.searchQuery = "";
    state.pubExpanded = false;
    var sEl = byId("pub-search");
    if (sEl) sEl.value = "";
  }

  function jumpToProjects(cat, projectId) {
    state.projCat = (cat && PROJ_CAT_ORDER.indexOf(cat) !== -1) ? cat : "all";
    state.projOngoingOnly = false;
    state.highlightedProjectId = projectId || null;
    renderProjects();
    if (projectId) {
      var row = document.querySelector('li[data-project-id="' + projectId + '"]');
      if (row) {
        scrollToEl(row);
        return;
      }
    }
    scrollToSection("projects");
  }

  function jumpToMemberPubs(memberId) {
    resetMslabFilters();
    state.memberFilter = memberId;
    setPubTab("mslab");
    renderPubFilters();
    renderMslabList();
    scrollToSection("publications");
  }

  function jumpToTrackPubs(trackId) {
    resetMslabFilters();
    state.trackFilter = trackId;
    setPubTab("mslab");
    renderPubFilters();
    renderMslabList();
    scrollToSection("publications");
  }

  function jumpToSpecificPub(pubId) {
    var pub = findPub(pubId);
    if (!pub) return;
    resetMslabFilters();
    state.pubExpanded = true;
    state.openCiteIds[pubId] = true;
    setPubTab(pub.era === "prior" ? "prior" : "mslab");
    renderPubFilters();
    renderMslabList();
    renderPriorList();
    var row = document.querySelector('li[data-pub-id="' + pubId + '"]');
    if (row) scrollToEl(row);
    else scrollToSection("publications");
  }

  function jumpToAwardsSection(targetGroupId) {
    setPubTab("patents");
    var grp = byId(targetGroupId || "awards-group");
    if (grp) scrollToEl(grp);
    else scrollToSection("publications");
  }

  function executeNewsAction(n) {
    if (!n.action) {
      if (n.link && n.link.charAt(0) === "#") scrollToSection(n.link.slice(1));
      return;
    }
    if (n.action.type === "openProjects") {
      jumpToProjects(n.action.cat || "all", n.action.projectId || null);
    } else if (n.action.type === "openTab") {
      if (n.action.value === "grants") {
        jumpToProjects("all", null);
      } else {
        setPubTab(n.action.value);
        scrollToSection("publications");
      }
    } else if (n.action.type === "filterYear") {
      resetMslabFilters();
      state.yearFilter = n.action.value;
      setPubTab("mslab");
      renderPubFilters();
      renderMslabList();
      scrollToSection("publications");
    }
  }

  function handleCompatHash() {
    var raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw || raw.indexOf("=") === -1) return;
    var parts = raw.split("&");
    var map = {};
    parts.forEach(function (kv) {
      var eq = kv.indexOf("=");
      if (eq !== -1) {
        map[decodeURIComponent(kv.slice(0, eq))] = decodeURIComponent(kv.slice(eq + 1));
      }
    });
    if (map.pub === "grants") {
      jumpToProjects("all", null);
    } else if (map.project) {
      var pr = findProject(map.project);
      jumpToProjects("all", pr ? pr.id : null);
    } else if (map.pub && ["mslab", "prior", "patents"].indexOf(map.pub) !== -1) {
      setPubTab(map.pub);
      scrollToSection("publications");
    }
  }

  function initScrollSpy() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
    var sections = navLinks.map(function (a) {
      return { link: a, el: byId(a.getAttribute("href").slice(1)) };
    }).filter(function (s) { return Boolean(s.el); });

    var ticking = false;
    function updateActiveNav() {
      ticking = false;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      if (scrollY < 160) {
        navLinks.forEach(function (a) { a.classList.remove("is-active"); });
        return;
      }
      var threshold = scrollY + 140;
      var activeLink = null;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].el.offsetTop <= threshold) {
          activeLink = sections[i].link;
        }
      }
      if (sections.length && (window.innerHeight + scrollY) >= (document.documentElement.scrollHeight - 24)) {
        activeLink = sections[sections.length - 1].link;
      }
      navLinks.forEach(function (a) {
        a.classList.toggle("is-active", a === activeLink);
      });
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveNav);
      }
    }, { passive: true });
    updateActiveNav();
  }

  /* ========================================================================
     14. 전체 렌더 및 이벤트 바인딩
     ======================================================================== */
  function renderAll() {
    syncStaticLanguageDom();
    updateDynamicCounts();
    renderHeroCarousel();
    renderNews();
    renderResearchTracks();
    renderProjects();
    renderPi();
    renderMembers();
    renderUndergrads();
    renderAlumni();
    renderFacilities();
    renderPubFilters();
    renderMslabList();
    renderPriorList();
    renderPatentsAndAwards();
    syncPubTabsUi();
    renderJoinTracks();
    renderFaq();
    renderYoutubeBlock();
  }

  function closeMobileNav() {
    var nav = byId("site-nav");
    var toggle = byId("nav-toggle");
    var backdrop = byId("nav-backdrop");
    if (nav) nav.classList.remove("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    if (backdrop) backdrop.hidden = true;
  }

  function bindEvents() {
    var navToggle = byId("nav-toggle");
    var navBackdrop = byId("nav-backdrop");
    var siteNav = byId("site-nav");
    if (navToggle && siteNav) {
      navToggle.addEventListener("click", function () {
        var open = siteNav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(open));
        if (navBackdrop) navBackdrop.hidden = !open;
      });
    }
    if (navBackdrop) navBackdrop.addEventListener("click", closeMobileNav);
    if (siteNav) {
      siteNav.addEventListener("click", function (e) {
        if (e.target.closest("a")) closeMobileNav();
      });
    }

    var ongoingToggle = byId("proj-ongoing-toggle");
    if (ongoingToggle) {
      ongoingToggle.addEventListener("change", function () {
        state.projOngoingOnly = ongoingToggle.checked;
        state.highlightedProjectId = null;
        renderProjects();
      });
    }

    var yearSel = byId("year-select");
    if (yearSel) {
      yearSel.addEventListener("change", function () {
        state.yearFilter = yearSel.value;
        renderMslabList();
      });
    }
    var pubSearch = byId("pub-search");
    if (pubSearch) {
      pubSearch.addEventListener("input", function () {
        state.searchQuery = pubSearch.value;
        renderMslabList();
      });
    }
    var priorSearch = byId("prior-search");
    if (priorSearch) {
      priorSearch.addEventListener("input", function () {
        state.priorQuery = priorSearch.value;
        renderPriorList();
      });
    }

    document.addEventListener("keydown", function (e) {
      var lbDialog = byId("media-lightbox");
      if (lbDialog && lbDialog.open && state.currentMediaId) {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          var cur = findMedia(state.currentMediaId);
          var idx = MEDIA_ITEMS.indexOf(cur);
          var step = e.key === "ArrowRight" ? 1 : -1;
          var next = MEDIA_ITEMS[(idx + step + MEDIA_ITEMS.length) % MEDIA_ITEMS.length];
          if (next) openLightbox(next.id);
        }
      }
    });

    var drawerDlg = byId("track-drawer");
    var lbDlg = byId("media-lightbox");
    if (drawerDlg) {
      drawerDlg.addEventListener("click", function (e) {
        if (e.target === drawerDlg) drawerDlg.close();
      });
      drawerDlg.addEventListener("close", function () {
        var toastEl = byId("toast");
        if (toastEl && toastEl.parentNode === drawerDlg) document.body.appendChild(toastEl);
        if (!suppressFocusRestore && lastDrawerTrigger && typeof lastDrawerTrigger.focus === "function") {
          lastDrawerTrigger.focus();
        }
        suppressFocusRestore = false;
      });
    }
    if (lbDlg) {
      lbDlg.addEventListener("click", function (e) {
        if (e.target === lbDlg) lbDlg.close();
      });
      lbDlg.addEventListener("close", function () {
        var toastEl = byId("toast");
        if (toastEl && toastEl.parentNode === lbDlg) document.body.appendChild(toastEl);
        if (!suppressFocusRestore && lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
          lastLightboxTrigger.focus();
        }
        suppressFocusRestore = false;
      });
    }

    /* 프로젝트 & 연구 성과 탭 화살표 키 접근성 */
    var projTabList = byId("proj-tabs");
    if (projTabList) {
      projTabList.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        var tabs = Array.prototype.slice.call(projTabList.querySelectorAll("[data-proj-cat]"));
        var idx = tabs.indexOf(document.activeElement);
        if (idx === -1) return;
        e.preventDefault();
        var next = tabs[(idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        state.projCat = next.getAttribute("data-proj-cat");
        state.highlightedProjectId = null;
        renderProjects();
        var updated = projTabList.querySelector('[data-proj-cat="' + state.projCat + '"]');
        if (updated) updated.focus();
      });
    }

    var pubTabList = document.querySelector(".pub-tabs");
    if (pubTabList) {
      pubTabList.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        var tabs = Array.prototype.slice.call(pubTabList.querySelectorAll("[data-pub-tab]"));
        var idx = tabs.indexOf(document.activeElement);
        if (idx === -1) return;
        e.preventDefault();
        var next = tabs[(idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        setPubTab(next.getAttribute("data-pub-tab"));
      });
    }

    window.addEventListener("hashchange", handleCompatHash);

    /* 중앙 클릭 위임 */
    document.addEventListener("click", function (e) {
      var langBtn = e.target.closest(".lang-switch button[data-lang]");
      if (langBtn) {
        var nextLang = langBtn.getAttribute("data-lang");
        if (nextLang && nextLang !== state.lang) {
          state.lang = nextLang;
          renderAll();
          if (drawerDlg && drawerDlg.open && state.currentDrawerTrackId) {
            openTrackDrawer(state.currentDrawerTrackId);
          }
          if (lbDlg && lbDlg.open && state.currentMediaId) {
            openLightbox(state.currentMediaId);
          }
        }
        return;
      }

      if (e.target.closest("[data-print-page]")) {
        window.print();
        return;
      }

      if (e.target.closest("#copy-email-btn")) {
        copyText(D.site.email, t().copiedEmail);
        return;
      }

      var statTab = e.target.closest("[data-stat-tab]");
      if (statTab) {
        setPubTab(statTab.getAttribute("data-stat-tab"));
        return;
      }

      if (e.target.closest("#hero-prev-btn")) {
        stepHeroCarousel(-1);
        startHeroAutoSlide();
        return;
      }

      if (e.target.closest("#hero-next-btn")) {
        stepHeroCarousel(1);
        startHeroAutoSlide();
        return;
      }

      if (e.target.closest("#hero-pause-btn")) {
        state.heroPaused = !state.heroPaused;
        updateHeroCaptionAndCounter();
        if (state.heroPaused) stopHeroAutoSlide();
        else startHeroAutoSlide();
        return;
      }

      var mediaTrigger = e.target.closest("[data-media-id]");
      if (mediaTrigger) {
        openLightbox(mediaTrigger.getAttribute("data-media-id"), mediaTrigger);
        return;
      }

      if (e.target.closest("#news-toggle")) {
        state.newsExpanded = !state.newsExpanded;
        renderNews();
        return;
      }

      var newsBtn = e.target.closest("[data-news-id]");
      if (newsBtn) {
        var nid = newsBtn.getAttribute("data-news-id");
        for (var i = 0; i < D.news.length; i++) {
          if (D.news[i].id === nid) {
            executeNewsAction(D.news[i]);
            break;
          }
        }
        return;
      }

      var projCatBtn = e.target.closest("[data-proj-cat]");
      if (projCatBtn) {
        state.projCat = projCatBtn.getAttribute("data-proj-cat");
        state.highlightedProjectId = null;
        renderProjects();
        return;
      }

      var openTrack = e.target.closest("[data-open-track]");
      if (openTrack) {
        openTrackDrawer(openTrack.getAttribute("data-open-track"), openTrack);
        return;
      }

      var jumpMem = e.target.closest("[data-jump-member]");
      if (jumpMem) {
        jumpToMemberPubs(jumpMem.getAttribute("data-jump-member"));
        return;
      }

      var jumpProj = e.target.closest("[data-jump-project]");
      if (jumpProj) {
        var pid = jumpProj.getAttribute("data-jump-project");
        var pcat = jumpProj.getAttribute("data-jump-project-cat") || "all";
        jumpToProjects(pcat, pid);
        return;
      }

      if (e.target.closest("[data-jump-awards]")) {
        jumpToAwardsSection("awards-group");
        return;
      }

      if (e.target.closest("[data-jump-patents]")) {
        jumpToAwardsSection("patents-group");
        return;
      }

      var jumpPub = e.target.closest("[data-jump-pub]");
      if (jumpPub) {
        jumpToSpecificPub(jumpPub.getAttribute("data-jump-pub"));
        return;
      }

      var pubTab = e.target.closest("[data-pub-tab]");
      if (pubTab) {
        setPubTab(pubTab.getAttribute("data-pub-tab"));
        return;
      }

      var idxFilter = e.target.closest("[data-index-filter]");
      if (idxFilter) {
        state.indexFilter = idxFilter.getAttribute("data-index-filter");
        renderPubFilters();
        renderMslabList();
        return;
      }

      var memFilter = e.target.closest("[data-member-filter]");
      if (memFilter) {
        state.memberFilter = memFilter.getAttribute("data-member-filter");
        renderPubFilters();
        renderMslabList();
        return;
      }

      var clrFilter = e.target.closest("[data-clear-filter]");
      if (clrFilter) {
        var which = clrFilter.getAttribute("data-clear-filter");
        if (which === "track") state.trackFilter = "all";
        if (which === "member") state.memberFilter = "all";
        if (which === "year") state.yearFilter = "all";
        renderPubFilters();
        renderMslabList();
        return;
      }

      if (e.target.closest("#pub-reset-btn")) {
        resetMslabFilters();
        renderPubFilters();
        renderMslabList();
        return;
      }

      if (e.target.closest("#pub-more-btn")) {
        state.pubExpanded = !state.pubExpanded;
        renderMslabList();
        return;
      }

      var citeToggle = e.target.closest("[data-toggle-cite]");
      if (citeToggle) {
        var cid = citeToggle.getAttribute("data-toggle-cite");
        state.openCiteIds[cid] = !state.openCiteIds[cid];
        if (state.pubTab === "mslab") renderMslabList();
        else renderPriorList();
        return;
      }

      var copyApa = e.target.closest("[data-copy-apa]");
      if (copyApa) {
        var pubA = findPub(copyApa.getAttribute("data-copy-apa"));
        if (pubA) copyText(formatApa(pubA), t().copiedApa);
        return;
      }

      var copyBib = e.target.closest("[data-copy-bib]");
      if (copyBib) {
        var pubB = findPub(copyBib.getAttribute("data-copy-bib"));
        if (pubB) copyText(formatBibtex(pubB), t().copiedBibtex);
        return;
      }

      /* 드로어 및 라이트박스 내부 액션 */
      if (e.target.closest("[data-close-drawer]")) {
        if (drawerDlg) drawerDlg.close();
        return;
      }
      var drawerEq = e.target.closest("[data-drawer-equip]");
      if (drawerEq) {
        var eqId = drawerEq.getAttribute("data-drawer-equip");
        var origTrigger = lastDrawerTrigger;
        suppressFocusRestore = true;
        if (drawerDlg) drawerDlg.close();
        openLightbox(eqId, origTrigger);
        return;
      }
      var drawerProj = e.target.closest("[data-drawer-project]");
      if (drawerProj) {
        var prId = drawerProj.getAttribute("data-drawer-project");
        suppressFocusRestore = true;
        if (drawerDlg) drawerDlg.close();
        jumpToProjects("all", prId);
        return;
      }
      var drawerPub = e.target.closest("[data-drawer-filter-pub]");
      if (drawerPub) {
        suppressFocusRestore = true;
        if (drawerDlg) drawerDlg.close();
        jumpToTrackPubs(drawerPub.getAttribute("data-drawer-filter-pub"));
        return;
      }

      if (e.target.closest("[data-close-lightbox]")) {
        if (lbDlg) lbDlg.close();
        return;
      }
      var lbGoto = e.target.closest("[data-lb-goto]");
      if (lbGoto) {
        openLightbox(lbGoto.getAttribute("data-lb-goto"));
        return;
      }
      var lbPubTrack = e.target.closest("[data-lb-pub-track]");
      if (lbPubTrack) {
        suppressFocusRestore = true;
        if (lbDlg) lbDlg.close();
        jumpToTrackPubs(lbPubTrack.getAttribute("data-lb-pub-track"));
      }
    });
  }

  /* ========================================================================
     15. 초기화
     ======================================================================== */
  function init() {
    var search = window.location.search || "";
    if (/[?&]lang=en(?:&|$)/i.test(search)) {
      state.lang = "en";
    }
    renderAll();
    bindEvents();
    initHeroCarouselEvents();
    initScrollSpy();
    handleCompatHash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
