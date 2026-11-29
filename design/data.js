// Shared cat photo data for NyangMunity gallery variants.
// Photos are real Unsplash URLs; sized via Unsplash's image API.
// Breeds and Korean copy align with PRD §F2 (이미지 갤러리).

const U = (id, w = 600) => `https://images.unsplash.com/${id}?w=${w}&auto=format&fit=crop&q=80`;

// id, breed_kr, ratio (h/w), likes, author, breed_en
const CATS = [
  ['photo-1514888286974-6c03e2ca1dba', '코리안숏헤어', 1.0,  342, 'mochi__', 'Domestic SH', '낮잠 자는 토토'],
  ['photo-1592194996308-7b43878e84a6', '러시안블루',   1.4,  1248,'gureum_kr','Russian Blue', '회색빛 우아함'],
  ['photo-1495360010541-f48722b34f7d', '믹스묘',       0.75, 89,  'koong__', 'Mixed', '오후 햇볕에서'],
  ['photo-1533738363-b7f9aef128ce',   '코리안숏헤어', 1.25, 567, 'haru_cat','Domestic SH', '치즈 태비'],
  ['photo-1574158622682-e40e69881006', '먼치킨',       0.9,  2104,'munchie',  'Munchkin', '아기 먼치킨'],
  ['photo-1492370284958-c20b15c692d2', '브리티시숏헤어',1.15,733, 'soboro',  'British SH', '도도한 눈빛'],
  ['photo-1548247416-ec66f4900b2e',   '페르시안',     1.0,  445, 'snowball','Persian', '눈송이'],
  ['photo-1583337130417-3346a1be7dee', '메인쿤',       1.3,  1567,'leo_lion','Maine Coon', '레오'],
  ['photo-1606214174585-fe31582dc6ee', '아메리칸쇼트헤어',0.95,287, 'odong', 'American SH', '오동이'],
  ['photo-1543852786-1cf6624b9987',   '코리안숏헤어', 1.2,  912, 'yawn_kr', 'Domestic SH', '하품'],
  ['photo-1518791841217-8f162f1e1131', '브리티시숏헤어',1.0, 1842,'milkyway','British SH', '은하수'],
  ['photo-1561948955-570b270e7c36',   '봄베이',       1.5,  654, 'noir',    'Bombay', '검은 그림자'],
  ['photo-1494256997604-768d1f608cac', '노르웨이숲',   1.1,  421, 'forest_n','Norwegian Forest', '숲의 왕자'],
  ['photo-1573865526739-10659fec78a5', '터키시앙고라', 1.0,  398, 'silver_',  'Turkish Angora', '실버 화이트'],
  ['photo-1488740304459-45c4277e7daf', '믹스묘',       0.85, 167, 'bona_',   'Mixed', '보나'],
  ['photo-1511044568932-338cba0ad803', '코리안숏헤어', 1.35, 1023,'mocha_',  'Domestic SH', '모카'],
  ['photo-1513245543132-31f507417b26', '아메리칸쇼트헤어',1.0,289, 'tabby_',  'American SH', '태비'],
  ['photo-1535930891776-0c2dfb7fda1a', '스코티시폴드', 0.95, 1156,'cookie__','Scottish Fold', '쿠키'],
  ['photo-1519052537078-e6302a4968d4', '코리안숏헤어', 1.45, 234, 'gureum2', 'Domestic SH', '구름이'],
  ['photo-1572188863110-46d457c9234d', '랙돌',         1.15, 678, 'ragdoll_','Ragdoll', '랙돌 베베'],
  ['photo-1453365607868-7deed8cc7d26', '코리안숏헤어', 1.0,  511, 'cheese__','Domestic SH', '치즈'],
  ['photo-1571566882372-1598d88abd90', '봄베이',       1.25, 832, 'shadow_', 'Bombay', '쉐도우'],
  ['photo-1583795128727-6ec3642408f8', '먼치킨',       0.8,  445, 'short_l', 'Munchkin', '짧은 다리'],
  ['photo-1606214174585-fe31582dc6ee', '믹스묘',       1.05, 312, 'odong2',  'Mixed', '쫀득이'],
].map(([id, breed, ratio, likes, author, breed_en, name]) => ({
  id, breed, ratio, likes, author, breed_en, name,
  url: U(id, 800),
  url_sm: U(id, 400),
  url_lg: U(id, 1200),
}));

const BREEDS = [
  ['전체', null],
  ['코리안숏헤어', 'Domestic SH'],
  ['러시안블루', 'Russian Blue'],
  ['먼치킨', 'Munchkin'],
  ['스코티시폴드', 'Scottish Fold'],
  ['페르시안', 'Persian'],
  ['메인쿤', 'Maine Coon'],
  ['브리티시숏헤어', 'British SH'],
  ['노르웨이숲', 'Norwegian Forest'],
  ['랙돌', 'Ragdoll'],
  ['터키시앙고라', 'Turkish Angora'],
  ['봄베이', 'Bombay'],
  ['믹스묘', 'Mixed'],
];

const POPULAR_TAGS = [
  '#식빵자세', '#골골송', '#츄르먹방', '#박스고양이', '#창문냥', '#캣휠',
  '#형제냥이', '#아기냥', '#스트레칭', '#카메라응시', '#장난감',
];

// ───────── Community board ─────────

// 카테고리 (PRD F3.3)
const POST_CATEGORIES = [
  { id: 'all',    label: '전체',  icon: 'layout-grid' },
  { id: 'free',   label: '자유',  icon: 'message-circle' },
  { id: 'brag',   label: '자랑',  icon: 'sparkles' },
  { id: 'ask',    label: '질문',  icon: 'help-circle' },
  { id: 'health', label: '건강',  icon: 'stethoscope' },
  { id: 'train',  label: '훈련',  icon: 'graduation-cap' },
  { id: 'gear',   label: '용품',  icon: 'package' },
];

const CAT_LABEL = Object.fromEntries(POST_CATEGORIES.map(c => [c.id, c.label]));

// Authors — reused from gallery authors + a few new ones
const AUTHORS = {
  'mochi__':   { name: '모찌맘',      cat: '코리안숏헤어',   avatarColor: ['#8b5cf6', '#3b3b56'] },
  'gureum_kr': { name: '구름이아빠',  cat: '러시안블루',     avatarColor: ['#6366f1', '#1e1e3a'] },
  'haru_cat':  { name: '하루',        cat: '코리안숏헤어',   avatarColor: ['#f59e0b', '#3a2a1e'] },
  'munchie':   { name: '먼치킨러버',  cat: '먼치킨',         avatarColor: ['#ec4899', '#3a1e2e'] },
  'soboro':    { name: '소보로집사',  cat: '브리티시숏헤어', avatarColor: ['#94a3b8', '#1e2a3a'] },
  'leo_lion':  { name: '레오',        cat: '메인쿤',         avatarColor: ['#d97706', '#3a2a1e'] },
  'odong':     { name: '오동맘',      cat: '아메리칸쇼트헤어', avatarColor: ['#10b981', '#1e3a2a'] },
  'cookie__':  { name: '쿠키누나',    cat: '스코티시폴드',   avatarColor: ['#f43f5e', '#3a1e2a'] },
  'milkyway':  { name: '은하수',      cat: '브리티시숏헤어', avatarColor: ['#0ea5e9', '#1e2a3a'] },
  'noir':      { name: '느와르',      cat: '봄베이',         avatarColor: ['#525252', '#1a1a1a'] },
  'forest_n':  { name: '숲지기',      cat: '노르웨이숲',     avatarColor: ['#16a34a', '#1e3a2a'] },
  'silver_':   { name: '실버집사',    cat: '터키시앙고라',   avatarColor: ['#a8a29e', '#2a2a28'] },
  'shadow_':   { name: '그림자',      cat: '봄베이',         avatarColor: ['#404040', '#0e0e0e'] },
};

// Image pick helper — uses CATS by index
const _ci = (i) => CATS[i % CATS.length].url;
const _cis = (...is) => is.map(i => CATS[i % CATS.length].url);

const POSTS = [
  {
    id: 1, cat: 'brag', author: 'mochi__',
    title: '오늘 토토가 처음으로 박스에 들어갔어요',
    body: '두 달 동안 안 들어가던 박스에 갑자기 쏙. 사진 좀 보세요 너무 작아요…',
    images: _cis(0, 14, 3), ago: '12분 전', likes: 142, comments: 28, views: 1832, pinned: true,
  },
  {
    id: 2, cat: 'ask', author: 'haru_cat',
    title: '환절기인데 꾹꾹이를 평소보다 훨씬 자주 해요. 정상인가요?',
    body: '잘 때마다 30분 넘게 꾹꾹이를 하는데 이게 스트레스 신호일 수도 있나요? 작년 봄에는 이 정도는 아니었던 것 같은데… 비슷한 경험 있으신 분 의견 듣고 싶어요.',
    images: [], ago: '34분 전', likes: 18, comments: 47, views: 642, hot: true,
  },
  {
    id: 3, cat: 'health', author: 'leo_lion',
    title: '신부전 3기 진단 후 6개월, 처방식 정착기',
    body: '식이 적응에 한 달 걸렸고 지금은 안정적이에요. 같은 진단 받으신 보호자분께 정리해서 공유드립니다.',
    images: _cis(7), ago: '1시간 전', likes: 89, comments: 34, views: 1241, hot: true,
  },
  {
    id: 4, cat: 'gear',  author: 'munchie',
    title: '캣휠 3종 한 달씩 굴려본 후기 (드림 vs 펫웨이브 vs 솝)',
    body: '소음·사이즈·고양이 적응도 기준으로 비교. 결론부터 말하면 5kg 이상이면 솝, 작은 친구는 펫웨이브.',
    images: _cis(4, 12), ago: '2시간 전', likes: 211, comments: 52, views: 3128, hot: true,
  },
  {
    id: 5, cat: 'brag',  author: 'gureum_kr',
    title: '구름이 1주년 기념 사진',
    body: '오늘로 1년 됐어요. 처음 만난 날 영상 보다 또 눈물 났습니다.',
    images: _cis(1, 11, 10, 17), ago: '3시간 전', likes: 412, comments: 71, views: 4821,
  },
  {
    id: 6, cat: 'free',  author: 'cookie__',
    title: '새벽 4시 우다다 클럽 신규 가입 인사드립니다',
    body: '오늘로 7일째. 인이 박여서 이제 4시 5분 전에 자연스럽게 잠이 깹니다.',
    images: [], ago: '5시간 전', likes: 89, comments: 23, views: 712,
  },
  {
    id: 7, cat: 'train', author: 'soboro',
    title: '캣타워 꼭대기에서 안 내려와요. 사료로 유인하는 게 맞나요?',
    body: '저녁 시간 빼고는 거의 안 내려와요. 강제로 안고 내리면 스트레스 받는 것 같고…',
    images: _cis(5), ago: '6시간 전', likes: 12, comments: 19, views: 384,
  },
  {
    id: 8, cat: 'ask',   author: 'odong',
    title: '첫 입양이에요. 화장실 자리 추천 부탁드립니다',
    body: '15평 원룸이고 베란다는 없습니다. 거실 코너랑 욕실 앞 둘 중 어디가 나을까요?',
    images: [], ago: '7시간 전', likes: 8, comments: 31, views: 521,
  },
  {
    id: 9, cat: 'gear',  author: 'milkyway',
    title: '자동급식기 페퍼노트 한 달 사용기 (잠금·앱·소음)',
    body: '결론: 잠금 좋고, 앱은 평범, 소음은 새벽엔 거슬릴 수 있음. 사진/영상 첨부.',
    images: _cis(10), ago: '9시간 전', likes: 67, comments: 14, views: 891,
  },
  {
    id: 10, cat: 'brag', author: 'forest_n',
    title: '숲의 왕자, 첫 외출 사진',
    body: '캣휠도 안 타고 캣타워도 안 타던 친구가 발코니 외출 후로 표정이 달라졌어요.',
    images: _cis(12), ago: '12시간 전', likes: 233, comments: 18, views: 1742,
  },
  {
    id: 11, cat: 'health', author: 'silver_',
    title: '구토를 자주 하는 친구, 헤어볼 영양제 추천 부탁드려요',
    body: '월 5~6회 정도 구토. 사료는 헤어볼 케어로 바꿨고 빗질도 매일 합니다. 영양제 추가가 답일까요?',
    images: [], ago: '14시간 전', likes: 9, comments: 22, views: 412,
  },
  {
    id: 12, cat: 'free',  author: 'noir',
    title: '검은 고양이는 사진이 정말 어려워요',
    body: '핸드폰으로 백번 찍으면 한 장 건집니다. 같은 고민 있으신 분?',
    images: _cis(11, 21), ago: '17시간 전', likes: 178, comments: 41, views: 2103,
  },
  {
    id: 13, cat: 'train', author: 'shadow_',
    title: '클리커 트레이닝 3주차 후기 — 손 터치까지 됐어요',
    body: '하루 5분, 3주. 손가락 따라오기까지 성공. 다음은 점프 신호어 가르치는 중.',
    images: [], ago: '20시간 전', likes: 54, comments: 12, views: 678,
  },
  {
    id: 14, cat: 'gear',  author: 'haru_cat',
    title: '하악질하던 친구가 좋아하던 장난감 BEST 5',
    body: '예민한 친구라 도전했던 장난감만 30개. 그중 진짜 좋아한 5개만 정리.',
    images: _cis(3), ago: '어제', likes: 124, comments: 27, views: 1421,
  },
  {
    id: 15, cat: 'ask',   author: 'mochi__',
    title: '두 마리 합사 일주일째, 아직 하악질이 나옵니다',
    body: '격리 → 냄새 교환 → 시각 노출 순서로 진행 중. 정상 범위일까요?',
    images: [], ago: '어제', likes: 22, comments: 35, views: 612,
  },
  {
    id: 16, cat: 'brag',  author: 'leo_lion',
    title: '레오, 모델 데뷔 (캣타워 회사 광고)',
    body: '인스타로 연락 왔어요. 사료 두 박스 받기로 했습니다.',
    images: _cis(7, 6), ago: '어제', likes: 521, comments: 92, views: 6231,
  },
];

window.NM = { CATS, BREEDS, POPULAR_TAGS, POSTS, POST_CATEGORIES, CAT_LABEL, AUTHORS, U };
