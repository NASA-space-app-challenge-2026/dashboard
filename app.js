// History API 라우팅 SPA: /awards (기본, / 로 들어오면 이 주소로 옮긴다), /bookmarks, /bookmarks/teams/<팀>, /challenges, /stats, /challenges/<slug>/<page>, /challenges/<slug>/teams/<팀>, /regions, /regions/<소문자-하이픈 이름>, /regions/<이름>/teams/<팀>, /teams/<팀> (예전 주소), /about
const BASE = "https://www.spaceappschallenge.org";
const PAGE_SIZE = 20;
const REPO_URL = "https://github.com/NASA-space-app-challenge-2026/dashboard";
// 앱에 쓰인 남의 저작물과 라이선스 (푸터에 표시). 새로 쓰면 여기에 추가한다.
const LICENSES = [
  { name: "live2d-widget 3.1.4", by: "xiazeyu", url: "https://github.com/xiazeyu/live2d-widget.js", license: "GPL 2.0", licenseUrl: "https://www.gnu.org/licenses/old-licenses/gpl-2.0.html" },
  { name: "Live2D Cubism 2 Core", by: "Live2D Inc.", url: "https://www.live2d.com", license: "Live2D Proprietary Software License", licenseUrl: "https://www.live2d.com/eula/live2d-proprietary-software-license-agreement_en.html" },
  { name: "Hijiki (Tororo & Hijiki)", by: "Live2D Inc.", url: "https://www.live2d.com/en/learn/sample/", license: "Live2D Free Material License, Cubism Sample Data Terms", licenseUrl: "https://www.live2d.com/eula/live2d-sample-model-terms_en.html" },
  { name: "Cat Meow Sound", by: "Josh W. Comeau", url: "https://github.com/joshwcomeau/use-sound", license: "MIT", licenseUrl: "https://opensource.org/license/mit" },
];
const Nav = Object.freeze({ AWARDS: "awards", CHALLENGES: "challenges", STATS: "stats", REGIONS: "regions", BOOKMARKS: "bookmarks", ABOUT: "about", LICENSE: "license" });
const Lang = Object.freeze({ KO: "ko", EN: "en" });
// 통계 탭 Global Nominees 분포 표의 묶음 기준. 값은 팀 필드 이름이자 탭 라벨 키(L.challenge, L.country, L.region)다.
const NomBy = Object.freeze({ CHALLENGE: "challenge", COUNTRY: "country", REGION: "region" });
const LANG_KEY = "lang";
const STRINGS = {
  [Lang.KO]: {
    langToggle: "EN", langShort: "EN", searchLabel: "검색", gsPh: "챌린지, 팀, 지역, 국가 이름으로 검색", searchChallenges: "챌린지", searchRegions: "지역", searchTeams: "팀", searchEmpty: "검색 결과가 없습니다.", footer: "NASA 또는 NASA Space Apps Challenge 주최 측과 무관한 비공식 통계 페이지입니다.", navAwards: "어워드", navChallenges: "챌린지", navStats: "통계", navRegions: "지역", navBookmarks: "북마크", navAbout: "소개", menu: "메뉴",
    aboutTitle: "NASA Space Apps Challenge 소개",
    aboutBody: [
      "NASA Space Apps Challenge는 NASA가 매년 개최하는 세계 최대 규모의 국제 해커톤입니다. 누구나 팀을 이뤄 참가할 수 있으며, NASA가 공개한 우주·지구 관측 데이터를 활용해 실제 문제를 해결하는 프로젝트를 만듭니다.",
      "참가 팀은 주최 측이 제시한 여러 챌린지 중 하나를 골라 정해진 기간 동안 아이디어를 구현하고, 결과물을 제출합니다. 전 세계 각 지역에서 오프라인 행사와 온라인 행사가 함께 열립니다."
    ],
    aboutOfficial: "공식 사이트 바로가기 ↗",
    aboutNoticeTitle: "안내",
    aboutNotice: "이 페이지는 NASA 또는 NASA Space Apps Challenge 주최 측이 운영하는 공식 페이지가 아닙니다. 공식 사이트에 공개된 정보를 바탕으로 만든 비공식 통계 페이지이며, 정확한 최신 정보는 반드시 공식 사이트에서 확인하세요. 최종적으로 제출되지 않은 팀 정보는 통계에서 제외했습니다.",
    aboutReportTitle: "정보 수정 제안",
    aboutReport: "잘못되었거나 누락된 정보를 발견하셨다면 아래 GitHub 저장소에 이슈 또는 PR로 알려주세요. 확인 후 반영하겠습니다.", repoLink: "GitHub 저장소 ↗",
    challengesTitle: "챌린지별 제출 팀", challenge: "챌린지",
    badge: (teams, members) => `${teams}팀 · ${members}명`,
    back: "← 챌린지", notFound: "존재하지 않는 챌린지입니다.",
    detailLead: (teams, members) => `제출 팀 ${teams}팀 · 총 ${members}명`,
    official: "공식 챌린지 페이지 ↗", noTeams: "제출한 팀이 없습니다.", teamSearchPh: "팀 또는 지역 검색", challengeSearchPh: "팀 검색", clearRegion: "지역 필터 해제", clickRegionHint: "눌러서 이 지역만 보기", noTeamMatch: "조건에 맞는 팀이 없습니다.",
    teamPage: "팀 소개", teamNotFound: "존재하지 않는 팀입니다.", officialTeam: "공식 팀 페이지 ↗", linksTitle: "링크", introTitle: "팀 소개 글", teamOwner: "팀 소유자", projectSummary: "프로젝트 요약", challengeDetails: "챌린지 상세", challengeResources: "리소스", difficulty: "난이도", subjects: "분야", projectDetails: "프로젝트 상세", dataRefs: "사용한 데이터", zoom: "확대", openNew: "새 탭에서 열기", unzoom: "축소", showTranslated: "한국어로 번역", showOriginal: "자동 번역됨 · 원문 보기", projectRefs: "참고 자료 · 라이브러리", noIntro: "등록된 소개 글이 없습니다.", demo: "데모", project: "프로젝트", source: "소스",
    team: "팀명", projectName: "프로젝트명", region: "지역", members: "팀원 수", country: "국가", teamsReg: "등록 팀", teamsSub: "제출 팀", rate: "제출률", no: "번호",
    prev: "이전", next: "다음", prevTeam: "이전 팀", nextTeam: "다음 팀", teamList: "목록", teamPager: "팀 이동",
    stats: "2026 통계",
    cardTotal: "전체 등록 팀", cardSubmitted: "최종 제출 팀", cardRate: pct => `제출률 ${pct}%`,
    cardPeople: "제출 팀 인원", cardAvg: avg => `팀당 평균 ${avg}명`,
    cardRegions: "지역 수", cardCountries: "참가 국가 수", cardChallenges: "챌린지 수",
    distTitle: "팀원 수 분포", distSub: "제출 팀 기준", byChallengeSub: "팀 수 많은 순",
    teamsTitle: "팀 목록", teamListSub: (count, size) => `${count}개 팀 · ${size}개씩`,
    regionsTitle: "지역별 현황", searchPh: "지역 또는 국가 검색 (예: Seoul)",
    regionsSub: (count, size) => `${count}개 지역 · 열 제목을 누르면 정렬 · ${size}개씩`,
    unitPeople: k => `${k}명`, unitTeams: v => `${v}팀`,
    regionBack: "← 지역 목록", regionNotFound: "존재하지 않는 지역입니다.", regionsLead: (regions, countries) => `제출 팀 기준으로 ${regions}개 지역, ${countries}개 국가가 참가했습니다`, challengesLead: (challenges, teams) => `전체 ${challenges}개 챌린지에 ${teams}팀이 제출했습니다`,
    regionChallengesTitle: "챌린지별 제출 팀", expandAll: "모두 펼치기", collapseAll: "모두 접기", noRegionTeams: "이 지역에서 제출한 팀이 없습니다.",
    tierNominee: "Global Nominee", nomineesTitle: "Global Nominees", nomineesLead: teams => `각 지역·유니버설 행사 심사위원이 글로벌 심사에 올린 ${teams}팀입니다`, officialAward: "공식 Global Nominees 페이지 ↗", clearChallenge: "챌린지 필터 해제", clickChallengeHint: "눌러서 이 챌린지만 보기", nomineesSearchPh: "팀, 챌린지, 지역, 국가 검색",
    nomStatTitle: "Global Nominees 분포", nomStatSub: count => `${count}개 · 열 제목을 누르면 정렬`, nomCol: "Nominees", nomRateCol: "Nominee 비율",
    nomStatSearchPh: { [NomBy.CHALLENGE]: "챌린지 검색", [NomBy.COUNTRY]: "국가 검색", [NomBy.REGION]: "지역 또는 국가 검색" },
    nomShare: pct => `제출 팀의 ${pct}%`, cardNomRegions: "Nominee 배출 지역", cardNomCountries: "Nominee 배출 국가", nomOf: total => `전체 ${total}곳 중`,
    bookmark: "북마크", bookmarkAdd: "북마크에 추가", bookmarkRemove: "북마크에서 빼기", bookmarkAdded: "북마크 추가", bookmarkRemoved: "북마크 해제", bookmarksLead: teams => `이 브라우저에 북마크한 ${teams}팀입니다`, noBookmarks: "북마크한 팀이 없습니다. 팀 상세 페이지에서 팀을 북마크할 수 있습니다.",
    scheduleTitle: "향후 일정", scheduleFinalists: "Global Finalists · Honorable Mentions 발표", scheduleWinners: "Global Winners 발표",
    loadErr: "data/teams.js 를 불러오지 못했습니다. src/build.py 를 실행하세요."
  },
  [Lang.EN]: {
    langToggle: "한국어", langShort: "KO", searchLabel: "Search", gsPh: "Search by challenge, team, region or country", searchChallenges: "Challenges", searchRegions: "Regions", searchTeams: "Teams", searchEmpty: "No results.", footer: "Unofficial statistics page. Not affiliated with NASA or the NASA Space Apps Challenge organizers.", navAwards: "Awards", navChallenges: "Challenges", navStats: "Stats", navRegions: "Regions", navBookmarks: "Bookmarks", navAbout: "About", menu: "Menu",
    aboutTitle: "About NASA Space Apps Challenge",
    aboutBody: [
      "The NASA Space Apps Challenge is the largest annual international hackathon, hosted by NASA. Anyone can join a team and build projects that tackle real-world problems using the space and Earth observation data NASA makes openly available.",
      "Teams pick one of the challenges set by the organizers, build their idea within the event period, and submit the result. Events are held both in person and online in regions around the world."
    ],
    aboutOfficial: "Go to the official website ↗",
    aboutNoticeTitle: "Notice",
    aboutNotice: "This is not an official page of NASA or the NASA Space Apps Challenge organizers. It is an unofficial statistics page built from information published on the official website. Please check the official website for accurate, up-to-date information. Teams that did not make a final subchallenge are excluded from these statistics.",
    aboutReportTitle: "Report a correction",
    aboutReport: "If you spot incorrect or missing information, please let us know by opening an issue or a PR on the GitHub repository below. We will review and update it.", repoLink: "GitHub repository ↗",
    challengesTitle: "Submitted Teams by Challenge", challenge: "Challenge",
    badge: (teams, members) => `${teams} teams · ${members} members`,
    back: "← Challenges", notFound: "Challenge not found.",
    detailLead: (teams, members) => `${teams} submitted teams · ${members} members total`,
    official: "Official challenge page ↗", noTeams: "No teams have submitted.", teamSearchPh: "Search team or region", challengeSearchPh: "Search team", clearRegion: "Clear region filter", clickRegionHint: "Click to show this region only", noTeamMatch: "No teams match.",
    teamPage: "Team page", teamNotFound: "Team not found.", officialTeam: "Official team page ↗", linksTitle: "Links", introTitle: "About the team", teamOwner: "Team Owner", projectSummary: "Project summary", challengeDetails: "Challenge details", challengeResources: "Resources", difficulty: "Difficulty", subjects: "Subjects", projectDetails: "Project details", dataRefs: "Data used", zoom: "Expand", openNew: "Open in new tab", unzoom: "Collapse", showTranslated: "Translate to Korean", showOriginal: "Auto-translated · Show original", projectRefs: "References & libraries", noIntro: "No introduction has been written.", demo: "Demo", project: "Project", source: "Source",
    team: "Team", projectName: "Project name", region: "Region", members: "Members", country: "Country", teamsReg: "Registered", teamsSub: "Submitted", rate: "Rate", no: "No.",
    prev: "Prev", next: "Next", prevTeam: "Prev team", nextTeam: "Next team", teamList: "List", teamPager: "Team navigation",
    stats: "2026 Stats",
    cardTotal: "Registered teams", cardSubmitted: "Final submitted teams", cardRate: pct => `${pct}% submitted`,
    cardPeople: "Members on submitted teams", cardAvg: avg => `${avg} per team on average`,
    cardRegions: "Regions", cardCountries: "Participating countries", cardChallenges: "Challenges",
    distTitle: "Team size distribution", distSub: "Submitted teams", byChallengeSub: "Most teams first",
    teamsTitle: "Teams", teamListSub: (count, size) => `${count} teams · ${size} per page`,
    regionsTitle: "Regions", searchPh: "Search region or country (e.g. Seoul)",
    regionsSub: (count, size) => `${count} regions · click a column header to sort · ${size} per page`,
    unitPeople: k => `${k} members`, unitTeams: v => `${v} teams`,
    regionBack: "← Regions", regionNotFound: "Region not found.", regionsLead: (regions, countries) => `By submitted teams, ${regions} regions in ${countries} countries took part`, challengesLead: (challenges, teams) => `${challenges} challenges, ${teams} submitted teams`,
    regionChallengesTitle: "Submitted Teams by Challenge", expandAll: "Expand all", collapseAll: "Collapse all", noRegionTeams: "No teams from this region have submitted.",
    tierNominee: "Global Nominee", nomineesTitle: "Global Nominees", nomineesLead: teams => `${teams} teams advanced to Global Judging by Local and Universal Event judges`, officialAward: "Official Global Nominees page ↗", clearChallenge: "Clear challenge filter", clickChallengeHint: "Click to show this challenge only", nomineesSearchPh: "Search team, challenge, region or country",
    nomStatTitle: "Global Nominees breakdown", nomStatSub: count => `${count} rows · click a column header to sort`, nomCol: "Nominees", nomRateCol: "Nominee rate",
    nomStatSearchPh: { [NomBy.CHALLENGE]: "Search challenge", [NomBy.COUNTRY]: "Search country", [NomBy.REGION]: "Search region or country" },
    nomShare: pct => `${pct}% of submitted teams`, cardNomRegions: "Regions with nominees", cardNomCountries: "Countries with nominees", nomOf: total => `of ${total}`,
    bookmark: "Bookmark", bookmarkAdd: "Add to bookmarks", bookmarkRemove: "Remove from bookmarks", bookmarkAdded: "Bookmark added", bookmarkRemoved: "Bookmark removed", bookmarksLead: teams => `${teams} teams bookmarked in this browser`, noBookmarks: "No bookmarked teams yet. You can bookmark a team from its detail page.",
    scheduleTitle: "Upcoming", scheduleFinalists: "Global Finalists and Honorable Mentions announced", scheduleWinners: "Global Winners announced",
    loadErr: "Failed to load data/teams.js. Run src/build.py."
  }
};
const storedLang = () => { try { return localStorage.getItem(LANG_KEY); } catch { return null; } };
const browserLang = () => (navigator.language || "").toLowerCase().startsWith(Lang.KO) ? Lang.KO : Lang.EN;  // 저장된 선택이 없으면 브라우저 언어 (한국어 외에는 영어)
let lang = Object.values(Lang).includes(storedLang()) ? storedLang() : browserLang();
let L = STRINGS[lang];
const $ =id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const n = x => x.toLocaleString();
const D = window.DATA, T = D.teams;
const teamSlug = t => t.path.split("/").filter(Boolean).pop();  // "/2026/find-a-team/<slug>/" -> "<slug>" (경로가 유일하므로 슬러그도 유일)
const CHALLENGES_PATH = "challenges";  // 챌린지 페이지 경로 (공식 사이트의 용어를 따른다). 예전 /mission/ 주소는 route() 에서 이 경로로 옮긴다.
const challengeHref = (slug, page) => `/${CHALLENGES_PATH}/${encodeURIComponent(slug)}${page ? `/${page}` : ""}`;
const TEAMS_PATH = "teams";
const AWARDS_PATH = "awards";
const BOOKMARKS_PATH = "bookmarks";
const NOMINEES_URL = `${BASE}/2026/awards/global-nominees/`;
// 팀 페이지는 들어온 목록을 상위 경로로 구분한다 (/challenges/<챌린지>/teams/<팀>, /regions/<지역>/teams/<팀>, /awards/teams/<팀>, /bookmarks/teams/<팀>). 이전/다음 팀과 목록 버튼이 이 목록을 따른다.
const TeamScope = Object.freeze({ CHALLENGE: CHALLENGES_PATH, REGION: "regions", AWARDS: AWARDS_PATH, BOOKMARKS: BOOKMARKS_PATH });
// 상위 목록을 정하지 못하면(챌린지 정보가 없는 팀) 예전 주소 /teams/<팀> 으로 둔다. search 는 목록을 좁히는 쿼리(nomSearch)다.
const teamHref = (t, scope = TeamScope.CHALLENGE, search = "") => {
  const team = encodeURIComponent(teamSlug(t));
  if (scope === TeamScope.AWARDS || scope === TeamScope.BOOKMARKS) return `/${scope}/${TEAMS_PATH}/${team}${search}`;  // 어워드·북마크 탭은 상위 조각이 없다 (어워드는 쿼리(a=)로 단계 목록을 고른다)
  const parent = scope === TeamScope.REGION ? regionSlug(t.region) : CH_BY_TITLE.get(t.challenge)?.slug;
  return (parent ? `/${scope}/${encodeURIComponent(parent)}/${TEAMS_PATH}/${team}` : `/${TEAMS_PATH}/${team}`) + search;
};
// 팀 프로필 원형 이미지. 이미지가 없거나 불러오는 중이면 사람 모양 더미를 보여 준다
const avatar = t => `<span class="avatar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="4"/><path d="M0 24c0-6 5-10 12-10s12 4 12 10z"/></svg>${t.image ? `<img src="${esc(t.image)}" alt="" width="28" height="28" loading="lazy" decoding="async">` : ""}</span>`;

// 글로벌 어워드 단계 표시: 위계가 높을수록 점이 늘고 색이 진해진다. Finalist·Winner는 단계와 라벨만 추가하면 된다.
const AwardTier = Object.freeze({ NOMINEE: "nominee" });
const AWARD_TIER_PARAM = Object.freeze({ [AwardTier.NOMINEE]: "n" });  // 팀 페이지 주소 쿼리(a=)에 쓰는 단계의 짧은 코드
const AWARD_TIERS = [AwardTier.NOMINEE];  // 낮은 단계 → 높은 단계 순서 (점 개수 = 순서 + 1)
const teamTier = t => t.nominee ? AwardTier.NOMINEE : null;
const tierLabel = { [AwardTier.NOMINEE]: () => L.tierNominee };
const AWARD_SCHEDULE = [  // 어워드 발표 일정 (지난 날짜는 화면에서 빠진다)
  { date: "2026-12-17", label: () => L.scheduleFinalists },
  { date: "2027-01-26", label: () => L.scheduleWinners }
];
// lg: 팀 상세 제목 옆에 쓰는 큰 표시. 어워드 페이지로 가는 링크다.
const tierMark = (t, lg = false) => {
  const tier = teamTier(t);
  if (!tier) return "";
  const lv = AWARD_TIERS.indexOf(tier) + 1, label = esc(tierLabel[tier]());
  const inner = `<span class="pips">${"<i></i>".repeat(lv)}</span>${label}`;
  return lg ? `<a class="tier lg tier-${tier}" href="/${AWARDS_PATH}">${inner}</a>` : `<span class="tier tier-${tier}" title="${label}">${inner}</span>`;
};
// 이미지는 더미 위에 겹쳐 두고, 다 불러온 뒤에 서서히 나타나게 한다 (load 이벤트는 버블링되지 않아 캡처 단계에서 받는다)
document.addEventListener("load", e => { if (e.target.tagName === "IMG" && e.target.closest(".avatar")) e.target.classList.add("on"); }, true);
const TEAM_BY_SLUG = new Map(T.map(t => [teamSlug(t), t]));
const CHALLENGE_TEXT = { [Lang.KO]: window.CHALLENGES_KO || {}, [Lang.EN]: window.CHALLENGES_EN || {} };
const CH_BY_TITLE = new Map(D.challenges.map(c => [c.title, c]));
// 챌린지 표시용 텍스트 (key: "title" | "excerpt" | "summary"). 언어별 값이 없으면 원문. 필터/매칭은 항상 원문 title 로 한다.
// 챌린지 난이도·분야 칩의 한국어 표기 (키는 공식 사이트의 영어 이름). 없으면 원문을 그대로 보여 준다.
const CHALLENGE_TAG_KO = {
  "Advanced": "고급", "Intermediate": "중급", "Beginner/Youth": "초급/청소년",
  "Arts & Multimedia": "예술·멀티미디어", "Astrophysics": "천체물리학", "Earth Science": "지구과학", "Games": "게임", "Human Exploration": "유인 탐사",
  "Mars": "화성", "Moon": "달", "Planets & Moons": "행성·위성", "Software": "소프트웨어", "Space Exploration": "우주 탐사", "Sun": "태양",
};
const tagText = name => (lang === Lang.KO && CHALLENGE_TAG_KO[name]) || name;
const mText = (c, key) => CHALLENGE_TEXT[lang][c.slug]?.[key] || c[key];
const app = $("app");
const count = (arr, f) => arr.reduce((m, x) => (m.set(f(x), (m.get(f(x)) || 0) + 1), m), new Map());
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
const setView = (nav, title) => {
  document.title = `${title} · NASA Space Apps Challenge 2026`;
  document.documentElement.lang = lang;
  $("lang-label").textContent = L.langToggle;
  $("lang-short").textContent = L.langShort;
  $("gs-open-label").textContent = L.searchLabel;
  $("gs-q").placeholder = L.gsPh;
  $("footer").innerHTML = `${L.footer}<div class="lic"><a href="${REPO_URL}" target="_blank" rel="noopener">GitHub</a> · <a href="/license">License</a></div>`;
  document.querySelectorAll("nav a").forEach(a => { a.textContent = L[a.dataset.label]; });
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.dataset.nav === nav));
  $("bm-open").title = $("bm-open").ariaLabel = L.bookmark;
  $("bm-open-label").textContent = L.bookmark;
  document.querySelectorAll("#side [data-proxy]").forEach(b => { b.firstElementChild.textContent = L[b.dataset.label]; });
  $("menu-open").ariaLabel = $("side-close").ariaLabel = L.menu;
};
const PAGER_SLOTS = 7;  // 페이지 번호 칸 수 (생략 표시 포함) — 항상 이 개수로 고정
const pageNums = (page, pages) => {
  if (pages <= PAGER_SLOTS) return Array.from({ length: pages }, (_, i) => i + 1);
  const edge = PAGER_SLOTS - 2;  // 앞/뒤쪽에서 생략 없이 이어 보여 줄 번호 수
  if (page <= edge - 1) return [...Array.from({ length: edge }, (_, i) => i + 1), null, pages];
  if (page >= pages - edge + 2) return [1, null, ...Array.from({ length: edge }, (_, i) => pages - edge + 1 + i)];
  return [1, null, page - 1, page, page + 1, null, pages];
};
// 마지막 페이지에서도 표 높이가 같도록 PAGE_SIZE 행까지 빈 행으로 채운다
const blankRows = (shown, cols) => `<tr class="blank">${`<td></td>`.repeat(cols)}</tr>`.repeat(PAGE_SIZE - shown);
const pagerButtons = (page, pages) => `<button data-p="${page - 1}" ${page === 1 ? "disabled" : ""}>${L.prev}</button>
    ${pageNums(page, pages).map(k => k === null ? `<span class="gap">…</span>` : `<button data-p="${k}" ${k === page ? "aria-current=page" : ""}>${k}</button>`).join("")}
    <button data-p="${page + 1}" ${page === pages ? "disabled" : ""}>${L.next}</button>`;
// 검색·페이지 이동 때 목록 맨 위가 화면 위로 지나가 있으면 부드럽게 스크롤해 올린다 (첫 줄이 고정 막대 뒤에 가려지지 않게). 동작 줄이기 설정이면 바로 이동한다
const scrollToTop = el => { if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
const pagerHtml = (page, pages) => `<div class="pager">${pagerButtons(page, pages)}</div>`;

/* ---------- 챌린지 목록 ---------- */
function challengeRows() {
  const stat = new Map();
  T.forEach(t => {
    const s = stat.get(t.challenge) || stat.set(t.challenge, { teams: 0, members: 0 }).get(t.challenge);
    s.teams++; s.members += t.members || 0;
  });
  return [...D.challenges].sort((a, b) => (stat.get(b.title)?.teams || 0) - (stat.get(a.title)?.teams || 0))
    .map(c => {
      const s = stat.get(c.title) || { teams: 0, members: 0 };
      const short = mText(c, "summary") || mText(c, "excerpt");
      return `<a class="challenge-row" href="${challengeHref(c.slug)}">${c.image ? `<img class="challenge-thumb" src="${esc(c.image)}" alt="" loading="lazy">` : ""}<span class="sum-t"><span>${esc(mText(c, "title"))}</span>${short ? `<small>${esc(short)}</small>` : ""}</span>
        <span class="badge">${L.badge(n(s.teams), n(s.members))}</span></a>`;
    }).join("");
}

function renderChallengeList() {
  setView(Nav.CHALLENGES, L.navChallenges);
  app.innerHTML = `<h1>${L.navChallenges}</h1><p class="lead">${L.challengesLead(n(D.challenges.length), n(T.length))}</p>${challengeRows()}`;
}

/* ---------- 챌린지 상세 ---------- */
const CHALLENGE_TEAM_COLS = 5;  // 챌린지 페이지 팀 표의 열 수 (번호·팀·프로젝트명·지역·팀원 수)
const challengeTeams = title => T.filter(t => t.challenge === title).sort((a, b) => a.name.localeCompare(b.name));  // 챌린지 페이지 목록 순서 (이름순)
let mounted = null;  // { slug, teams, pages }
function renderChallenge(slug, pageParam) {
  const challenge = D.challenges.find(c => c.slug === slug);
  if (!challenge) { mounted = null; setView(Nav.CHALLENGES, L.challenge); app.innerHTML = `<a class="back" href="/${CHALLENGES_PATH}">${L.back}</a><div class="empty">${L.notFound}</div>`; return; }
  setView(Nav.CHALLENGES, mText(challenge, "title"));
  if (mounted?.slug !== slug) {  // 같은 챌린지 안에서 페이지만 바뀔 때는 머리글을 다시 그리지 않는다
    const teams = challengeTeams(challenge.title);
    mounted = { slug, all: teams, teams, pages: Math.max(1, Math.ceil(teams.length / PAGE_SIZE)), region: "", q: "" };
    app.innerHTML = `<a class="back" href="/${CHALLENGES_PATH}">${L.back}</a><h1>${esc(mText(challenge, "title"))}</h1>
      <p class="lead">${L.detailLead(n(teams.length), n(teams.reduce((a, t) => a + (t.members || 0), 0)))}</p>
      <div class="challenge-intro">${challenge.image ? `<img class="challenge-img" src="${esc(challenge.image)}" alt="">` : ""}
        <div><div id="mmeta" class="challenge-meta"></div><p class="desc">${esc(mText(challenge, "excerpt"))}</p>
        <a class="ext" href="${BASE + esc(challenge.path)}" target="_blank" rel="noopener">${L.official}</a></div></div>
      <div id="mdetail"></div>${nomineeCard(newNominees(NomineeScope.CHALLENGE, challengeNominees(challenge.title)))}
      <div class="card"><div class="card-h list-head"><div class="h-line"><h2>${L.teamsTitle}</h2><p id="tsub"></p></div></div>
        <div class="card-c" style="padding-top:0"><div id="list"><div class="pager"><div class="tsearch"><span id="chip"></span><input id="tq" type="search" placeholder="${L.teamSearchPh}"></div><span class="pbtns"></span></div><div id="ttable"></div></div></div></div>`;
    bindNominees();
    loadChallengeDetail(slug);
    $("tq").addEventListener("input", e => { mounted.q = e.target.value.trim().toLowerCase(); applyTeamFilter(); });
    $("chip").addEventListener("click", () => { mounted.region = ""; applyTeamFilter(); });
    $("list").addEventListener("click", e => {
      const r = e.target.closest("[data-region]");
      if (r) { mounted.region = r.dataset.region; applyTeamFilter(); }
    });
  }
  const { teams, pages } = mounted, page = clamp(pageParam, 1, pages);
  const pageTeams = teams.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const rows = pageTeams.map((t, i) => `<tr class="go" data-href="${teamHref(t)}">
    <td class="num">${(page - 1) * PAGE_SIZE + i + 1}</td><td><div class="tname">${avatar(t)}<a class="name" href="${teamHref(t)}">${esc(t.name)}</a>${tierMark(t)}</div></td>
    <td title="${esc(L.clickRegionHint)}"><span class="rgn" data-region="${esc(t.region)}">${esc(t.region)}</span></td><td title="${esc(t.projectName)}">${t.projectName ? esc(t.projectName) : `<span class="no">-</span>`}</td><td class="num">${t.members ?? "-"}</td></tr>`).join("") + (teams.length ? "" : `<tr><td class="empty-row" colspan="${CHALLENGE_TEAM_COLS}">${mounted.all.length ? L.noTeamMatch : L.noTeams}</td></tr>`) + blankRows(Math.max(pageTeams.length, 1), CHALLENGE_TEAM_COLS);
  $("tsub").textContent = `(${L.teamListSub(n(teams.length), PAGE_SIZE)})`;
  $("list").querySelector(".pbtns").innerHTML = pagerButtons(page, pages);
  $("ttable").innerHTML = `<div class="tscroll"><table>
    <colgroup><col style="width:64px"><col><col style="width:14%"><col style="width:30%"><col style="width:120px"></colgroup>
    <thead><tr><th class="num">${L.no}</th><th>${L.team}</th><th>${L.region}</th><th>${L.projectName}</th><th class="num">${L.members}</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}
// 지역/검색어 필터를 적용하고 1페이지부터 다시 그린다 (입력할 때마다 기록이 쌓이지 않도록 replaceState)
function applyTeamFilter() {
  const m = mounted;
  m.teams = m.all.filter(t => (!m.region || t.region === m.region) && (!m.q || `${t.name} ${t.region}`.toLowerCase().includes(m.q)));
  m.pages = Math.max(1, Math.ceil(m.teams.length / PAGE_SIZE));
  $("chip").innerHTML = m.region ? `<button class="chip" type="button" title="${L.clearRegion}"><span class="lbl">${L.region}: ${esc(m.region)}</span><span class="x">✕</span></button>` : "";
  $("tq").style.paddingLeft = m.region ? `${$("chip").offsetWidth + 14}px` : "";
  history.replaceState(null, "", challengeHref(m.slug, 1));
  renderChallenge(m.slug, 1);
  scrollToTop($("list").closest(".card"));
}

/* ---------- 팀 상세 ---------- */
const svg = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const LinkIcon = Object.freeze({
  OFFICIAL: svg('<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
  DEMO: svg('<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>'),
  PROJECT: svg('<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>'),
  GITHUB: svg('<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'),
});
const ZoomIcon = Object.freeze({
  IN: svg('<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>'),
  OUT: svg('<path d="m14 10 7-7"/><path d="M20 10h-6V4"/><path d="m3 21 7-7"/><path d="M4 14h6v6"/>'),
});
const OutIcon = svg('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="m15 3 6 0 0 6"/><path d="M10 14 21 3"/>');
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
// 유튜브 링크(watch / youtu.be / shorts / embed)에서 영상 ID를 뽑는다. 유튜브가 아니면 null.
const youtubeId = u => {
  try {
    const x = new URL(u), h = x.hostname.replace(/^(www|m)\./, "");
    const id = h === "youtu.be" ? x.pathname.split("/")[1]
      : h === "youtube.com" ? (x.pathname === "/watch" ? x.searchParams.get("v") : x.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]) : null;
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch { return null; }
};
const PagerIcon = Object.freeze({
  PREV: svg('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'),
  LIST: svg('<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>'),
  NEXT: svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
});
// 팀 페이지로 들어온 목록: { scope, teams(목록 화면과 같은 순서), search(이전/다음 팀 주소에 이어 붙일 쿼리), listHref(i): i번째 팀이 보이는 목록 주소 }. 없는 챌린지/지역이면 null.
// Global Nominees 표에서 들어왔으면(쿼리 a=n) 그 표에 걸었던 검색·필터 결과만 돈다. 어워드 경로에 a= 가 없으면 수상팀 전체를 돈다.
function teamScope(scope, parentSlug, params) {
  const fromNominees = params.get(NomParam.TIER) === AWARD_TIER_PARAM[AwardTier.NOMINEE];
  const nominees = (nomScope, list) => {
    const state = { scope: nomScope, list, q: params.get(NomParam.Q) || "", challenge: challengeFromParam(params.get(NomParam.CHALLENGE) || ""), region: regionFromParam(params.get(NomParam.REGION) || "") };
    return { scope, teams: nomineeRows(state), search: nomSearch(state, fromNominees) };
  };
  // 수상팀 전체: 윗 단계(finalist, winner)는 nominee 중에서 나오므로 nominee 목록이 곧 수상팀 전체다
  if (scope === TeamScope.AWARDS) return { ...nominees(NomineeScope.ALL, NOMINEES), listHref: () => `/${AWARDS_PATH}` };
  if (scope === TeamScope.BOOKMARKS) return { scope, teams: bookmarkedTeams(), search: "", listHref: () => `/${BOOKMARKS_PATH}` };
  if (scope === TeamScope.CHALLENGE) {
    const c = D.challenges.find(c => c.slug === parentSlug);
    return c && (fromNominees ? { ...nominees(NomineeScope.CHALLENGE, challengeNominees(c.title)), listHref: () => challengeHref(c.slug) }
      : { scope, teams: challengeTeams(c.title), search: "", listHref: i => { const page = Math.floor(i / PAGE_SIZE) + 1; return challengeHref(c.slug, page > 1 ? page : 0); } });
  }
  const r = REG.find(r => r.slug === regionSlug(parentSlug));
  const listHref = () => `/regions/${encodeURIComponent(r.slug)}`;
  return r && (fromNominees ? { ...nominees(NomineeScope.REGION, regionNominees(r.name)), listHref } : { scope, teams: regionGroups(r.name).flatMap(([, ts]) => ts), search: "", listHref });
}
// 이전 팀 · 북마크 · 목록 · 다음 팀. 넓은 화면은 오른쪽 열의 맨 아래 카드(rail), 좁은 화면은 화면 아래 가운데에 떠 있는 막대(dock)로 보여 준다.
const teamPager = (ctx, i, cls) => {
  const step = (t, icon, label, dir) => t
    ? `<a class="${dir}" href="${esc(teamHref(t, ctx.scope, ctx.search))}" title="${esc(t.name)}">${icon}<span>${label}</span></a>`
    : `<span class="${dir} off" aria-disabled="true">${icon}<span>${label}</span></span>`;
  return `<div class="team-pager ${cls}" role="navigation" aria-label="${L.teamPager}">${step(ctx.teams[i - 1], PagerIcon.PREV, L.prevTeam, "prev")}${bookmarkButton(teamSlug(ctx.teams[i]))}<a class="list" href="${ctx.listHref(i)}" title="${L.teamList}" aria-label="${L.teamList} (${n(i + 1)} / ${n(ctx.teams.length)})">${PagerIcon.LIST}<span>${n(i + 1)} / ${n(ctx.teams.length)}</span></a>${step(ctx.teams[i + 1], PagerIcon.NEXT, L.nextTeam, "next")}</div>`;
};
// 팀 이동 막대의 글자가 칸보다 길면 막대 전체의 글자 크기를 가장 긴 글자가 들어갈 만큼 줄인다 (칸 폭이 바뀔 때마다 다시 맞춘다)
const PAGER_FONT_MIN = 10;  // px. 이보다 작게는 줄이지 않고 말줄임표로 자른다
const fitPager = el => {
  if (!el.isConnected) return pagerFit.unobserve(el);
  el.style.fontSize = "";
  const labels = [...el.querySelectorAll(":scope>*>span")];
  if (!el.offsetWidth) return;  // 숨겨진 막대 (넓은 화면의 dock)
  const ratio = Math.min(...labels.map(s => s.clientWidth / s.scrollWidth));
  if (ratio < 1) el.style.fontSize = `${Math.max(PAGER_FONT_MIN, Math.floor(parseFloat(getComputedStyle(el).fontSize) * ratio))}px`;
};
const pagerFit = new ResizeObserver(entries => entries.forEach(e => fitPager(e.target)));
let pagerCtx = null;  // 지금 그린 팀 페이지의 목록 (숫자 키로 n번째 팀에 갈 때 쓴다). .team-pager 가 화면에 있을 때만 유효하다.
function renderTeam(slug, scope, parentSlug) {
  mounted = null;
  const t = TEAM_BY_SLUG.get(slug);
  const ctx = scope ? teamScope(scope, parentSlug, new URLSearchParams(location.search)) : null;
  const at = ctx ? ctx.teams.indexOf(t) : -1;
  pagerCtx = ctx;
  if (!t || (scope && at < 0)) { setView(Nav.CHALLENGES, L.team); app.innerHTML = `<a class="back" href="/${CHALLENGES_PATH}">${L.back}</a><div class="empty">${L.teamNotFound}</div>`; return; }
  const challenge = CH_BY_TITLE.get(t.challenge);
  setView(scope === TeamScope.REGION ? Nav.REGIONS : scope === TeamScope.AWARDS ? Nav.AWARDS : scope === TeamScope.BOOKMARKS ? Nav.BOOKMARKS : Nav.CHALLENGES, t.name);
  const challengeText = challenge ? mText(challenge, "title") : t.challenge;
  const regionLk = REG.some(r => r.name === t.region) ? `<a href="/regions/${encodeURIComponent(regionSlug(t.region))}">${esc(t.region)}</a>` : esc(t.region);
  const cards = [
    [L.members, t.members ?? "-"], [L.region, regionLk], [L.country, esc(t.country)],
    [L.challenge, challenge ? `<a href="${challengeHref(challenge.slug)}">${esc(challengeText)}</a>` : esc(challengeText)]
  ].map(([l, v]) => `<div class="card stat"><span>${l}</span><b style="font-size:20px">${v}</b></div>`).join("");
  const links = [[LinkIcon.OFFICIAL, L.officialTeam.replace(" ↗", ""), BASE + t.path], [LinkIcon.DEMO, L.demo, t.demoLink], [LinkIcon.PROJECT, L.project, t.projectLink], [LinkIcon.GITHUB, "GitHub", t.sourceLink]]
    .filter(([, , u]) => u).map(([icon, l, u]) => `<a class="link-tile" href="${esc(u)}" target="_blank" rel="noopener"><span class="ico">${icon}</span>
      <span class="txt"><b>${l}</b><small>${esc(hostOf(u))}</small></span><span class="go">↗</span></a>`).join("");
  const ytId = youtubeId(t.demoLink);
  // 데모·프로젝트 iframe 카드: 제목 줄의 버튼으로 화면 가득 확대한다. 같은 요소를 CSS로 키우므로 iframe 이 다시 불러와지지 않는다.
  const zoomCard = (title, url, frame) => `<div class="card team-sec zoomable"><div class="card-h zoom-h"><h2>${title}</h2><div class="zoom-acts"><a class="zoom-btn" href="${esc(url)}" target="_blank" rel="noopener" title="${L.openNew}" aria-label="${L.openNew}">${OutIcon}</a><button type="button" class="zoom-btn" title="${L.zoom}" aria-label="${L.zoom}"><span class="z-in">${ZoomIcon.IN}</span><span class="z-out">${ZoomIcon.OUT}</span></button></div></div><div class="card-c">${frame}</div></div>`;
  const demo = ytId ? zoomCard(L.demo, t.demoLink, `<div class="demo-frame"><iframe src="https://www.youtube-nocookie.com/embed/${ytId}" title="${esc(t.name)} ${L.demo}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`) : "";
  const project = t.projectEmbed ? zoomCard(L.project, t.projectLink, `<div class="demo-frame site"><iframe src="${esc(t.projectLink)}" title="${esc(t.name)} ${L.project}" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer"></iframe></div>`) : "";
  app.innerHTML = `<a class="back" href="${challenge ? challengeHref(challenge.slug) : `/${CHALLENGES_PATH}`}">← ${esc(challengeText)}</a><div class="team-title"><h1>${esc(t.name)}</h1>${tierMark(t, true)}</div>
    <div class="team-layout"><div class="team-main"><div class="grid">${cards}</div>
    <div class="card team-sec team-links"><div class="card-h"><h2>${L.linksTitle}</h2></div><div class="card-c link-grid">${links}</div></div>
    <div class="card team-sec"><div class="card-h"><h2>${L.introTitle}</h2></div><div class="card-c" id="intro" data-slug="${esc(slug)}"></div></div>${demo}${project}</div>
    <aside class="team-side"><div class="side-scroll"><nav id="toc" class="card toc"></nav><div class="card side-links">${links}</div></div>${ctx ? teamPager(ctx, at, "card rail") : ""}</aside></div>${ctx ? teamPager(ctx, at, "dock") : ""}`;
  app.querySelectorAll(".team-pager").forEach(el => pagerFit.observe(el));
  loadTeamIntro(slug);
}
// 챌린지 상세(난이도·분야·Details·Resources)는 챌린지별 JSON(data/challenges/<슬러그>.json)을 이 페이지를 열 때 하나만 불러온다. 본문은 build 단계에서 허용 태그만 남긴 HTML이다.
async function loadChallengeDetail(slug) {
  let d = null;
  try { const r = await fetch(`/data/challenges/${encodeURIComponent(slug)}.json`); if (r.ok) d = await r.json(); } catch {}
  if (!d || mounted?.slug !== slug) return;  // 파일이 없거나 그 사이 다른 화면으로 이동했다
  const chips = (title, names) => names.length ? `<div><strong>${title}</strong><div class="chips">${names.map(x => `<span class="badge">${esc(tagText(x))}</span>`).join("")}</div></div>` : "";
  $("mmeta").innerHTML = chips(L.difficulty, d.difficulty) + chips(L.subjects, d.skills);
  // 한국어로 미리 번역해 둔 본문이 있으면 그것을 쓰고, 없을 때만 원문을 브라우저 번역기에 맡긴다.
  const card = (title, html, htmlKo) => (lang === Lang.KO && htmlKo) ? `<div class="card team-sec fold"><div class="card-h" role="button" tabindex="0" aria-expanded="false"><h2>${title}</h2></div><div class="card-c prose project-details">${htmlKo}</div></div>` : html ? `<div class="card team-sec fold" data-tr><div class="card-h" role="button" tabindex="0" aria-expanded="false"><h2>${title}</h2></div><div class="card-c prose project-details">${html}</div></div>` : "";
  $("mdetail").innerHTML = card(L.challengeDetails, d.details, d.ko?.details) + card(L.challengeResources, d.resources, d.ko?.resources);
  // 기본은 접어 두고 제목줄을 눌러 펼친다. 제목줄 안의 번역 버튼을 눌렀을 때는 접고 펴지 않는다.
  $("mdetail").querySelectorAll(".fold>.card-h").forEach(h => {
    const toggle = () => h.setAttribute("aria-expanded", h.parentElement.classList.toggle("open"));
    h.addEventListener("click", e => { if (!e.target.closest("button")) toggle(); });
    h.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target === h) { e.preventDefault(); toggle(); } });
  });
  translateCards([...$("mdetail").querySelectorAll("[data-tr]")]);
}
// 팀원 이름·국가는 고유명사라 자동 번역에서 뺀다 (translate="no")
const memberList = members => members?.length ? `<ul class="members" translate="no">${members.map(m => `<li>${avatar({ image: m.avatar })}<div><b>${esc(m.name)}${m.owner ? `<span class="owner">${L.teamOwner}</span>` : ""}</b><small>${esc(m.country)}</small></div></li>`).join("")}</ul>` : "";
// 소개 글·이미지·팀원은 팀별 JSON(data/teams/<슬러그>.json)을 이 페이지를 열 때 하나만 불러온다. 파일이 없으면 소개가 없는 팀이다.
async function loadTeamIntro(slug) {
  let d = null;
  try { const r = await fetch(`/data/teams/${encodeURIComponent(slug)}.json`); if (r.ok) d = await r.json(); } catch {}
  const box = $("intro");
  if (!box || box.dataset.slug !== slug) return;  // 그 사이 다른 화면으로 이동했다
  // 한국어일 때 미리 번역해 둔 글이 있으면 그것을 쓴다. 원문을 보여 주는 글만 브라우저 번역 대상(data-tr)으로 표시한다.
  const ko = (lang === Lang.KO && d?.ko) || {};
  const text = { ...d, ...ko }, trAttr = key => ko[key] ? "" : " data-tr";
  if (d?.description && !ko.description) box.closest(".card").dataset.tr = "";  // 소개 글이 있을 때만 번역 대상
  box.innerHTML = `<div class="team-intro">${d?.image ? `<img class="team-img" src="${esc(d.image)}" alt="${esc(TEAM_BY_SLUG.get(slug).name)}">` : ""}
    ${text.description ? `<p class="desc intro">${esc(text.description)}</p>` : `<p class="no">${L.noIntro}</p>`}</div>${memberList(d?.members)}`;
  // 프로젝트 탭의 글은 있는 팀에만 보인다. 요약은 데모 위(소개 카드 바로 뒤), 나머지는 맨 아래에 붙인다. details 는 build 단계에서 허용 태그만 남긴 HTML이다.
  if (text.summary) box.closest(".card").insertAdjacentHTML("afterend", `<div class="card team-sec"${trAttr("summary")}><div class="card-h"><h2>${L.projectSummary}</h2></div><div class="card-c prose"><p class="desc intro">${esc(text.summary)}</p></div></div>`);
  const main = box.closest(".team-main");
  if (text.details) main.insertAdjacentHTML("beforeend", `<div class="card team-sec"${trAttr("details")}><div class="card-h"><h2>${L.projectDetails}</h2></div><div class="card-c prose project-details">${text.details}</div></div>`);
  const refCard = (title, refs) => refs?.length && main.insertAdjacentHTML("beforeend", `<div class="card team-sec"><div class="card-h"><h2>${title}</h2></div><div class="card-c"><ul class="ref-list">${refs.map(([name, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a></li>`).join("")}</ul></div></div>`);
  refCard(L.dataRefs, d?.dataRefs);
  refCard(L.projectRefs, d?.projectRefs);
  buildToc();
  translateCards([...app.querySelectorAll("[data-tr]")]);
}

// 팀 페이지 목차 (넓은 화면에서 본문 오른쪽에 고정): 본문에 실제로 있는 카드의 제목으로 만든다. 링크 카드는 목차 아래의 링크 목록이 대신한다.
let tocItems = [];  // { card, button }
let tocTarget = null;  // 목차로 이동 중인 카드
const scrollToCard = card => card.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
// 크기를 모르는 lazy 이미지가 이동 중에 불러와지면 목표가 밀리므로 다시 맞춘다. 사용자가 직접 조작하면 그만둔다.
document.addEventListener("load", e => { if (tocTarget && e.target.tagName === "IMG") scrollToCard(tocTarget); }, true);
["wheel", "touchstart", "pointerdown", "keydown"].forEach(type => addEventListener(type, () => { tocTarget = null; }, { passive: true }));
function buildToc() {
  tocItems = [...app.querySelectorAll(".team-main .team-sec:not(.team-links)")].map(card => {
    const button = document.createElement("button");
    button.type = "button"; button.textContent = card.querySelector("h2").textContent;
    button.addEventListener("click", () => scrollToCard(tocTarget = card));
    return { card, button };
  });
  $("toc").replaceChildren(...tocItems.map(i => i.button));
  syncToc();
}
// 윗단이 고정 헤더 근처(scroll-margin-top)를 지난 마지막 카드를 현재 섹션으로 표시한다. 페이지 끝에서는 마지막 카드를 표시한다.
function syncToc() {
  if (!tocItems[0]?.card.isConnected) return;  // 팀 페이지가 아니다
  const line = parseFloat(getComputedStyle(tocItems[0].card).scrollMarginTop) + 1;
  const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 1;
  const current = atEnd ? tocItems.at(-1) : tocItems.findLast(i => i.card.getBoundingClientRect().top <= line) ?? tocItems[0];
  tocItems.forEach(i => i.button.classList.toggle("on", i === current));
}

// 한국어일 때 원문(소개·요약·상세)을 Chrome 내장 Translator API(기기 안에서 번역)로 번역한다. 소개 글은 팀마다 언어가 달라 LanguageDetector 로 원문 언어를 알아내고, 못 알아내면 영어로 본다. 지원하지 않는 브라우저에서는 원문 그대로 둔다.
// 모델이 아직 없으면(downloadable) 내려받기에 사용자 동작이 필요하므로, 자동 대신 제목줄의 버튼을 눌렀을 때 번역한다.
const AUTO_TRANSLATE = false;  // 실시간 번역 사용 여부. 지금은 꺼 두었다.
const DEFAULT_SOURCE_LANG = "en";
const detectLanguage = async text => {
  if (!("LanguageDetector" in self)) return DEFAULT_SOURCE_LANG;
  try {
    const [best] = await (await LanguageDetector.create()).detect(text);
    return best?.confidence >= 0.5 ? best.detectedLanguage : DEFAULT_SOURCE_LANG;
  } catch { return DEFAULT_SOURCE_LANG; }
};
const textNodes = el => {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), out = [];
  for (let n; (n = w.nextNode());) if (n.nodeValue.trim() && !n.parentElement.closest("[translate=no]")) out.push(n);
  return out;
};
// 번역기는 줄바꿈과 앞뒤 공백을 지우므로, 줄바꿈 단위로 쪼개 따로 번역하고 원래 구분자와 공백을 그대로 이어 붙인다.
const translateText = async (translator, text) => (await Promise.all(text.split(/(\n+)/).map(async part => {
  if (!part.trim()) return part;
  const [lead, trail] = [part.match(/^\s*/)[0], part.match(/\s*$/)[0]];
  return lead + await translator.translate(part.trim()) + trail;
}))).join("");
async function translateCards(cards) {
  if (!AUTO_TRANSLATE || lang !== Lang.KO || !("Translator" in self)) return;
  const translators = new Map();  // 원문 언어 -> 번역기
  for (const card of cards) {
    const nodes = textNodes(card.querySelector(".card-c")).map(node => ({ node, en: node.nodeValue, ko: null }));
    const sourceLanguage = await detectLanguage(nodes.map(e => e.en).join(" ").slice(0, 500));
    if (sourceLanguage === Lang.KO) continue;  // 이미 한국어
    const pair = { sourceLanguage, targetLanguage: Lang.KO };
    let availability;
    try { availability = await Translator.availability(pair); } catch { continue; }
    if (availability === "unavailable") continue;
    const getTranslator = async () => translators.get(sourceLanguage) ?? translators.set(sourceLanguage, await Translator.create(pair)).get(sourceLanguage);
    const head = card.querySelector(".card-h"), btn = document.createElement("button");
    btn.type = "button"; btn.className = "tr-toggle"; btn.textContent = L.showTranslated;
    head.classList.add("tr-h"); head.append(btn);
    let showKo = false;
    const show = async on => {
      btn.disabled = true;
      try {
        if (on) {
          const t = await getTranslator();
          await Promise.all(nodes.map(async e => {
            if (e.ko !== null) return;
            e.ko = await translateText(t, e.en);
          }));
        }
      } catch (err) { console.warn("[translate] 번역 실패", err); btn.disabled = false; return; }
      if (!card.isConnected) return;  // 번역하는 사이 다른 화면으로 이동했다
      nodes.forEach(e => { e.node.nodeValue = on ? e.ko : e.en; });
      showKo = on; btn.textContent = on ? L.showOriginal : L.showTranslated; btn.disabled = false;
    };
    btn.addEventListener("click", () => show(!showKo));
    if (availability === "available") show(true);
  }
}

/* ---------- 통계 ---------- */
const reg = { sortKey: "submitted", sortDir: -1, page: 1, q: "" };
const COLS = [["name", "region", ""], ["country", "country", ""], ["teams", "teamsReg", "r"], ["submitted", "teamsSub", "r"], ["rate", "rate", "r"]];
const regionSlug = name => name.toLowerCase().trim().replace(/\s+/g, "-");  // URL용 소문자 키 (예: "Abu Dhabi" -> "abu-dhabi")
// 국가 수: 국가가 아닌 "Anywhere in the World"는 세지 않는다
const countryCount = list => new Set(list.map(x => x.country).filter(c => c && c !== "Anywhere in the World")).size;
// 제출 팀 기준 지역·국가 수: 통계 카드와 지역 페이지 설명이 함께 쓴다
const SUBMITTED_REGIONS = new Set(T.map(t => t.region)).size, SUBMITTED_COUNTRIES = countryCount(T);
const REG = D.regions.map(r => ({ ...r, slug: regionSlug(r.name), rate: r.submitted / r.teams }));

function renderStats() {
  mounted = null;
  setView(Nav.STATS, L.stats);
  const people = T.reduce((a, t) => a + (t.members || 0), 0);
  const byChallenge = count(T, t => t.challenge);
  const cards = [
    [n(D.totalTeams), L.cardTotal], [n(T.length), L.cardSubmitted, L.cardRate(Math.round(T.length / D.totalTeams * 100))],
    [n(people), L.cardPeople, L.cardAvg((people / T.length).toFixed(1))],
    [n(SUBMITTED_REGIONS), L.cardRegions], [n(SUBMITTED_COUNTRIES), L.cardCountries], [n(byChallenge.size), L.cardChallenges]
  ].map(([v, l, s]) => `<div class="card stat"><span>${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ""}</div>`).join("");
  const bars = (rows, fmt) => { const max = Math.max(...rows.map(r => r[1]));
    return rows.map(([l, v]) => `<div class="bar"><span class="l" title="${esc(l)}">${esc(l)}</span><span class="t"><i style="width:${v / max * 100}%"></i></span><span class="v">${fmt(v)}</span></div>`).join(""); };
  const dist = count(T, t => t.members ?? 0);
  const nomCards = [
    [n(NOMINEES.length), L.nomineesTitle, L.nomShare((NOMINEES.length / T.length * 100).toFixed(1))],
    [n(new Set(NOMINEES.map(t => t.region)).size), L.cardNomRegions, L.nomOf(n(SUBMITTED_REGIONS))],
    [n(countryCount(NOMINEES)), L.cardNomCountries, L.nomOf(n(SUBMITTED_COUNTRIES))]
  ].map(([v, l, s]) => `<div class="card stat"><span>${l}</span><b>${v}</b><small>${s}</small></div>`).join("");
  app.innerHTML = `<h1 class="solo">${L.stats}</h1>
    <div class="grid grid3">${cards}</div>
    <div class="two">
      <div class="card"><div class="card-h"><h2>${L.distTitle}</h2><p>${L.distSub}</p></div><div class="card-c">${bars([...dist].sort((a, b) => a[0] - b[0]).map(([k, v]) => [L.unitPeople(k), v]), v => L.unitTeams(n(v)))}</div></div>
      <div class="card"><div class="card-h"><h2>${L.challengesTitle}</h2><p>${L.byChallengeSub}</p></div><div class="card-c">${bars([...byChallenge].sort((a, b) => b[1] - a[1]).map(([t, v]) => [CH_BY_TITLE.has(t) ? mText(CH_BY_TITLE.get(t), "title") : t, v]), v => L.unitTeams(n(v)))}</div></div>
    </div>
    <h2 class="sec">${L.nomineesTitle}</h2>
    <div class="grid grid3">${nomCards}</div>
    ${nomStatCard()}`;
  bindNomStat();
}

// Global Nominees 분포 표: 챌린지·국가·지역 탭마다 제출 팀 수, nominee 수, 비율을 보여 준다 (탭·정렬·검색·페이지는 다시 들어와도 유지)
const nomStat = { by: NomBy.CHALLENGE, sortKey: "nominees", sortDir: -1, page: 1, q: "" };
const NOM_GROUPS = Object.fromEntries(Object.values(NomBy).map(by => {
  const m = new Map();
  T.forEach(t => {
    const g = m.get(t[by]) || m.set(t[by], { key: t[by], country: t.country, submitted: 0, nominees: 0 }).get(t[by]);
    g.submitted++; if (t.nominee) g.nominees++;
  });
  return [by, [...m.values()].map(g => ({ ...g, rate: g.nominees / g.submitted }))];
}));
const nomGroupName = (by, key) => by === NomBy.CHALLENGE && CH_BY_TITLE.has(key) ? mText(CH_BY_TITLE.get(key), "title") : key;
const nomGroupHref = (by, key) => by === NomBy.CHALLENGE ? (CH_BY_TITLE.has(key) ? challengeHref(CH_BY_TITLE.get(key).slug) : "")
  : by === NomBy.REGION ? `/regions/${encodeURIComponent(regionSlug(key))}` : "";  // 국가 페이지는 없다
const nomStatCols = by => [["name", by, ""], ...(by === NomBy.REGION ? [["country", "country", ""]] : []), ["submitted", "teamsSub", "r"], ["nominees", "nomCol", "r"], ["rate", "nomRateCol", "r"]];
const nomStatCard = () => `<div class="card"><div class="card-h list-head"><div class="h-line"><h2>${L.nomStatTitle}</h2><p id="nsub"></p></div>
      <div class="seg" role="tablist">${Object.values(NomBy).map(by => `<button role="tab" data-by="${by}">${L[by]}</button>`).join("")}</div></div>
      <div class="card-c" style="padding-top:0">
      <div id="nomstat"><div class="pager"><div class="tsearch"><input id="nsq" type="search" value="${esc(nomStat.q)}"></div><span class="pbtns"></span></div><div id="ntable"></div></div></div></div>`;
function bindNomStat() {
  const card = $("nomstat").closest(".card");
  $("nsq").addEventListener("input", e => { nomStat.q = e.target.value.trim().toLowerCase(); nomStat.page = 1; drawNomStat(); scrollToTop(card); });
  card.addEventListener("click", e => {
    const tab = e.target.closest("button[data-by]"), b = e.target.closest("button[data-p]"), th = e.target.closest("th[data-k]");
    if (tab) {
      const by = tab.dataset.by;
      if (by === nomStat.by) return;
      const sortKey = nomStatCols(by).some(([k]) => k === nomStat.sortKey) ? nomStat.sortKey : "nominees";  // 지역 탭에만 있는 국가 열로 정렬 중이었으면 nominee 순으로 돌린다
      Object.assign(nomStat, { by, sortKey, sortDir: sortKey === nomStat.sortKey ? nomStat.sortDir : -1, page: 1, q: "" });
      $("nsq").value = "";
      drawNomStat();
    }
    else if (b && !b.disabled) { nomStat.page = +b.dataset.p; drawNomStat(); scrollToTop(card); }
    else if (th) {
      const k = th.dataset.k;
      nomStat.sortDir = nomStat.sortKey === k ? -nomStat.sortDir : (k === "name" || k === "country" ? 1 : -1);
      nomStat.sortKey = k; nomStat.page = 1; drawNomStat();
    }
  });
  drawNomStat();
}
function drawNomStat() {
  const { by, sortKey, sortDir, q } = nomStat;
  const cols = nomStatCols(by), isRegion = by === NomBy.REGION;
  const all = NOM_GROUPS[by].map(g => ({ ...g, name: nomGroupName(by, g.key) }));
  const max = Math.max(...all.map(g => g.nominees));
  const rows = all.filter(g => !q || [g.name, g.key, isRegion ? g.country : ""].some(s => s.toLowerCase().includes(q)))
    .sort((a, b) => (typeof a[sortKey] === "string" ? a[sortKey].localeCompare(b[sortKey]) : a[sortKey] - b[sortKey]) * sortDir || b.nominees - a.nominees || a.name.localeCompare(b.name));
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const page = nomStat.page = clamp(nomStat.page, 1, pages);
  const pageRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const card = $("nomstat").closest(".card");
  card.querySelectorAll("button[data-by]").forEach(t => t.setAttribute("aria-selected", t.dataset.by === by));
  $("nsub").textContent = `(${L.nomStatSub(n(rows.length))})`;
  $("nsq").placeholder = L.nomStatSearchPh[by];
  $("nomstat").querySelector(".pbtns").innerHTML = pagerButtons(page, pages);
  $("ntable").innerHTML = `<div class="tscroll"><table style="min-width:640px;table-layout:fixed">
    <colgroup><col style="width:7%"><col>${isRegion ? `<col style="width:18%">` : ""}<col style="width:12%"><col style="width:24%"><col style="width:14%"></colgroup>
    <thead><tr><th class="num">${L.no}</th>${cols.map(([k, l, c]) => `<th class="${c}" data-k="${k}" style="cursor:pointer">${L[l]}${sortKey === k ? (sortDir < 0 ? " ↓" : " ↑") : ""}</th>`).join("")}</tr></thead>
    <tbody>${pageRows.map((g, i) => { const href = nomGroupHref(by, g.key);
      return `<tr${href ? ` class="go" data-href="${href}"` : ""}><td class="num">${(page - 1) * PAGE_SIZE + i + 1}</td><td title="${esc(g.name)}">${href ? `<a class="name" href="${href}">${esc(g.name)}</a>` : esc(g.name)}</td>${isRegion ? `<td>${esc(g.country)}</td>` : ""}<td class="r">${n(g.submitted)}</td>
        <td class="r"><span class="nbar"><span class="t"><i style="width:${g.nominees / max * 100}%"></i></span>${n(g.nominees)}</span></td><td class="r">${(g.rate * 100).toFixed(1)}%</td></tr>`; }).join("")}${blankRows(pageRows.length, cols.length + 1)}</tbody></table></div>`;
}

// 지역 표 카드: 통계 탭과 지역 탭이 함께 쓴다
const regionsCard = () => `<div class="card"><div class="card-h list-head"><div class="h-line"><h2>${L.regionsTitle}</h2><p id="rsub"></p></div></div>
      <div class="card-c" style="padding-top:0">
      <div id="regtable"><div class="pager"><div class="tsearch"><input id="rq" type="search" placeholder="${L.searchPh}" value="${esc(reg.q)}"></div><span class="pbtns"></span></div><div id="rtable"></div></div></div></div>`;
function bindRegions() {
  $("rq").addEventListener("input", e => { reg.q = e.target.value.trim().toLowerCase(); reg.page = 1; renderRegions(); scrollToTop($("regtable").closest(".card")); });
  $("regtable").addEventListener("click", e => {
    const b = e.target.closest("button[data-p]"), th = e.target.closest("th[data-k]");
    if (b && !b.disabled) { reg.page = +b.dataset.p; renderRegions(); scrollToTop($("regtable").closest(".card")); }
    else if (th) {
      const k = th.dataset.k;
      reg.sortDir = reg.sortKey === k ? -reg.sortDir : (k === "name" || k === "country" ? 1 : -1);
      reg.sortKey = k; reg.page = 1; renderRegions();
    }
  });
  renderRegions();
}

function renderRegions() {
  const { sortKey, sortDir, q } = reg;
  const rows = REG.filter(r => !q || r.name.toLowerCase().includes(q) || r.country.toLowerCase().includes(q))
    .sort((a, b) => (typeof a[sortKey] === "string" ? a[sortKey].localeCompare(b[sortKey]) : a[sortKey] - b[sortKey]) * sortDir || b.submitted - a.submitted);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const page = reg.page = clamp(reg.page, 1, pages);
  const pageRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  $("rsub").textContent = `(${L.regionsSub(n(rows.length), PAGE_SIZE)})`;
  $("regtable").querySelector(".pbtns").innerHTML = pagerButtons(page, pages);
  $("rtable").innerHTML = `<div class="tscroll"><table style="min-width:640px;table-layout:fixed">
    <colgroup><col style="width:7%"><col style="width:27%"><col style="width:23%"><col style="width:14%"><col style="width:14%"><col style="width:15%"></colgroup>
    <thead><tr><th class="num">${L.no}</th>${COLS.map(([k, l, c]) => `<th class="${c}" data-k="${k}" style="cursor:pointer">${L[l]}${sortKey === k ? (sortDir < 0 ? " ↓" : " ↑") : ""}</th>`).join("")}</tr></thead>
    <tbody>${pageRows.map((r, i) => `<tr class="go" data-href="/regions/${encodeURIComponent(r.slug)}"><td class="num">${(page - 1) * PAGE_SIZE + i + 1}</td><td><a class="name" href="/regions/${encodeURIComponent(r.slug)}">${esc(r.name)}</a></td><td>${esc(r.country)}</td><td class="r">${n(r.teams)}</td><td class="r">${n(r.submitted)}</td><td class="r">${Math.round(r.rate * 100)}%</td></tr>`).join("")}${blankRows(pageRows.length, 6)}</tbody></table></div>`;
}

/* ---------- 지역 ---------- */
function renderRegionList() {
  setView(Nav.REGIONS, L.navRegions);
  app.innerHTML = `<h1>${L.navRegions}</h1><p class="lead">${L.regionsLead(n(SUBMITTED_REGIONS), n(SUBMITTED_COUNTRIES))}</p>${regionsCard()}`;
  bindRegions();
}

const REGION_OPEN_MAX = 100;  // 제출 팀이 이 수 이하인 지역은 챌린지 목록을 처음부터 펼친다
const teamRow = (t, i) => `<tr class="go" data-href="${teamHref(t, TeamScope.REGION)}"><td class="num">${i + 1}</td><td><div class="tname">${avatar(t)}<a class="name" href="${teamHref(t, TeamScope.REGION)}">${esc(t.name)}</a>${tierMark(t)}</div></td>
  <td title="${esc(t.projectName)}">${t.projectName ? esc(t.projectName) : `<span class="no">-</span>`}</td><td class="num">${t.members ?? "-"}</td></tr>`;
const CHALLENGE_COLS = 4;
const fillChallenge = (d, page = 1) => {  // 표는 처음 펼칠 때 한 번만 그리고, 이후엔 페이지/검색이 바뀔 때만 다시 그린다 (팀이 수천 개인 지역 대비)
  const tw = d.querySelector(".tw");
  if (!d.dataset.filled) {
    d.dataset.filled = "1";
    const searchable = regionTeams.get(d.dataset.title).length > PAGE_SIZE;  // 페이지가 1개뿐이면 검색/페이저 바를 만들지 않는다
    tw.innerHTML = `${searchable ? `<div class="tbar"><input type="search" class="mq" placeholder="${L.challengeSearchPh}" aria-label="${L.challengeSearchPh}"><span class="pg"></span></div>` : ""}
      <table><colgroup><col style="width:64px"><col><col style="width:35%"><col style="width:120px"></colgroup>
      <thead><tr><th class="num">${L.no}</th><th>${L.team}</th><th>${L.projectName}</th><th class="num">${L.members}</th></tr></thead><tbody></tbody></table>`;
    tw.querySelector(".mq")?.addEventListener("input", e => { d._q = e.target.value.trim().toLowerCase(); fillChallenge(d, 1); scrollToTop(d); });
  }
  const q = d._q || "";
  const all = regionTeams.get(d.dataset.title).filter(t => !q || t.name.toLowerCase().includes(q));
  const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  page = clamp(page, 1, pages);
  const start = (page - 1) * PAGE_SIZE, shown = all.slice(start, start + PAGE_SIZE);
  const pg = tw.querySelector(".pg");
  if (pg) pg.innerHTML = pages > 1 || q ? pagerHtml(page, pages) : "";
  tw.querySelector("tbody").innerHTML = shown.map((t, i) => teamRow(t, start + i)).join("")
    + (all.length ? "" : `<tr><td class="empty-row" colspan="${CHALLENGE_COLS}">${L.noTeamMatch}</td></tr>`)
    + (tw.querySelector(".tbar") ? blankRows(Math.max(shown.length, 1), CHALLENGE_COLS) : "");  // 검색 바가 있는 표는 결과가 적어도 높이가 줄지 않게 항상 채운다
};
const ACCORDION_MS = 250;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const setOpen = (d, open) => {  // 높이/투명도 애니메이션으로 펼치고 접는다
  const tw = d.querySelector(".tw");
  if (open === (d.open && !d.classList.contains("shut"))) return;
  d._anim?.cancel();
  d.classList.toggle("shut", !open);
  if (open) { d.open = true; if (!d.dataset.filled) fillChallenge(d); }
  if (reduceMotion.matches) { d.open = open; return; }
  const full = tw.scrollHeight + 1;
  tw.classList.add("anim");
  const keys = open ? { height: ["0px", full + "px"], opacity: [0, 1] } : { height: [tw.offsetHeight + "px", "0px"], opacity: [1, 0] };
  const a = d._anim = tw.animate(keys, { duration: ACCORDION_MS, easing: "ease" });
  a.onfinish = () => { tw.classList.remove("anim"); d._anim = null; if (!open) d.open = false; };
  a.oncancel = () => tw.classList.remove("anim");
};
let regionTeams = new Map();  // 현재 지역의 챌린지 title -> 팀 목록 (이름순)
// 지역 페이지 목록 순서: [챌린지 title, 팀 목록(이름순)] 을 팀이 많은 챌린지부터
const regionGroups = name => {
  const byChallenge = new Map();
  T.filter(t => t.region === name).forEach(t => (byChallenge.get(t.challenge) || byChallenge.set(t.challenge, []).get(t.challenge)).push(t));
  byChallenge.forEach(ts => ts.sort((a, b) => a.name.localeCompare(b.name)));
  return [...byChallenge].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
};
function renderRegion(name) {
  mounted = null;
  const region = REG.find(r => r.slug === regionSlug(name));
  if (!region) { setView(Nav.REGIONS, L.navRegions); app.innerHTML = `<a class="back" href="/regions">${L.regionBack}</a><div class="empty">${L.regionNotFound}</div>`; return; }
  setView(Nav.REGIONS, region.name);
  const groups = regionGroups(region.name);
  const teams = groups.flatMap(([, ts]) => ts);
  const people = teams.reduce((a, t) => a + (t.members || 0), 0);
  const byChallenge = regionTeams = new Map(groups);
  const cards = [
    [n(region.teams), L.cardTotal], [n(teams.length), L.cardSubmitted, L.cardRate(Math.round(region.rate * 100))],
    [n(people), L.cardPeople, teams.length ? L.cardAvg((people / teams.length).toFixed(1)) : ""],
    [n(byChallenge.size), L.cardChallenges]
  ].map(([v, l, s]) => `<div class="card stat"><span>${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ""}</div>`).join("");
  const open = teams.length <= REGION_OPEN_MAX ? "open" : "";
  const challenges = groups.map(([title, ts]) => {
    const c = CH_BY_TITLE.get(title);
    return `<details ${open} data-title="${esc(title)}"><summary>${c?.image ? `<img class="challenge-thumb" src="${esc(c.image)}" alt="" loading="lazy">` : ""}<span class="sum-t"><span>${esc(c ? mText(c, "title") : title)}</span>${c ? `<small>${esc(mText(c, "summary") || mText(c, "excerpt"))}</small>` : ""}</span>
      ${c ? `<a class="badge badge-lk" href="${BASE + esc(c.path)}" target="_blank" rel="noopener">${L.official}</a>` : ""}<span class="badge">${L.badge(n(ts.length), n(ts.reduce((a, t) => a + (t.members || 0), 0)))}</span></summary><div class="tw"></div></details>`;
  }).join("");
  app.innerHTML = `<a class="back" href="/regions">${L.regionBack}</a><h1>${esc(region.name)}</h1><p class="lead">${esc(region.country)}</p>
    <div class="grid">${cards}</div>${nomineeCard(newNominees(NomineeScope.REGION, regionNominees(region.name)))}<div class="sec-h"><h2 class="sec">${L.regionChallengesTitle}</h2>${teams.length ? `<span><button class="more" data-all="1">${L.expandAll}</button><button class="more" data-all="0">${L.collapseAll}</button></span>` : ""}</div>
    ${teams.length ? challenges : `<div class="empty">${L.noRegionTeams}</div>`}`;
  bindNominees();
  app.querySelectorAll("button[data-all]").forEach(b => b.addEventListener("click", () => app.querySelectorAll("details").forEach(d => setOpen(d, b.dataset.all === "1"))));
  app.querySelectorAll("details").forEach(d => {
    if (d.open) fillChallenge(d);
    new ResizeObserver(() => d.style.setProperty("--sum-h", `${d.querySelector("summary").offsetHeight}px`)).observe(d.querySelector("summary"));  // 스티키 페이저/열 제목이 제목 줄 바로 아래에 붙도록 높이를 알려 준다
    d.querySelector(".tw").addEventListener("click", e => {  // 챌린지별 페이지 이동
      const b = e.target.closest("button[data-p]");
      if (!b || b.disabled) return;
      fillChallenge(d, +b.dataset.p);
      scrollToTop(d);  // 스티키 제목 아래 목록 맨 위로
    });
    d.querySelector("summary").addEventListener("click", e => { e.preventDefault(); setOpen(d, d.classList.contains("shut") || !d.open); });
  });
}

/* ---------- 어워드 ---------- */
const EmojiRank = Object.freeze({ ONLY: 0, PREFIX: 1, NONE: 2 });  // 이름이 이모지뿐인 팀 -> 이모지로 시작하는 팀 -> 나머지
const emojiRank = name => /^[\p{Extended_Pictographic}\s]+$/u.test(name) ? EmojiRank.ONLY : /^\p{Extended_Pictographic}/u.test(name) ? EmojiRank.PREFIX : EmojiRank.NONE;
const NOMINEES = T.filter(t => t.nominee).sort((a, b) => emojiRank(a.name) - emojiRank(b.name) || a.name.localeCompare(b.name));  // Global Nominees (이모지 팀이 먼저, 그다음 이름순)
const challengeNominees = title => NOMINEES.filter(t => t.challenge === title);
const regionNominees = name => NOMINEES.filter(t => t.region === name);
// Global Nominees 목록: 어워드 탭, 지역 페이지, 챌린지 페이지가 같은 카드(제목·검색·페이저·고정 막대)를 쓴다.
// scope 는 어느 페이지의 목록인지를 뜻하고, 그 페이지가 이미 고정한 열(지역 페이지의 지역, 챌린지 페이지의 챌린지)은 숨긴다.
const NomineeScope = Object.freeze({ ALL: "all", REGION: "region", CHALLENGE: "challenge" });
// 각 nominee 표에서 들어간 팀 페이지의 상위 경로
const NOMINEE_TEAM_SCOPE = Object.freeze({ [NomineeScope.ALL]: TeamScope.AWARDS, [NomineeScope.REGION]: TeamScope.REGION, [NomineeScope.CHALLENGE]: TeamScope.CHALLENGE });
// nominee 표에서 들어간 팀 페이지 주소의 쿼리 키. TIER(a=n) 는 nominee 목록임을 표시한다.
const NomParam = Object.freeze({ TIER: "a", Q: "q", CHALLENGE: "c", REGION: "r" });
// 쿼리에는 챌린지 제목·지역 이름 대신 데이터 목록(D.challenges, D.regions)의 인덱스를 넣는다. 두 목록은 더 바뀌지 않으므로 번호가 고정된다.
// 없는 번호면 필터를 걸지 않는다.
const challengeToParam = title => String(D.challenges.findIndex(c => c.title === title));
const challengeFromParam = v => (v && D.challenges[v]?.title) || "";
const regionToParam = name => String(D.regions.findIndex(r => r.name === name));
const regionFromParam = v => (v && D.regions[v]?.name) || "";
// 표 상태의 검색·필터를 팀 페이지 주소 쿼리로 옮긴다 (teamScope 가 같은 상태로 되살린다). withTier 가 false 면 a= 를 빼서 어워드 경로의 수상팀 전체를 가리킨다.
const nomSearch = (s, withTier = true) => {
  const p = new URLSearchParams(withTier ? { [NomParam.TIER]: AWARD_TIER_PARAM[AwardTier.NOMINEE] } : {});
  [[NomParam.Q, s.q], [NomParam.CHALLENGE, s.challenge && challengeToParam(s.challenge)], [NomParam.REGION, s.region && regionToParam(s.region)]].forEach(([k, v]) => v && p.set(k, v));
  const q = p.toString();
  return q ? `?${q}` : "";
};
// 표에 보이는 행 = 목록에서 검색어·챌린지·지역 필터에 맞는 팀
const nomineeRows = s => s.list.filter(t => (!s.challenge || t.challenge === s.challenge) && (!s.region || t.region === s.region)
  && (!s.q || `${t.name} ${t.region} ${t.country} ${t.challenge} ${nomChallengeText(t)}`.toLowerCase().includes(s.q)));
// challenge: 필터로 건 챌린지의 원문 title, region: 필터로 건 지역 이름 ("" 이면 전체)
const newNominees = (scope, list) => ({ scope, list, page: 1, q: "", challenge: "", region: "" });
const awardsNominees = newNominees(NomineeScope.ALL, NOMINEES);  // 어워드 탭은 검색어·페이지를 다시 들어와도 유지한다
let nom = awardsNominees;  // 지금 화면의 목록 상태 (한 화면에 하나)
const nomChallengeText = t => CH_BY_TITLE.has(t.challenge) ? mText(CH_BY_TITLE.get(t.challenge), "title") : t.challenge;
// 카드 틀만 만든다. 화면에 붙인 뒤 bindNominees() 로 내용을 채운다. 목록이 비면 아무것도 그리지 않는다.
function nomineeCard(state, officialLink = false) {
  nom = state;
  if (!state.list.length) return "";
  return `<div class="card nom"><div class="card-h list-head"><div class="h-line"><h2>${L.nomineesTitle}</h2><p id="nom-sub"></p></div>${officialLink ? `<a class="ext" href="${NOMINEES_URL}" target="_blank" rel="noopener">${L.officialAward}</a>` : ""}</div>
    <div class="card-c" style="padding-top:0"><div id="nomlist"><div class="pager"><div class="tsearch"><span id="nom-chip"></span><input id="nom-q" type="search" placeholder="${L.nomineesSearchPh}" value="${esc(state.q)}"></div><span class="pbtns"></span></div><div id="nom-table"></div></div></div></div>`;
}
function bindNominees() {
  const box = $("nomlist");
  if (!box) return;
  const card = box.closest(".card");
  $("nom-q").addEventListener("input", e => { nom.q = e.target.value.trim().toLowerCase(); nom.page = 1; drawNominees(); scrollToTop(card); });
  box.addEventListener("click", e => {
    const f = e.target.closest("[data-challenge], [data-region]");
    if (f) { Object.assign(nom, f.dataset.challenge !== undefined ? { challenge: f.dataset.challenge } : { region: f.dataset.region }, { page: 1 }); drawNominees(); scrollToTop(card); return; }
    const chip = e.target.closest("#nom-chip button");
    if (chip) { Object.assign(nom, { [chip.dataset.clear]: "", page: 1 }); drawNominees(); return; }
    const b = e.target.closest("button[data-p]");
    if (b && !b.disabled) { nom.page = +b.dataset.p; drawNominees(); scrollToTop(card); }
  });
  drawNominees();
}
function drawNominees() {
  const showChallenge = nom.scope !== NomineeScope.CHALLENGE, showRegion = nom.scope !== NomineeScope.REGION;
  const cols = 4 + showChallenge + showRegion;
  const rows = nomineeRows(nom);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const page = nom.page = clamp(nom.page, 1, pages);
  const start = (page - 1) * PAGE_SIZE, shown = rows.slice(start, start + PAGE_SIZE);
  const chosen = CH_BY_TITLE.get(nom.challenge);
  $("nom-chip").innerHTML = (nom.challenge ? `<button class="chip" type="button" data-clear="challenge" title="${L.clearChallenge}"><span class="lbl">${L.challenge}: ${esc(chosen ? mText(chosen, "title") : nom.challenge)}</span><span class="x">✕</span></button>` : "")
    + (nom.region ? `<button class="chip" type="button" data-clear="region" title="${L.clearRegion}"><span class="lbl">${L.region}: ${esc(nom.region)}</span><span class="x">✕</span></button>` : "");
  $("nom-q").style.paddingLeft = nom.challenge || nom.region ? `${$("nom-chip").offsetWidth + 14}px` : "";
  $("nom-sub").textContent = `(${L.teamListSub(n(rows.length), PAGE_SIZE)})`;
  $("nomlist").querySelector(".pbtns").innerHTML = pages > 1 ? pagerButtons(page, pages) : "";
  const search = nomSearch(nom), href = t => esc(teamHref(t, NOMINEE_TEAM_SCOPE[nom.scope], search));
  $("nom-table").innerHTML = `<div class="tscroll"><table>
    <colgroup><col style="width:64px"><col>${showChallenge ? `<col style="width:28%">` : ""}${showRegion ? `<col style="width:14%">` : ""}<col style="width:${showChallenge && showRegion ? 24 : 32}%"><col style="width:120px"></colgroup>
    <thead><tr><th class="num">${L.no}</th><th>${L.team}</th>${showChallenge ? `<th>${L.challenge}</th>` : ""}${showRegion ? `<th>${L.region}</th>` : ""}<th>${L.projectName}</th><th class="num">${L.members}</th></tr></thead>
    <tbody>${shown.map((t, i) => `<tr class="go" data-href="${href(t)}"><td class="num">${start + i + 1}</td><td><div class="tname">${avatar(t)}<a class="name" href="${href(t)}">${esc(t.name)}</a></div></td>
      ${showChallenge ? `<td title="${esc(L.clickChallengeHint)}"><span class="rgn" data-challenge="${esc(t.challenge)}">${esc(nomChallengeText(t))}</span></td>` : ""}${showRegion ? `<td title="${esc(L.clickRegionHint)}"><span class="rgn" data-region="${esc(t.region)}">${esc(t.region)}</span></td>` : ""}<td title="${esc(t.projectName)}">${t.projectName ? esc(t.projectName) : `<span class="no">-</span>`}</td>
      <td class="num">${t.members ?? "-"}</td></tr>`).join("")}
    ${rows.length ? "" : `<tr><td class="empty-row" colspan="${cols}">${L.noTeamMatch}</td></tr>`}${nom.list.length > PAGE_SIZE ? blankRows(Math.max(shown.length, 1), cols) : ""}</tbody></table></div>`;
}
function scheduleCard() {
  const today = new Date().toLocaleDateString("sv");  // 현지 날짜 YYYY-MM-DD
  const items = AWARD_SCHEDULE.filter(e => e.date >= today);
  if (!items.length) return "";
  const fmt = new Intl.DateTimeFormat(lang === Lang.KO ? "ko-KR" : "en-US", { year: "numeric", month: "long", day: "numeric" });
  return `<div class="card schedule"><div class="card-h"><h2>${L.scheduleTitle}</h2></div><div class="card-c"><ul>${items.map(e =>
    `<li><time datetime="${e.date}">${fmt.format(new Date(`${e.date}T00:00`))}</time><span>${esc(e.label())}</span></li>`).join("")}</ul></div></div>`;
}
function renderAwards() {
  mounted = null;
  setView(Nav.AWARDS, L.navAwards);
  app.innerHTML = `<h1>${L.navAwards}</h1><p class="lead">${L.nomineesLead(n(NOMINEES.length))}</p>${scheduleCard()}${nomineeCard(awardsNominees, true)}`;
  bindNominees();
}

/* ---------- 북마크 ---------- */
// 북마크한 팀 슬러그를 추가한 순서대로 이 브라우저(localStorage)에 둔다. 데이터에 없는 슬러그는 읽을 때 버린다.
const BOOKMARKS_KEY = "bookmarks";
// GTM(dataLayer)으로 보내는 이벤트 이름. GTM에서 이 이름의 맞춤 이벤트 트리거로 GA4 이벤트 태그를 건다.
const BookmarkEvent = Object.freeze({ ADD: "bookmark_add", REMOVE: "bookmark_remove" });
let bookmarks = (() => {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(BOOKMARKS_KEY)); } catch {}
  return Array.isArray(saved) ? saved.filter(s => TEAM_BY_SLUG.has(s)) : [];
})();
// 북마크한 팀을 챌린지별로 묶는다: [챌린지 title, 팀 목록(추가한 순서)]. 챌린지는 데이터의 챌린지 순서를 따르고 모르는 챌린지는 맨 뒤다.
// 이전/다음 팀과 북마크 표도 이 순서를 따라야 화면의 목록과 이동 순서가 같다.
const bookmarkGroups = () => {
  const groups = new Map();
  bookmarks.map(s => TEAM_BY_SLUG.get(s)).forEach(t => (groups.get(t.challenge) || groups.set(t.challenge, []).get(t.challenge)).push(t));
  const rank = title => { const i = D.challenges.findIndex(c => c.title === title); return i < 0 ? Infinity : i; };
  return [...groups].sort((a, b) => rank(a[0]) - rank(b[0]));
};
const bookmarkedTeams = () => bookmarkGroups().flatMap(([, ts]) => ts);
const BookmarkIcon = svg('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>');
// 헤더의 북마크 버튼: 검색창처럼 가운데 창에 북마크한 팀 목록을 띄운다. 북마크가 없으면 추가하는 방법을 안내한다.
document.body.insertAdjacentHTML("beforeend", `<div id="bm" class="gs"><div class="gs-box" role="dialog" aria-modal="true"><div class="bm-h"></div><ul id="bm-list"></ul></div></div>`);
function bmToggle(open) {
  if (open) {
    $("gs").classList.remove("open");
    $("bm").querySelector(".bm-h").textContent = `${L.bookmark} (${n(bookmarks.length)})`;
    $("bm-list").innerHTML = bookmarks.length ? bookmarkGroups().map(([title, ts]) => `<li class="gs-h">${esc(nomChallengeText(ts[0]))} (${n(ts.length)})</li>${ts.map(t => `<li><a class="gs-item" href="${esc(teamHref(t, TeamScope.BOOKMARKS))}">${avatar(t)}<span class="n">${esc(t.name)}</span><span class="s">${esc(t.region)}</span></a></li>`).join("")}`).join("") : `<li class="gs-empty">${L.noBookmarks}</li>`;
  }
  $("bm").classList.toggle("open", open);
}
$("bm-open").addEventListener("click", () => bmToggle(true));
$("bm-list").addEventListener("click", e => { if (e.target.closest("a")) bmToggle(false); });
$("bm").addEventListener("mousedown", e => { if (e.target === $("bm")) bmToggle(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && $("bm").classList.contains("open")) bmToggle(false); });
// 모바일: 햄버거 버튼으로 우측 사이드 메뉴를 열고, 헤더에서 숨긴 메뉴·버튼을 여기서 쓴다
const sideToggle = open => {
  $("side").classList.toggle("open", open);
  document.documentElement.classList.toggle("side-open", open);  // 메뉴가 열려 있는 동안 뒤 페이지 스크롤 잠금
};
$("menu-open").addEventListener("click", () => sideToggle(true));
$("side-close").addEventListener("click", () => sideToggle(false));
$("side").querySelector(".scrim").addEventListener("click", () => sideToggle(false));
$("side").addEventListener("click", e => {
  if (e.target.closest("nav a")) return sideToggle(false);
  const proxy = e.target.closest("[data-proxy]");
  if (proxy) { if (proxy.dataset.proxy !== "lang") sideToggle(false); $(proxy.dataset.proxy).click(); }
});
addEventListener("keydown", e => { if (e.key === "Escape") sideToggle(false); });
const paintBookmark = (b, on) => { b.setAttribute("aria-pressed", on); b.title = on ? L.bookmarkRemove : L.bookmarkAdd; };
const bookmarkButton = slug => {
  const on = bookmarks.includes(slug);
  return `<button type="button" class="bm" data-slug="${esc(slug)}" aria-pressed="${on}" title="${on ? L.bookmarkRemove : L.bookmarkAdd}">${BookmarkIcon}<span>${L.bookmark}</span></button>`;
};
// 토스트: 화면 위 가운데에 잠깐 보였다가 사라진다. 이미 떠 있으면 기존 토스트가 사라진 뒤에 새 문구가 나타난다 (겹치지 않게).
const TOAST_MS = 2000, TOAST_HIDE_MS = 250;  // TOAST_HIDE_MS 는 CSS 의 사라지는 전환 시간과 맞춘다
document.body.insertAdjacentHTML("beforeend", `<div id="toast" class="toast" role="status" aria-live="polite"></div>`);
let toastTimer = 0, toastRevealTimer = 0, toastNext = "";
function toast(text) {
  const el = $("toast");
  toastNext = text;
  if (toastRevealTimer) return;  // 사라지는 중이면 새 문구만 바꿔 둔다
  clearTimeout(toastTimer);
  const reveal = () => {
    toastRevealTimer = 0;
    el.textContent = toastNext;
    el.classList.add("show");
    toastTimer = setTimeout(() => el.classList.remove("show"), TOAST_MS);
  };
  if (el.classList.contains("show") && !reduceMotion.matches) { el.classList.remove("show"); toastRevealTimer = setTimeout(reveal, TOAST_HIDE_MS); }
  else reveal();
}
// 팀 페이지의 버튼(넓은 화면 카드·좁은 화면 막대 두 벌)을 함께 바꾼다. 화면은 다시 그리지 않으므로 북마크 목록에서 빼도 지금 팀 페이지는 그대로 둔다.
function toggleBookmark(slug) {
  const on = !bookmarks.includes(slug), t = TEAM_BY_SLUG.get(slug);
  bookmarks = on ? [...bookmarks, slug] : bookmarks.filter(s => s !== slug);
  try { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks)); } catch {}
  window.dataLayer?.push({ event: on ? BookmarkEvent.ADD : BookmarkEvent.REMOVE, team_slug: slug, team_name: t.name, team_challenge: t.challenge, team_region: t.region, team_country: t.country });
  app.querySelectorAll(`button.bm[data-slug="${CSS.escape(slug)}"]`).forEach(b => paintBookmark(b, on));
  toast(on ? L.bookmarkAdded : L.bookmarkRemoved);
}
document.addEventListener("click", e => { const b = e.target.closest("button.bm"); if (b) toggleBookmark(b.dataset.slug); });
const BOOKMARK_COLS = 6;  // 북마크 표의 열 수 (번호·팀·챌린지·지역·프로젝트명·팀원 수)
function renderBookmarks() {
  mounted = null;
  setView(Nav.BOOKMARKS, L.navBookmarks);
  const teams = bookmarkedTeams(), href = t => esc(teamHref(t, TeamScope.BOOKMARKS));
  app.innerHTML = `<h1>${L.navBookmarks}</h1><p class="lead">${L.bookmarksLead(n(teams.length))}</p>
    ${teams.length ? `<div class="card"><div class="card-c"><div class="tscroll"><table>
    <colgroup><col style="width:64px"><col><col style="width:24%"><col style="width:14%"><col style="width:22%"><col style="width:120px"></colgroup>
    <thead><tr><th class="num">${L.no}</th><th>${L.team}</th><th>${L.challenge}</th><th>${L.region}</th><th>${L.projectName}</th><th class="num">${L.members}</th></tr></thead>
    <tbody>${teams.map((t, i) => `<tr class="go" data-href="${href(t)}"><td class="num">${i + 1}</td><td><div class="tname">${avatar(t)}<a class="name" href="${href(t)}">${esc(t.name)}</a>${tierMark(t)}</div></td>
      <td title="${esc(nomChallengeText(t))}">${esc(nomChallengeText(t))}</td><td title="${esc(t.region)}">${esc(t.region)}</td><td title="${esc(t.projectName)}">${t.projectName ? esc(t.projectName) : `<span class="no">-</span>`}</td><td class="num">${t.members ?? "-"}</td></tr>`).join("")}</tbody></table></div></div></div>`
    : `<div class="empty">${L.noBookmarks}</div>`}`;
}

/* ---------- 소개 ---------- */
function renderAbout() {
  mounted = null;
  setView(Nav.ABOUT, L.navAbout);
  app.innerHTML = `<h1>${L.aboutTitle}</h1>
    <div class="card"><div class="card-c">${L.aboutBody.map(p => `<p class="desc">${p}</p>`).join("")}
      <a class="ext" href="${BASE}" target="_blank" rel="noopener">${L.aboutOfficial}</a></div></div>
    <div class="card notice"><div class="card-h"><h2>${L.aboutNoticeTitle}</h2></div><div class="card-c"><p class="desc">${L.aboutNotice}</p></div></div>
    <div class="card notice"><div class="card-h"><h2>${L.aboutReportTitle}</h2></div><div class="card-c"><p class="desc">${L.aboutReport}</p><a class="ext" href="${REPO_URL}" target="_blank" rel="noopener">${L.repoLink}</a></div></div>`;
}

/* ---------- 라이선스 ---------- */
function renderLicense() {
  mounted = null;
  setView(Nav.LICENSE, "License");
  app.innerHTML = `<h1>License</h1>${LICENSES.map(w => `<div class="card notice"><div class="card-h"><h2><a href="${w.url}" target="_blank" rel="noopener">${esc(w.name)}</a></h2></div><div class="card-c"><p class="desc">${esc(w.by)}</p><a class="ext" href="${w.licenseUrl}" target="_blank" rel="noopener">${esc(w.license)}</a></div></div>`).join("")}`;
}

/* ---------- 라우터 ---------- */
let lastView = "";
function route() {
  syncZoomLock();  // 확대한 채 다른 화면으로 가면 카드가 사라지므로 스크롤 잠금도 푼다
  let [, kind, slug, p, team] = location.pathname.split("/").map(decodeURIComponent);
  if (!kind) { history.replaceState(null, "", document.querySelector("nav a").getAttribute("href")); return route(); }  // / 는 언제나 헤더의 첫 번째 탭으로 간다
  if (kind === "mission" && slug) { kind = CHALLENGES_PATH; history.replaceState(null, "", challengeHref(slug, p)); }  // 예전 /mission/ 주소
  // 들어온 목록이 없는 /teams/<팀> (예전 주소)은 그 팀의 챌린지 목록 아래 주소로 옮긴다
  const legacyTeam = kind === TEAMS_PATH && slug && TEAM_BY_SLUG.get(slug);
  if (legacyTeam && !teamHref(legacyTeam).startsWith(`/${TEAMS_PATH}/`)) { history.replaceState(null, "", teamHref(legacyTeam)); return route(); }
  if ((kind === AWARDS_PATH || kind === BOOKMARKS_PATH) && slug === TEAMS_PATH) [slug, p, team] = ["", TEAMS_PATH, p];  // /awards/teams/<팀>, /bookmarks/teams/<팀> 에는 상위 조각이 없다
  if (p !== TEAMS_PATH) team = "";
  const view = `${kind}/${slug}/${team}`;
  const toTeam = team && Object.values(TeamScope).includes(kind);
  const show = () => {
    if (view !== lastView) scrollTo(0, 0);  // 다른 화면으로 갈 때만 맨 위로
    lastView = view;
    if (toTeam) renderTeam(team, kind, slug);
    else if (kind === CHALLENGES_PATH && slug) renderChallenge(slug, parseInt(p, 10) || 1);
    else if (kind === CHALLENGES_PATH) { mounted = null; renderChallengeList(); }
    else if (kind === AWARDS_PATH) renderAwards();
    else if (kind === BOOKMARKS_PATH) renderBookmarks();
    else if (kind === TEAMS_PATH && slug) renderTeam(slug);
    else if (kind === "about") renderAbout();
    else if (kind === "license") renderLicense();
    else if (kind === "regions" && slug) renderRegion(slug);
    else if (kind === "regions") { mounted = null; renderRegionList(); }
    else renderStats();
  };
  // 팀 페이지에서 팀 페이지로 갈 때는 팀 이동 막대가 사라졌다 다시 올라오지 않고, 히어로 애니메이션으로 제자리에서 이어서 바뀐다 (페이지 나머지는 바로 바뀐다)
  if (!toTeam || !app.querySelector(".team-pager") || !document.startViewTransition || reduceMotion.matches) return show();
  const root = document.documentElement;
  root.classList.add(PAGER_VT_CLASS);
  document.startViewTransition(() => { show(); app.querySelectorAll(".team-pager").forEach(el => el.classList.add("kept")); })
    .finished.finally(() => root.classList.remove(PAGER_VT_CLASS));
}
const PAGER_VT_CLASS = "pager-vt";
const go = path => { history.pushState(null, "", path); route(); };
// 내부 링크(<a href="/...">)와 챌린지 페이지네이션 버튼: 페이지를 새로 불러오지 않고 라우팅만 한다
document.addEventListener("click", e => {
  const a = e.target.closest("a[href^='/']");
  if (a && !a.target && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { e.preventDefault(); go(a.getAttribute("href")); return; }
  const row = e.target.closest("[data-href]");
  if (row && !e.target.closest("a, button, [data-region], [data-challenge]") && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { go(row.dataset.href); return; }
  const b = e.target.closest("#list button[data-p]");
  if (b && !b.disabled) { go(challengeHref(mounted.slug, b.dataset.p)); scrollToTop($("list").closest(".card")); }
});
// 데모·프로젝트 카드 확대/축소 (Esc 로도 닫는다)
// 확대 중에는 뒤 페이지가 스크롤되지 않게 잠근다. 스크롤바가 사라지며 화면이 밀리지 않도록 그 폭만큼 오른쪽을 채운다.
function syncZoomLock() {
  const root = document.documentElement, on = !!document.querySelector(".zoomable.zoomed");
  root.style.paddingRight = on ? `${innerWidth - root.clientWidth}px` : "";
  root.classList.toggle("zoom-lock", on);
}
const setZoom = (card, on) => {
  const apply = () => {
    card.classList.toggle("zoomed", on);
    const b = card.querySelector("button.zoom-btn");
    b.title = b.ariaLabel = on ? L.unzoom : L.zoom;
    syncZoomLock();
  };
  // 히어로 애니메이션: View Transitions 로 카드가 제자리에서 화면 가득까지(또는 그 반대로) 이어서 변한다. 미지원·모션 줄이기면 바로 바꾼다.
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  card.style.viewTransitionName = "zoom-card";
  document.startViewTransition(apply).finished.finally(() => { card.style.viewTransitionName = ""; });
};
document.addEventListener("click", e => {
  const b = e.target.closest("button.zoom-btn");
  if (b) { const c = b.closest(".zoomable"); setZoom(c, !c.classList.contains("zoomed")); }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") document.querySelectorAll(".zoomable.zoomed").forEach(c => setZoom(c, false));
});
// 팀 페이지에서 ← → 키로 이전/다음 팀으로 간다 (입력 중이거나 카드를 확대했거나 조합키를 누르면 무시)
// 숫자 키는 n번째 팀으로 간다. 여러 자리를 칠 수 있게 마지막 숫자 뒤 PAGER_DIGIT_WAIT_MS 동안 다음 숫자가 없으면 그때 이동한다 (범위를 넘으면 처음/끝 팀).
const PAGER_KEYS = Object.freeze({ ArrowLeft: "prev", ArrowRight: "next" });
const PAGER_DIGIT_WAIT_MS = 300;
let pagerDigits = "", pagerDigitTimer = 0;
const clearPagerDigits = () => { clearTimeout(pagerDigitTimer); pagerDigits = ""; };
const goPagerDigits = () => {
  const ctx = app.querySelector(".team-pager") && pagerCtx, i = clamp(parseInt(pagerDigits, 10), 1, ctx?.teams.length ?? 1) - 1;
  clearPagerDigits();
  const href = ctx && teamHref(ctx.teams[i], ctx.scope, ctx.search);
  if (href && href !== location.pathname + location.search) go(href);
};
document.addEventListener("keydown", e => {
  const dir = PAGER_KEYS[e.key], digit = /^[0-9]$/.test(e.key);
  if ((!dir && !digit) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
  if (e.target.closest?.("input, textarea, select, [contenteditable]") || document.querySelector(".zoomable.zoomed") || !app.querySelector(".team-pager")) return;
  if (digit) { e.preventDefault(); clearTimeout(pagerDigitTimer); pagerDigits += e.key; pagerDigitTimer = setTimeout(goPagerDigits, PAGER_DIGIT_WAIT_MS); return; }
  clearPagerDigits();
  const a = app.querySelector(`.team-pager a.${dir}`);
  if (a) { e.preventDefault(); go(a.getAttribute("href")); }
});
// 제목줄이 카드 윗단에서 떨어져 헤더 아래에 붙어 있는 동안(.stuck)에는 윗모서리 둥글기를 없앤다. 카드 안에 있을 때만 카드 모서리에 맞춰 둥글다.
let stuckFrame = 0;
const syncStuck = () => {
  stuckFrame = 0;
  document.querySelectorAll(".team-sec>.card-h").forEach(h => {
    const c = h.parentElement;
    h.classList.toggle("stuck", h.getBoundingClientRect().top - c.getBoundingClientRect().top - c.clientTop > 1);
  });
  syncToc();
};
addEventListener("scroll", () => { stuckFrame ||= requestAnimationFrame(syncStuck); }, { passive: true });
// 좁은 화면의 팀 이동 막대: 아래로 스크롤하면 숨기고, 위로 스크롤하거나 맨 위에 오면 다시 보여 준다
const DOCK_SCROLL_MIN = 8;  // 이만큼(px) 움직였을 때만 방향을 본다 (작은 흔들림 무시)
let dockY = scrollY;
addEventListener("scroll", () => {
  const dock = app.querySelector(".team-pager.dock"), y = Math.max(scrollY, 0);
  if (!dock || (Math.abs(y - dockY) < DOCK_SCROLL_MIN && y > 0)) return;
  dock.classList.toggle("hide", y > dockY && y > 0);
  dockY = y;
}, { passive: true });
addEventListener("popstate", route);
$("lang").addEventListener("click", () => {
  lang = lang === Lang.KO ? Lang.EN : Lang.KO;
  L = STRINGS[lang];
  try { localStorage.setItem(LANG_KEY, lang); } catch {}
  mounted = null;  // 머리글이 캐시되어 있으므로 다시 그린다
  route();
});
// 전역 검색 (Cmd/Ctrl+K): 챌린지·지역·팀 이름으로 찾아 해당 페이지로 이동
const SearchKind = Object.freeze({ CHALLENGE: "challenge", REGION: "region", TEAM: "team" });
const SEARCH_MAX = Object.freeze({ [SearchKind.CHALLENGE]: 5, [SearchKind.REGION]: 6, [SearchKind.TEAM]: 8 });
const CHALLENGE_TEAMS = count(T, t => t.challenge);  // 챌린지 title -> 제출 팀 수 (지역은 r.submitted)
// 이모지 이름 팀은 글자로 검색할 수 없으므로 이름 -> 검색 별칭을 둔다
const TEAM_NAME_ALIASES = Object.freeze({ "🐱": "cat kitty kitten neko 고양이 냥이 야옹" });
const SEARCH_INDEX = [
  // 챌린지 제목은 언어별로 다르므로 표시명은 현재 언어로 읽고, 검색 키에는 두 언어 제목을 모두 넣는다
  ...D.challenges.map(c => ({ kind: SearchKind.CHALLENGE, get name() { return mText(c, "title"); }, get sub() { return L.unitTeams(n(CHALLENGE_TEAMS.get(c.title) || 0)); }, key: Object.values(Lang).map(l => CHALLENGE_TEXT[l][c.slug]?.title || "").concat(c.title).join(" ").toLowerCase(), href: challengeHref(c.slug) })),
  ...REG.map(r => ({ kind: SearchKind.REGION, name: r.name, get sub() { return `${r.country} · ${L.unitTeams(n(r.submitted))}`; }, key: `${r.name} ${r.country}`.toLowerCase(), href: `/regions/${encodeURIComponent(r.slug)}` })),
  ...T.map(t => ({ kind: SearchKind.TEAM, name: t.name, sub: t.region, ctx: t.region.toLowerCase(), alias: TEAM_NAME_ALIASES[t.name] || "", key: `${t.name} ${TEAM_NAME_ALIASES[t.name] || ""}`.trim().toLowerCase(), href: teamHref(t), team: t }))
];
document.body.insertAdjacentHTML("beforeend", `<div id="gs" class="gs"><div class="gs-box" role="dialog" aria-modal="true"><label class="gs-in"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="gs-q" type="search" autocomplete="off" spellcheck="false"><kbd id="gs-kbd"></kbd></label><ul id="gs-list" role="listbox"></ul></div></div>`);
$("gs-kbd").textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K";
let gsActive = 0;
const gsItems = () => [...document.querySelectorAll("#gs-list .gs-item")];
const gsMark = i => { const items = gsItems(); if (!items.length) return; gsActive = (i + items.length) % items.length; items.forEach((el, k) => el.classList.toggle("on", k === gsActive)); items[gsActive].scrollIntoView({ block: "nearest" }); };
function gsRender() {
  const words = $("gs-q").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) { $("gs-list").innerHTML = ""; return; }
  const groups = [[SearchKind.CHALLENGE, L.searchChallenges], [SearchKind.REGION, L.searchRegions], [SearchKind.TEAM, L.searchTeams]].map(([kind, title]) => {
    // 공백으로 나눈 단어가 모두 맞아야 한다 (예: "cat seoul" = 이름 cat + 지역 seoul).
    // 팀은 이름/별칭(key)뿐 아니라 지역(ctx)으로도 찾는다 (예: "seoul" = 서울 팀 전체).
    const hits = SEARCH_INDEX.filter(x => x.kind === kind && words.every(w => x.key.includes(w) || x.ctx?.includes(w)));
    const aliased = hits.filter(x => x.alias);  // 별칭 팀(🐱)은 검색에 걸리기만 하면 항상 맨 위 (상한에 잘리지 않게)
    const starts = hits.filter(x => !aliased.includes(x) && x.name.toLowerCase().startsWith(words[0]));
    return [title, [...aliased, ...starts, ...hits.filter(x => !aliased.includes(x) && !starts.includes(x))].slice(0, SEARCH_MAX[kind]), hits.length];
  }).filter(([, items]) => items.length);
  $("gs-list").innerHTML = groups.length ? groups.map(([title, items, total]) => `<li class="gs-h">${title} (${n(total)})</li>${items.map(x => `<li class="gs-item" role="option" data-href="${esc(x.href)}">${x.team ? avatar(x.team) : ""}<span class="n">${esc(x.name)}</span><span class="s">${esc(x.sub)}</span></li>`).join("")}`).join("") : `<li class="gs-empty">${L.searchEmpty}</li>`;
  gsMark(0);
}
function gsToggle(open) {
  if (open) bmToggle(false);
  $("gs").classList.toggle("open", open);
  if (open) { $("gs-q").value = ""; gsRender(); $("gs-q").focus(); }
}
const gsPick = el => { if (!el) return; gsToggle(false); go(el.dataset.href); };
$("gs-open").addEventListener("click", () => gsToggle(true));
$("gs-q").addEventListener("input", gsRender);
$("gs-q").addEventListener("keydown", e => {
  if (e.isComposing) return;  // 한글 조합 중 Enter/방향키는 입력기가 쓴다
  if (e.key === "ArrowDown") { e.preventDefault(); gsMark(gsActive + 1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); gsMark(gsActive - 1); }
  else if (e.key === "Enter") { e.preventDefault(); gsPick(gsItems()[gsActive]); }
});
$("gs-list").addEventListener("click", e => gsPick(e.target.closest(".gs-item")));
$("gs-list").addEventListener("mousemove", e => { const el = e.target.closest(".gs-item"); if (el && gsItems().indexOf(el) !== gsActive) gsMark(gsItems().indexOf(el)); });
$("gs").addEventListener("mousedown", e => { if (e.target === $("gs")) gsToggle(false); });
addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); gsToggle(!$("gs").classList.contains("open")); }
  else if (e.key === "Escape" && $("gs").classList.contains("open")) gsToggle(false);
});
// 404.html 이 보낸 ?p=/경로 를 주소창의 실제 경로로 복원하고, 옛 #/경로 링크도 새 경로로 바꾼다
const redirected = new URLSearchParams(location.search).get("p") || (location.hash.startsWith("#/") && location.hash.slice(1));
if (redirected) history.replaceState(null, "", redirected);
route();
