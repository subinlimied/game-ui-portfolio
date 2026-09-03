export type Lang = 'ko' | 'en';
export type Text = { ko: string; en: string };
export type Shot = { f: string; ko: string; en: string };

export type Project = {
  id: string;
  index: string;
  title: string;
  accent: string;
  cover: string;
  genre: Text;
  summary: Text;
  /** 참여 기간 (YY.MM ~ YY.MM). 확인된 프로젝트에만 존재 */
  period?: string;
  role?: Text;
  release?: Text;
  team?: Text;
  focus: Text[];
  highlights?: Text[];
  gallery: Shot[];
};

const shots = (id: string, rows: [string, string, string][]): Shot[] =>
  rows.map(([f, ko, en]) => ({ f: `/library/${id}/${f}`, ko, en }));

/** 임수빈이 아트·UI/UX를 담당한 런칭 프로젝트. 데이터 출처: 임수빈_게임UIUX포트폴리오.pdf */
export const shippedTitles: Project[] = [
  {
    id: 'bounty-pang',
    index: '01',
    title: 'Bounty Pang',
    accent: '#ff8a3d',
    cover: '/library/bounty-pang/05_growth_package.webp',
    genre: { ko: '미드코어 캐주얼 슈팅', en: 'Midcore Casual Shooter' },
    period: '24.08 ~ 25.02',
    role: { ko: 'UI/UX 디자인 · 광고 소재', en: 'UI/UX Design · Ad Creative' },
    release: {
      ko: 'Google Play · App Store 출시',
      en: 'Released on Google Play & App Store',
    },
    summary: {
      ko: '런칭 준비 단계에 투입되어 메인 외 추가 컨텐츠의 UI/UX를 담당했습니다. 기획 설명만 전달받고 플로우와 레이아웃을 직접 설계해, 오픈 스펙까지 늘어나는 피처에도 일정을 지킬 수 있게 했습니다.',
      en: 'Joined during launch preparation and owned the UI/UX for content beyond the main loop. Working from spec briefings alone, I designed the flows and layouts myself so the schedule held as features kept landing before open.',
    },
    focus: [
      { ko: '컨텐츠 UI', en: 'Content UI' },
      { ko: 'BM · 패키지', en: 'BM · Packages' },
      { ko: '스킬 리뉴얼', en: 'Skill Renewal' },
      { ko: '광고 소재', en: 'Ad Creative' },
    ],
    highlights: [
      {
        ko: '기획 설명만 받고 UI 플로우와 레이아웃을 직접 설계해 추가 피처 일정을 확보',
        en: 'Designed flows and layouts directly from spec briefings, protecting the schedule for added features.',
      },
      {
        ko: '소프트런칭 후 코어 재미 개선을 위해 스킬 컨텐츠를 전면 리뉴얼 — 단순 선택형 화면을 휘장형 디자인으로 바꿔 선택 인지도를 높임',
        en: 'Rebuilt the skill content after soft launch — replacing a plain list with a crest-shaped design that made choices far easier to read.',
      },
      {
        ko: '레벨업 아이콘을 추가해 성장 실감을 강화',
        en: 'Added level-up markers so progression reads at a glance.',
      },
      {
        ko: '현상금 사냥꾼 컨셉에 맞춰 낡은 종이 · 스티커 · 나무 소재로 UI 컨셉 구축',
        en: 'Built the UI concept from worn paper, stickers and wood to match the bounty-hunter theme.',
      },
      {
        ko: '파스텔톤과 비비드 포인트 컬러를 조합해 북미 캐주얼 유저층이 부담 없이 접근할 색감을 구현',
        en: 'Paired pastels with vivid accents for a palette that reads approachable to a North American casual audience.',
      },
      {
        ko: '전투 장면과 스킬 효과가 한눈에 전달되도록 광고 소재를 기획·제작',
        en: 'Planned and produced ad creative so combat and skill payoffs land in one glance.',
      },
    ],
    gallery: shots('bounty-pang', [
      ['01_key_art.webp', '키 아트', 'Key Art'],
      ['02_uiux_overview.webp', 'UI/UX 디자인 개요', 'UI/UX Overview'],
      ['03_race_tower.webp', '컨텐츠 · 종족의 탑', 'Content · Tower of Races'],
      ['04_growth.webp', '컨텐츠 · 성장', 'Content · Progression'],
      ['05_growth_package.webp', 'BM · 성장 패키지', 'BM · Growth Package'],
      ['06_buddy_pass.webp', 'BM · 버디 패스 팝업', 'BM · Buddy Pass Popup'],
      ['07_pause.webp', '인게임 일시정지', 'In-game Pause'],
      ['08_skill_unlock.webp', '스킬 해금 연출', 'Skill Unlock Sequence'],
      [
        '09_idle_reward.webp',
        '방치 보상 · 제이크의 우리',
        'Idle Reward · Jake’s Cage',
      ],
      ['10_idle_detail.webp', '방치 보상 상세 팝업', 'Idle Reward Detail'],
      ['12_ui_concept.webp', 'UI 디자인 컨셉 보드', 'UI Concept Board'],
      [
        '11_before_after.webp',
        '스킬 선택 UI · 개선 전후',
        'Skill Select UI · Before & After',
      ],
      [
        '13_currency_icons.webp',
        '성장 · 재화 아이콘',
        'Progression & Currency Icons',
      ],
      ['14_skill_crest.webp', '스킬 등급별 휘장 UI', 'Skill Rarity Crest UI'],
      ['15_ad_creative.webp', '광고 소재 디자인', 'Ad Creative Design'],
    ]),
  },
  {
    id: 'mushroom-hero',
    index: '02',
    title: 'Mushroom Hero',
    accent: '#e8514f',
    cover: '/library/mushroom-hero/03_stage_map.webp',
    genre: { ko: '방치형 RPG', en: 'Idle RPG' },
    period: '23.12 ~ 24.01',
    role: { ko: '아트 100% 담당', en: 'Sole Artist (100%)' },
    release: { ko: '2024년 1월 출시', en: 'Released January 2024' },
    team: {
      ko: '프로그래머 1 · 그래픽 1 · 기획 1',
      en: '1 engineer · 1 artist · 1 designer',
    },
    summary: {
      ko: '3인 개발팀에서 아트 전 영역을 담당한 방치형 RPG입니다. 캐릭터부터 아이콘, 인게임 UI까지 게임에 들어가는 모든 그래픽 리소스를 제작했습니다.',
      en: 'An idle RPG built by a team of three, where I covered every piece of art — characters, icons and the entire in-game UI.',
    },
    focus: [
      { ko: '인게임 HUD', en: 'In-game HUD' },
      { ko: '아이콘 세트', en: 'Icon Sets' },
      { ko: '캐릭터 아트', en: 'Character Art' },
      { ko: '결과 화면', en: 'Result Screen' },
    ],
    highlights: [
      {
        ko: '3인 개발팀에서 아트 100%를 담당해 컨셉부터 출시까지 그래픽 전 영역을 책임',
        en: 'Owned 100% of the art on a three-person team, from concept through release.',
      },
      {
        ko: '아이템 · 패스 · 장비 아이콘을 카테고리별 세트로 설계해 대량의 성장 요소를 일관된 규칙으로 정리',
        en: 'Designed item, pass and equipment icons as coherent sets so a large progression system stayed readable.',
      },
      {
        ko: '머리카락을 잃은 용사가 버섯의 화신이 되어 복수를 떠난다는 컨셉을 비주얼로 구축',
        en: 'Translated the premise — a hero who loses his hair and returns as a mushroom avatar — into the visual identity.',
      },
      {
        ko: '방치형 성장 루프에 맞춰 스테이지 진행 · 전투 · 결과 화면 UI를 설계',
        en: 'Laid out stage progression, combat and result screens around the idle growth loop.',
      },
    ],
    gallery: shots('mushroom-hero', [
      ['01_key_art.webp', '키 아트', 'Key Art'],
      ['02_overview.webp', '프로젝트 개요 · 컨셉', 'Overview & Concept'],
      ['03_stage_map.webp', '인게임 · 스테이지', 'In-game · Stage'],
      ['04_gold_rush.webp', '인게임 · 골드 러시', 'In-game · Gold Rush'],
      ['05_battle.webp', '인게임 · 전투', 'In-game · Battle'],
      ['06_result.webp', '결과 · 스킬 인벤토리', 'Result · Skill Inventory'],
      ['07_item_icons.webp', '아이템 아이콘 세트', 'Item Icon Set'],
      ['08_pass_icons.webp', '패스 아이콘 세트', 'Pass Icon Set'],
      ['09_equipment_icons.webp', '장비 아이콘 세트', 'Equipment Icon Set'],
    ]),
  },
  {
    id: 'mergeshop-tycoon',
    index: '03',
    title: 'MergeShop Tycoon',
    accent: '#4fb8ff',
    cover: '/library/mergeshop-tycoon/03_title.webp',
    genre: { ko: 'IDLE 시뮬레이션', en: 'Idle Simulation' },
    period: '23.03 ~ 23.09',
    role: { ko: '아트 100% 담당', en: 'Sole Artist (100%)' },
    release: { ko: '2023년 9월 출시', en: 'Released September 2023' },
    team: {
      ko: '프로그래머 1 · 그래픽 1 · 기획 1',
      en: '1 engineer · 1 artist · 1 designer',
    },
    summary: {
      ko: '‘1+1=3?’ 머지 상점 운영 시뮬레이션. 3인 개발팀에서 아트 전 영역을 담당해 상점 운영 루프가 한 화면에서 읽히도록 UI를 설계했습니다.',
      en: 'A “1+1=3?” merge-and-run-a-shop simulation. On a three-person team I owned all the art, laying out the UI so the whole shop loop reads on one screen.',
    },
    focus: [
      { ko: '운영 루프 UI', en: 'Shop Loop UI' },
      { ko: '리텐션 팝업', en: 'Retention Popups' },
      { ko: '2D 리소스', en: '2D Resources' },
      { ko: '캐릭터 아트', en: 'Character Art' },
    ],
    highlights: [
      {
        ko: '3인 개발팀에서 아트 100%를 담당',
        en: 'Owned 100% of the art on a three-person team.',
      },
      {
        ko: '진열 · 판매 · 성장이 한 화면에서 동시에 읽히도록 인게임 HUD 정보 위계를 설계',
        en: 'Built an in-game HUD hierarchy where stocking, selling and growth all read simultaneously.',
      },
      {
        ko: '일일 보상 · 신규 상품 해금 등 리텐션 팝업 UI를 제작',
        en: 'Produced the retention popups — daily rewards, new-item unlocks.',
      },
      {
        ko: '캐릭터 · 과일 · 상점 오브젝트 등 게임 내 전체 2D 리소스를 제작',
        en: 'Created every 2D resource in the game — characters, produce, shop objects.',
      },
    ],
    gallery: shots('mergeshop-tycoon', [
      ['01_key_art.webp', '키 아트', 'Key Art'],
      ['02_overview.webp', '프로젝트 개요 · 컨셉', 'Overview & Concept'],
      ['03_title.webp', '타이틀 화면', 'Title Screen'],
      ['04_shop.webp', '인게임 · 상점 운영', 'In-game · Shop'],
      ['05_daily_reward.webp', '일일 보상 팝업', 'Daily Reward Popup'],
      ['06_new_fruit.webp', '신규 상품 해금', 'New Item Unlock'],
      [
        '07_character_icon.webp',
        '캐릭터 · 아이콘 세트',
        'Character & Icon Set',
      ],
    ]),
  },
  {
    id: 'deathcrow',
    index: '04',
    title: 'Deathcrow',
    accent: '#6b7bff',
    cover: '/library/deathcrow/06_dungeon.webp',
    genre: { ko: '방치형 RPG', en: 'Idle RPG' },
    period: '22.08 ~ 23.04',
    role: { ko: '아트 총괄 (1인 아트)', en: 'Art Lead (Sole Artist)' },
    summary: {
      ko: '‘데스크로우 키우기’ 런칭 프로젝트에 1인 아트로 참여해, 컨셉 기획 단계부터 오픈·라이브 서비스까지 모든 디자인 작업을 총괄했습니다.',
      en: 'I was the only artist on the Deathcrow launch project, leading every design decision from concept planning through open beta and live service.',
    },
    focus: [
      { ko: 'UX 플로우', en: 'UX Flow' },
      { ko: '비주얼 아이덴티티', en: 'Visual Identity' },
      { ko: '인터랙션 구현', en: 'Interaction' },
      { ko: '2D 아트', en: '2D Art' },
    ],
    highlights: [
      {
        ko: '‘방치형 성장 × 액션 연출’ 컨셉에 맞춰, 가독성이 떨어지는 경쟁작 대비 간결한 UX 플로우를 설계',
        en: 'Designed a leaner UX flow than competing idle titles, built around the “idle growth × action spectacle” concept.',
      },
      {
        ko: '딥 퍼플·블루의 어둡고 시원한 팔레트에 네온 블루 이펙트를 대비시켜 비주얼 아이덴티티를 구축',
        en: 'Set neon-blue effects against a deep purple-and-blue palette to build the visual identity.',
      },
      {
        ko: '블랙 아웃라인 스타일로 다크 캐주얼 감성에 맞는 아이콘과 UI 요소를 디자인',
        en: 'Drew icons and UI elements in a black-outline style suited to a dark casual tone.',
      },
      {
        ko: '승리 · 패배 · 가챠 · 스토리 모드의 인터랙션 UI 연출을 직접 구현 (파티클 시스템, DOTween)',
        en: 'Implemented the victory, defeat, gacha and story-mode interaction sequences myself using particle systems and DOTween.',
      },
      {
        ko: '타격감과 성장 재미가 한눈에 느껴지도록 광고 소재를 디자인',
        en: 'Designed ad creative that puts the impact and the growth payoff up front.',
      },
    ],
    gallery: shots('deathcrow', [
      ['01_key_art.webp', '키 아트', 'Key Art'],
      [
        '02_ingame_hero.webp',
        '인게임 비주얼 아이덴티티',
        'In-game Visual Identity',
      ],
      ['03_ingame_01.webp', '인게임 화면', 'In-game Screen'],
      ['04_ingame_02.webp', '인게임 · 스킬 연출', 'In-game · Skill FX'],
      ['05_ingame_03.webp', '인게임 · 각성', 'In-game · Awakening'],
      ['06_dungeon.webp', '컨텐츠 · 던전', 'Content · Dungeon'],
      ['07_bag.webp', '메뉴 · 가방', 'Menu · Inventory'],
      ['08_synthesis.webp', '메뉴 · 합성', 'Menu · Synthesis'],
      ['09_promotion.webp', '컨텐츠 · 승진', 'Content · Promotion'],
      ['10_pet.webp', '컨텐츠 · 펫', 'Content · Pet'],
      ['11_victory.webp', '승리 연출', 'Victory Sequence'],
      ['12_defeat.webp', '패배 연출', 'Defeat Sequence'],
      ['13_gacha.webp', '가챠 · 소환 결과', 'Gacha · Summon Result'],
      ['14_story.webp', '스토리 모드', 'Story Mode'],
      [
        '15_art_resource.webp',
        '2D 아트 리소스 · UI 제작',
        '2D Art & UI Production',
      ],
      ['16_ad_creative.webp', '광고 소재 디자인', 'Ad Creative Design'],
    ]),
  },
];

/** 모바일 캐주얼 타이틀 UI/UX 작업. 참여 기간·역할은 추후 보완 예정 */
export const casualTitles: Project[] = [
  {
    id: 'die-tomato',
    index: '05',
    title: 'Die Tomato',
    accent: '#ff6a52',
    cover: '/media/die-tomato-ricochet.webp',
    genre: { ko: '물리 퍼즐', en: 'Physics Puzzle' },
    summary: {
      ko: '직관적인 한 번의 액션이 연쇄 반응과 시원한 콤보로 이어지는 물리 퍼즐 경험.',
      en: 'A physics puzzle where one clear action cascades into chain reactions and satisfying combos.',
    },
    focus: [
      { ko: '코어 플레이', en: 'Core Play' },
      { ko: 'HUD', en: 'HUD' },
      { ko: '콤보 피드백', en: 'Combo Feedback' },
      { ko: '해금', en: 'Unlock' },
    ],
    gallery: shots('die-tomato', [
      ['03_ricochet_combo.webp', '리코셰 콤보', 'Ricochet Combo'],
      ['04_multi_kill.webp', '멀티 킬', 'Multi Kill'],
      ['06_ring_combo.webp', '링 콤보', 'Ring Combo'],
      ['08_box_combo.webp', '박스 콤보', 'Box Combo'],
      ['09_final_combo.webp', '파이널 콤보', 'Final Combo'],
      ['10_level_clear.webp', '레벨 클리어', 'Level Clear'],
      ['02_knife_splatter.webp', '나이프 스플래터', 'Knife Splatter'],
      ['05_add_moves_unlock.webp', '이동 추가 해금', 'Add Moves Unlock'],
      ['07_chain_unlock.webp', '체인 해금', 'Chain Unlock'],
      ['11_add_moves_02m15s.webp', '이동 추가 팝업', 'Add Moves Popup'],
      ['13_level04_03m05s.webp', '레벨 04 · 보드', 'Level 04 · Board'],
      ['14_level04_03m45s.webp', '레벨 04 · 클리어', 'Level 04 · Clear'],
      ['16_level05_04m15s.webp', '레벨 05', 'Level 05'],
      ['29_level08_reward_10m25s.webp', '레벨 08 · 보상', 'Level 08 · Reward'],
      ['33_level10_11m05s.webp', '레벨 10', 'Level 10'],
    ]),
  },
  {
    id: 'color-flip',
    index: '06',
    title: 'Color Flip',
    accent: '#58e6b6',
    cover: '/media/color-flip-shop.webp',
    genre: { ko: '캐주얼 퍼즐', en: 'Casual Puzzle' },
    summary: {
      ko: '캐릭터성 있는 퍼즐 플레이를 이벤트, 경쟁, 상점으로 확장한 풍부한 메타 경험.',
      en: 'Character-led puzzle play extended into events, competition and a shop — a meta layer with real depth.',
    },
    focus: [
      { ko: '퍼즐 UX', en: 'Puzzle UX' },
      { ko: '라이브 이벤트', en: 'Live Events' },
      { ko: '상점', en: 'Shop' },
      { ko: '보상', en: 'Reward' },
    ],
    gallery: shots('color-flip', [
      ['Image Sequence_011_0000.webp', '타이틀 · 캐릭터', 'Title & Character'],
      ['Image Sequence_015_0000.webp', '퍼즐 보드', 'Puzzle Board'],
      [
        'Image Sequence_016_0000.webp',
        '퍼즐 보드 · 진행',
        'Puzzle Board · In Play',
      ],
      [
        'Image Sequence_017_0000.webp',
        '퍼즐 보드 · 부스터',
        'Puzzle Board · Booster',
      ],
      [
        'Image Sequence_018_0000.webp',
        '퍼즐 보드 · 클리어 직전',
        'Puzzle Board · Near Clear',
      ],
      [
        'Image Sequence_001_0000.webp',
        '매그마 러쉬 · 인트로',
        'Magma Rush · Intro',
      ],
      [
        'Image Sequence_004_0000.webp',
        '매그마 러쉬 · 진행',
        'Magma Rush · Progress',
      ],
      [
        'Image Sequence_005_0000.webp',
        '매그마 러쉬 · 보상',
        'Magma Rush · Reward',
      ],
      [
        'Image Sequence_008_0000.webp',
        '컬러 레이스 · 인트로',
        'Color Race · Intro',
      ],
      [
        'Image Sequence_007_0000.webp',
        '컬러 레이스 · 랭킹',
        'Color Race · Ranking',
      ],
      [
        'Image Sequence_009_0000.webp',
        '컬러 레이스 · 진행',
        'Color Race · Progress',
      ],
      ['Image Sequence_023_0000.webp', '컬러 패스', 'Color Pass'],
      ['Image Sequence_012_0000.webp', '상점', 'Shop'],
    ]),
  },
  {
    id: 'block-clash',
    index: '07',
    title: 'Block Clash',
    accent: '#ff9d37',
    cover: '/media/block-clash-victory.webp',
    genre: { ko: '타워 디펜스', en: 'Tower Defense' },
    summary: {
      ko: '전투의 밀도 속에서도 스킬과 보상 상태를 빠르게 읽을 수 있는 액션 중심 인터페이스.',
      en: 'An action-first interface that keeps skill and reward state readable even at peak combat density.',
    },
    focus: [
      { ko: '전투 HUD', en: 'Combat HUD' },
      { ko: '스킬 시스템', en: 'Skill System' },
      { ko: '보상', en: 'Reward' },
      { ko: '게임 필', en: 'Game Feel' },
    ],
    gallery: shots('block-clash', [
      ['06_magic_barrage.webp', '마법 탄막 스킬', 'Magic Barrage'],
      ['01_gold_rush_reward.webp', '골드 러시 보상', 'Gold Rush Reward'],
      ['04_victory_chest.webp', '승리 · 상자 보상', 'Victory Chest'],
      ['09_bonus_coin.webp', '보너스 코인', 'Bonus Coin'],
    ]),
  },
  {
    id: 'hamster-loop',
    index: '08',
    title: 'Hamster Loop',
    accent: '#78d9ff',
    cover: '/media/hamster-loop-gameplay.webp',
    genre: { ko: '캐주얼 퍼즐', en: 'Casual Puzzle' },
    summary: {
      ko: '귀여운 캐릭터 비주얼과 난이도 진행, 부스터 선택을 하나의 명확한 플레이 루프로 연결.',
      en: 'Cute character visuals, difficulty pacing and booster choices tied into one legible play loop.',
    },
    focus: [
      { ko: '레벨 맵', en: 'Level Map' },
      { ko: '퍼즐 보드', en: 'Puzzle Board' },
      { ko: '부스터', en: 'Booster' },
      { ko: '난이도', en: 'Difficulty' },
    ],
    gallery: shots('hamster-loop', [
      [
        'Capture_20260901_083255_212.webp',
        '레벨 맵 · 시작',
        'Level Map · Start',
      ],
      [
        'Capture_20260901_083330_261.webp',
        '퍼즐 보드 · 레벨 1',
        'Puzzle Board · Level 1',
      ],
      [
        'Capture_20260901_083334_375.webp',
        '퍼즐 보드 · 진행',
        'Puzzle Board · In Play',
      ],
      [
        'Capture_20260901_083352_368.webp',
        '레벨 클리어 · 캐릭터',
        'Level Clear · Character',
      ],
      [
        'Capture_20260901_083407_931.webp',
        'VERY HARD 인트로',
        'Very Hard Intro',
      ],
      [
        'Capture_20260901_083413_825.webp',
        '고난도 보드',
        'High-difficulty Board',
      ],
      [
        'Capture_20260901_083458_023.webp',
        '레벨 맵 · 49단계',
        'Level Map · Stage 49',
      ],
      [
        'Capture_20260901_083507_639.webp',
        '부스터 안내 팝업',
        'Booster Tooltip',
      ],
      ['Capture_20260901_083511_125.webp', '보드 진행', 'Board In Play'],
      ['Capture_20260901_083517_551.webp', '힌트 · 부스터', 'Hint & Booster'],
      [
        'Capture_20260901_083525_541.webp',
        '보드 · 클리어 직전',
        'Board · Near Clear',
      ],
      [
        'Capture_20260901_083310_090.webp',
        '상점 · 코인 패키지',
        'Shop · Coin Packages',
      ],
      [
        'Capture_20260901_083320_715.webp',
        '상점 · 젬 패키지',
        'Shop · Gem Packages',
      ],
    ]),
  },
  {
    id: 'gear-truck',
    index: '09',
    title: 'Gear Truck',
    accent: '#b77aff',
    cover: '/media/gear-truck-event.webp',
    genre: { ko: '액션 · 메타', en: 'Action · Meta' },
    summary: {
      ko: '차량 수집과 커스터마이징, 미션 이벤트, 상품 경험이 맞물리는 강한 메타 시스템.',
      en: 'A dense meta system where vehicle collection, customization, mission events and store offers interlock.',
    },
    focus: [
      { ko: '커스터마이징', en: 'Customization' },
      { ko: '미션 이벤트', en: 'Mission Event' },
      { ko: 'VIP 팩', en: 'VIP Pack' },
      { ko: '성장', en: 'Progression' },
    ],
    gallery: shots('gear-truck', [
      [
        'Capture_20260902_080511_364.webp',
        '차량 커스터마이징',
        'Vehicle Customization',
      ],
      [
        'Capture_20260902_080520_773.webp',
        '차량 업그레이드',
        'Vehicle Upgrade',
      ],
      ['Capture_20260902_081051_344.webp', '미션 이벤트', 'Mission Event'],
      ['Capture_20260902_081114_830.webp', '미션 목록', 'Mission List'],
      ['Capture_20260902_081117_901.webp', '보드 이벤트 맵', 'Board Event Map'],
      [
        'Capture_20260902_081120_588.webp',
        '이벤트 보상 목록',
        'Event Reward List',
      ],
      ['Capture_20260902_075939_439.webp', 'BM · VIP 팩', 'BM · VIP Pack'],
      ['Capture_20260902_075945_725.webp', '보상 획득 연출', 'Reward Acquired'],
    ]),
  },
  {
    id: 'color-block-away',
    index: '10',
    title: 'Color Block Away',
    accent: '#6b6cff',
    cover: '/media/color-block-transition.webp',
    genre: { ko: '블록 퍼즐', en: 'Block Puzzle' },
    summary: {
      ko: '미니멀한 퍼즐 보드 위에 타이머, 부스터, 클리어 전환을 간결하게 쌓은 플레이 경험.',
      en: 'Timer, boosters and clear transitions stacked economically on top of a minimal puzzle board.',
    },
    focus: [
      { ko: '미니멀 HUD', en: 'Minimal HUD' },
      { ko: '부스터', en: 'Booster' },
      { ko: '전환 연출', en: 'Transition' },
      { ko: '피드백', en: 'Feedback' },
    ],
    gallery: shots('color-block-away', [
      ['01_block_exit.webp', '블록 탈출 연출', 'Block Exit'],
      [
        '03_next_level_transition.webp',
        '다음 레벨 전환',
        'Next Level Transition',
      ],
      ['04_time_stop_intro.webp', '타임 스톱 부스터', 'Time Stop Booster'],
      ['06_final_clear.webp', '최종 클리어', 'Final Clear'],
      ['01_00m01s.webp', '타이틀 · 보드', 'Title Board'],
      ['08_00m29s.webp', '보드 진행', 'Board In Play'],
      ['12_00m49s.webp', '부스터 사용', 'Booster Use'],
      ['16_01m01s.webp', '후반 보드', 'Late Board'],
      ['17_01m04s.webp', '클리어 직전', 'Near Clear'],
      ['19_01m19s.webp', '레벨 완료', 'Level Complete'],
    ]),
  },
  {
    id: 'block-miner',
    index: '11',
    title: 'Block Miner',
    accent: '#ffcf3f',
    cover: '/media/block-miner-chest.webp',
    genre: { ko: '방치형 액션', en: 'Idle Action' },
    summary: {
      ko: '채굴 액션의 손맛을 강화하고, 무기 해금과 인벤토리, 보상 루프로 확장한 성장형 UI.',
      en: 'A growth-oriented UI that sharpens the feel of mining, then extends it into weapon unlocks, inventory and a reward loop.',
    },
    focus: [
      { ko: '업그레이드', en: 'Upgrade' },
      { ko: '인벤토리', en: 'Inventory' },
      { ko: '상자 보상', en: 'Chest Reward' },
      { ko: '액션 피드백', en: 'Action Feedback' },
    ],
    gallery: shots('block-miner', [
      ['01_mining_impact.webp', '채굴 타격 연출', 'Mining Impact'],
      ['04_chest_open.webp', '상자 개봉 연출', 'Chest Opening'],
      ['05_nailgun_unlock.webp', '네일건 해금', 'Nailgun Unlock'],
      ['06_nailgun_action.webp', '네일건 액션', 'Nailgun Action'],
      ['03_stage1_clear.webp', '스테이지 1 클리어', 'Stage 1 Clear'],
      ['07_stage2_clear.webp', '스테이지 2 클리어', 'Stage 2 Clear'],
      ['06_upgrade_00m42s.webp', '업그레이드 선택', 'Upgrade Select'],
      ['10_victory_01m17s.webp', '승리 보상', 'Victory Reward'],
      ['13_weapon_inventory_01m37s.webp', '무기 인벤토리', 'Weapon Inventory'],
      ['unnamed.webp', '인게임 · 블록 채굴', 'In-game · Block Mining'],
      ['unnamed (1).webp', '무기 슬롯 선택', 'Weapon Slot Select'],
      ['unnamed (2).webp', '인게임 · 성장', 'In-game · Progression'],
    ]),
  },
];

export const allProjects = [...shippedTitles, ...casualTitles];

export const personalWorks: Shot[] = shots('personal-works', [
  ['03_hamster.webp', '게임잼 · 햄스터 최고 몇점', 'Game Jam · Hamster Score'],
  ['04_gamejam.webp', '게임잼 · 2인 대전', 'Game Jam · Versus'],
  ['01_jungle.webp', '일러스트 · 정글', 'Illustration · Jungle'],
  ['02_desert.webp', '일러스트 · 사막', 'Illustration · Desert'],
  ['06_character.webp', '캐릭터 스프라이트', 'Character Sprites'],
  [
    '07_skeleton.webp',
    '캐릭터 디자인 · 스켈레톤',
    'Character Design · Skeleton',
  ],
  ['05_item_art.webp', '인게임 아이템 아트', 'In-game Item Art'],
]);

export const motionReel: Shot[] = [
  {
    f: '/library/die-tomato/04_multi_kill.webp',
    ko: '콤보 피드백',
    en: 'Combo feedback',
  },
  {
    f: '/library/block-clash/06_magic_barrage.webp',
    ko: '스킬 임팩트',
    en: 'Skill impact',
  },
  {
    f: '/library/color-block-away/06_final_clear.webp',
    ko: '클리어 전환',
    en: 'Clear transition',
  },
  {
    f: '/library/block-miner/05_nailgun_unlock.webp',
    ko: '해금 순간',
    en: 'Unlock moment',
  },
];

export const totalShots =
  allProjects.reduce((n, p) => n + p.gallery.length, 0) + personalWorks.length;
