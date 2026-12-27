/**
 * Family Tree Web Editor - Core Logic
 */

// --- Constants & Config ---
const CARD_W = 300;
const CARD_H_LOGICAL = 120; // Logical height for line connections and snapping
const STORAGE_KEY = 'family_tree_data';
const DATA_VERSION_KEY = 'family_tree_data_version';
const DATA_VERSION = '2026-12-27-v2';
const VIEWPORT_KEY = 'family_tree_viewport';

const I18N_DICT = {
    ko: {
        title: '世譜記 · 대를 이어 내려온 계보',
        searchPlaceholder: '인물 검색 (이름, 본관, 지명, 날짜...)',
        cleanUpBtn: '배치 정리',
        cleanUpTitle: '카드 겹침 정리',
        addPersonBtn: '인물 추가',
        importBtn: '불러오기',
        exportBtn: '내보내기',
        resetBtn: '초기화',
        optionsBtn: '표시 옵션',
        legendBtn: '설명',
        legendLines: '선 관계',
        legendPositions: '위치 기준',
        legendControls: '조작 방법',
        ctrlClick: 'Ctrl + 클릭: 다중 선택',
        ctrlDrag: 'Ctrl + 드래그: 영역 선택',
        dragScroll: '드래그: 화면 이동 (스크롤)',
        mouseWheel: '마우스 휠: 확대 / 축소',
        marriageRel: '혼인관계',
        parentChildRel: '부/모자 관계',
        legendOlder: '연장자',
        legendYounger: '연소자',
        legendParent: '부/모',
        legendChild: '자녀',
        displaySettings: '표시 설정',
        optShowBirth: '생년 표시',
        optShowDeath: '몰년 표시',
        optShowBonGwan: '본관 표시',
        optShowWeddingDate: '결혼 날짜 표시',
        optShowAddress: '주소 표시',
        filtering: '필터링',
        optFilterIncomplete: '미완성 카드 숨기기',
        filterIncompleteHint: '이름, 본관, 생년, 출생지 중 누락이 있는 카드 제외',
        optFilterUncertain: '불확실한(?) 카드 숨기기',
        filterPersonLabel: '특정 인물 관계 필터:',
        selectPersonPlaceholder: '인물 선택...',
        nameSearchPlaceholder: '이름 검색...',
        clearFilterBtn: '필터 해제',
        modalTitle: '인물 정보 편집',
        modalTitleAdd: '새 인물 추가',
        labelName: '이름',
        labelBonGwan: '본관',
        labelBirthPlace: '출생지 (주소)',
        placeholderBonGwan: '예: 김해',
        placeholderBirthPlace: '예: 서울특별시 도봉구...',
        labelGender: '성별',
        male: '남성',
        female: '여성',
        labelBirth: '생년월일',
        labelDeath: '몰년월일 (선택)',
        placeholderDate: 'YYYYMMDD',
        labelNotes: '메모',
        placeholderNotes: '특이사항이나 추가 정보를 입력하세요...',
        labelRelations: '관계 연결',
        addSpouseBtn: '배우자 추가',
        selectDirectly: '직접 선택',
        parent1Placeholder: '부모 1 선택 (없음)',
        parent2Placeholder: '부모 2 선택 (없음)',
        deleteBtn: '삭제',
        saveBtn: '저장하기',
        noSearchResults: '검색 결과가 없습니다.',
        confirmReset: '모든 데이터를 삭제하고 샘플 데이터로 복구하시겠습니까?',
        invalidFile: '유효하지 않은 파일입니다.',
        spousePlaceholder: '배우자 선택 (없음)',
        weddingDatePlaceholder: '결혼 (YYYYMMDD)',
        divorceDatePlaceholder: '이혼 (선택)',
        deleteSpouseBtn: '배우자 삭제'
    },
    zh: {
        title: '世譜記 · 家族世系',
        searchPlaceholder: '搜尋人物 (姓名, 本貫, 地名, 日期...)',
        cleanUpBtn: '整理佈局',
        cleanUpTitle: '整理卡片重疊',
        addPersonBtn: '新增人物',
        importBtn: '匯入',
        exportBtn: '匯出',
        resetBtn: '重置',
        optionsBtn: '顯示選項',
        legendBtn: '說明',
        legendLines: '線條關係',
        legendPositions: '位置基準',
        legendControls: '操作方式',
        ctrlClick: 'Ctrl + 點擊: 多選',
        ctrlDrag: 'Ctrl + 拖曳: 區域選擇',
        dragScroll: '拖曳: 畫面移動 (捲動)',
        mouseWheel: '滑鼠滾輪: 放大 / 縮小',
        marriageRel: '婚姻關係',
        parentChildRel: '父/母子關係',
        legendOlder: '年長者',
        legendYounger: '年少者',
        legendParent: '父/母',
        legendChild: '子女',
        displaySettings: '顯示設定',
        optShowBirth: '顯示生年',
        optShowDeath: '顯示卒年',
        optShowBonGwan: '顯示本貫',
        optShowWeddingDate: '顯示結婚日期',
        optShowAddress: '顯示地址',
        filtering: '篩選',
        optFilterIncomplete: '隱藏未完成卡片',
        filterIncompleteHint: '排除姓名、本貫、生年、出生地中有缺失的卡片',
        optFilterUncertain: '隱藏不確定(?)的卡片',
        filterPersonLabel: '特定人物關係篩選：',
        selectPersonPlaceholder: '選擇人物...',
        nameSearchPlaceholder: '搜尋姓名...',
        clearFilterBtn: '解除篩選',
        modalTitle: '編輯人物資訊',
        modalTitleAdd: '新增人物',
        labelName: '姓名',
        labelBonGwan: '本貫',
        labelBirthPlace: '出生地 (地址)',
        placeholderBonGwan: '例：金海',
        placeholderBirthPlace: '例：台北市...',
        labelGender: '性別',
        male: '男性',
        female: '女性',
        labelBirth: '出生年月日',
        labelDeath: '卒年年月日 (選填)',
        placeholderDate: 'YYYYMMDD',
        labelNotes: '備註',
        placeholderNotes: '請輸入特別事項或追加資訊...',
        labelRelations: '關係連結',
        addSpouseBtn: '新增配偶',
        selectDirectly: '直接選擇',
        parent1Placeholder: '選擇父母 1 (無)',
        parent2Placeholder: '選擇父母 2 (無)',
        deleteBtn: '刪除',
        saveBtn: '儲存',
        noSearchResults: '無搜尋結果。',
        confirmReset: '確定要刪除所有數據並恢復到範例數據嗎？',
        invalidFile: '無效的檔案。',
        spousePlaceholder: '選擇配偶 (無)',
        weddingDatePlaceholder: '結婚 (YYYYMMDD)',
        divorceDatePlaceholder: '離婚 (選填)',
        deleteSpouseBtn: '刪除配偶'
    }
};

const PLACE_NAME_MAP = {
    "가": "街", "가산": "架山", "강남": "江南", "강원": "江原", "경기": "京畿", "경남": "慶南",
    "경북": "慶北", "경산": "慶山", "계양": "桂陽", "고대": "高大", "곡창": "谷倉",
    "관음": "觀音", "교하": "交河", "구": "區", "군": "郡", "금포": "金浦",
    "김포": "金浦", "김해": "金海", "남산": "南山", "담양": "潭陽", "당진": "唐津",
    "당진포": "唐津浦", "대구": "大邱", "대만": "台灣", "대접": "大接", "도봉": "道峰",
    "도원": "桃園", "동": "洞", "동대문": "東大門", "동해": "東海", "리": "里",
    "마사": "馬沙", "마산": "馬山", "망운": "望雲", "매남": "梅南", "면": "面",
    "목동": "木洞", "목상": "木上", "무안": "務安", "밀양": "密陽", "번지": "番地",
    "번지의": "番地之", "봉림": "鳳林", "부": "府", "부산": "釜山", "부산진": "釜山鎭",
    "부전": "釜田", "북방": "北方", "북삼": "北三", "생림": "生林", "서울": "首爾",
    "성북": "城北", "수성": "壽城", "수원": "水原", "순천": "順天", "시": "市",
    "연정": "蓮亭", "영복": "永福", "온산": "溫山", "와동": "瓦洞", "용성": "龍城",
    "용수": "龍水", "울주": "蔚州", "읍": "邑", "이로": "耳老", "이목": "梨木",
    "자작": "自作", "장천": "長川", "전남": "全南", "전농": "典農", "정": "町",
    "종로": "鍾路", "종로1": "鍾路1", "중": "中", "중앙": "中央", "진영": "進永",
    "창원": "昌原", "창평": "昌平", "천가": "天加", "천평": "天平", "초동": "初洞",
    "춘천": "春川", "충남": "忠南", "칠곡": "漆谷", "파주": "坡州", "팔덕": "八德",
    "평창": "平昌", "포천": "抱川", "하": "下", "하화계": "下花溪", "학교": "鶴橋",
    "함평": "咸平", "항": "巷", "해남": "海南", "홍천": "洪川", "화산": "花山",
    "효자": "孝子"
};

const SAMPLE_DATA = {
    version: 'v1',
    people: [
        { id: '1', name: '김철수', gender: 'male', birth: '1950-01-01', death: '', birthPlace: '서울특별시 종로구', x: 500, y: 100, spouses: [{ spouseId: '2', weddingDate: '1974-05-20' }], parentIds: [] },
        { id: '2', name: '이영희', gender: 'female', birth: '1952-05-10', death: '', birthPlace: '경기도 수원시', x: 820, y: 100, spouses: [{ spouseId: '1', weddingDate: '1974-05-20' }], parentIds: [] },
        { id: '3', name: '김현우', gender: 'male', birth: '1975-03-15', death: '', birthPlace: '서울특별시 도봉구', x: 300, y: 400, spouses: [{ spouseId: '4', weddingDate: '2003-10-12' }], parentIds: ['1', '2'] },
        { id: '4', name: '이선아', gender: 'female', birth: '1978-11-20', death: '', birthPlace: '강원도 춘천시', x: 620, y: 400, spouses: [{ spouseId: '3', weddingDate: '2003-10-12' }], parentIds: [] },
        { id: '5', name: '김미영', gender: 'female', birth: '1980-07-05', death: '', birthPlace: '서울특별시 도봉구', x: 900, y: 400, spouses: [], parentIds: ['1', '2'] },
        { id: '6', name: '김준호', gender: 'male', birth: '2005-09-12', death: '', birthPlace: '서울특별시 강남구', x: 450, y: 700, spouses: [], parentIds: ['3', '4'] }
    ]
};

// --- State ---
let state = {
    people: [],
    lang: 'ko', // 'ko' or 'zh'
    scale: 1,
    panX: 0,
    panY: 0,
    isPanning: false,
    isSelecting: false,
    wasDragged: false,
    dragStart: { x: 0, y: 0 },
    selectionStart: { x: 0, y: 0 },
    dragTarget: null,
    dragTargetStartPos: { x: 0, y: 0 },
    selectedIds: new Set(), // Multi-selection support
    options: {
        showBirth: true,
        showDeath: true,
        showBonGwan: true,
        showWeddingDate: true,
        showAddress: true,
        filterIncomplete: false,
        filterUncertain: false,
        filterPersonId: null
    },
    isPanning: false,
    history: [],
    redoStack: [],
    preDragState: null,
    searchTerm: '',
    searchResultIndex: 0
};

// --- Elements ---
const viewport = document.getElementById('viewport');
const treeContainer = document.getElementById('treeContainer');
const lineGroup = document.getElementById('lineGroup');
const guideGroup = document.getElementById('guideGroup');
const personModal = document.getElementById('personModal');
const personForm = document.getElementById('personForm');
const fileInput = document.getElementById('fileInput');

// Searchable Select Instances
let searchableSelects = {
    spouseRows: {}
};

// Selection Mode State
let selectionMode = {
    active: false,
    targetType: null, // 'parent1', 'parent2', 'spouse_row_ID'
    sourceId: null
};

// --- Functions ---
function updateLanguageUI() {
    const dict = I18N_DICT[state.lang];

    // Update elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    // Update elements with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) el.placeholder = dict[key];
    });

    // Update elements with data-i18n-title
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key]) el.title = dict[key];
    });

    // Refresh all searchable selects
    Object.values(searchableSelects).forEach(s => {
        if (s instanceof SearchableSelect) {
            s.refreshLanguage();
        } else if (s && typeof s === 'object') {
            Object.values(s).forEach(innerS => {
                if (innerS instanceof SearchableSelect) innerS.refreshLanguage();
            });
        }
    });
}

function toggleLanguage() {
    state.lang = state.lang === 'ko' ? 'zh' : 'ko';
    updateLanguageUI();
    saveData();
    render();
}

function isPersonMatch(person, term) {
    if (!term) return false;
    const t = term.toLowerCase();

    // 기본 정보
    if (person.name.toLowerCase().includes(t)) return true;
    if ((person.bonGwan || '').toLowerCase().includes(t)) return true;
    if ((person.notes || '').toLowerCase().includes(t)) return true;

    // 출생지 및 날짜 정보
    const birthPlace = person.birthPlace || '';
    const translatedBirthPlace = translateAddress(birthPlace, person.birth);
    if (birthPlace.toLowerCase().includes(t) || translatedBirthPlace.toLowerCase().includes(t)) return true;

    if ((person.birth || '').toLowerCase().includes(t)) return true;
    if ((person.death || '').toLowerCase().includes(t)) return true;

    // 배우자 관계 및 결혼 날짜
    if (person.spouses && person.spouses.some(s => (s.weddingDate || '').toLowerCase().includes(t))) return true;

    return false;
}

// --- Initialization ---
function init() {
    initSearchableSelects();
    loadData(); // loadData calls updateOptionsUI which needs searchableSelects
    render();
    setupEventListeners();

    // Restore viewport state or center tree
    if (!loadViewportState()) {
        centerTree();
    }
}

function loadViewportState() {
    const saved = localStorage.getItem(VIEWPORT_KEY);
    if (saved) {
        try {
            const viewport = JSON.parse(saved);
            state.panX = viewport.panX;
            state.panY = viewport.panY;
            state.scale = viewport.scale;
            updateTransform();
            return true;
        } catch (e) {
            return false;
        }
    }
    return false;
}

function saveViewportState() {
    const viewport = {
        panX: state.panX,
        panY: state.panY,
        scale: state.scale
    };
    localStorage.setItem(VIEWPORT_KEY, JSON.stringify(viewport));
}

function getPersonOptions() {
    return state.people.map(p => ({ id: p.id, name: `${p.name} (${p.bonGwan || ''})` }));
}

function initSearchableSelects() {
    searchableSelects.parent1 = new SearchableSelect('parent1SearchSelect', 'parent1Placeholder', (val) => {
        if (val) handleParentBonGwanInheritance(val);
        updateParentFilters('parent2', val);
    });
    searchableSelects.parent2 = new SearchableSelect('parent2SearchSelect', 'parent2Placeholder', (val) => {
        if (val) handleParentBonGwanInheritance(val);
    });

    const filterPersonContainer = document.getElementById('filterPersonContainer');
    if (filterPersonContainer) {
        searchableSelects.filterPerson = new SearchableSelect('filterPersonContainer', 'selectPersonPlaceholder', (id) => {
            state.options.filterPersonId = id;
            render();
        });
    }
}

class SearchableSelect {
    constructor(container, placeholder, onChange) {
        this.container = typeof container === 'string' ? document.getElementById(container) : container;
        this.trigger = this.container.querySelector('.select-trigger');
        this.dropdown = this.container.querySelector('.select-dropdown');
        this.searchInput = this.container.querySelector('.select-search-input');
        this.optionsList = this.container.querySelector('.select-options-list');
        this.hiddenInput = this.container.querySelector('input[type="hidden"]');
        this.selectedText = this.container.querySelector('.selected-text');
        this.placeholder = placeholder;
        this.onChange = onChange;
        this.options = [];
        this.isOpen = false;

        this.setupEvents();
    }

    setupEvents() {
        this.trigger.onclick = (e) => {
            e.stopPropagation();
            this.toggle();
        };

        const targetBtn = this.container.querySelector('.select-target-btn');
        if (targetBtn) {
            targetBtn.onclick = (e) => {
                e.stopPropagation();
                this.close();
                startSelectionMode(targetBtn.dataset.target);
            };
        }

        this.searchInput.onclick = (e) => e.stopPropagation();
        this.searchInput.oninput = () => this.filterOptions();

        window.addEventListener('click', () => this.close());
    }

    refreshLanguage() {
        const dict = I18N_DICT[state.lang];
        if (this.placeholder && dict[this.placeholder]) {
            // If placeholder was a key, use translated value
            // But currently placeholder is a string. Let's make it smarter.
            // (Skipping complex mapping for now, just ensure UI updates)
        }

        // Update Search Placeholder
        if (this.searchInput) {
            this.searchInput.placeholder = dict.nameSearchPlaceholder || '이름 검색...';
        }

        // Update Target Button Title
        const targetBtn = this.container.querySelector('.select-target-btn');
        if (targetBtn) {
            targetBtn.title = dict.selectDirectly || '직접 선택';
        }

        this.updateTriggerText();
    }

    toggle() {
        if (this.isOpen) this.close();
        else this.open();
    }

    open() {
        // Close all other searchable selects safely
        const closeIfPossible = (s) => {
            if (s && typeof s.close === 'function' && s !== this) s.close();
        };

        Object.values(searchableSelects).forEach(s => {
            if (s instanceof SearchableSelect) {
                closeIfPossible(s);
            } else if (s && typeof s === 'object') {
                // Handle nested objects like spouseRows
                Object.values(s).forEach(innerS => {
                    if (innerS instanceof SearchableSelect) closeIfPossible(innerS);
                });
            }
        });

        this.isOpen = true;
        this.dropdown.classList.remove('hidden');
        this.trigger.classList.add('active');
        this.searchInput.value = '';
        this.filterOptions();
        setTimeout(() => this.searchInput.focus(), 10);
    }

    close() {
        this.isOpen = false;
        this.dropdown.classList.add('hidden');
        this.trigger.classList.remove('active');
    }

    updateOptions(options, currentVal) {
        this.options = options;
        this.renderOptions(currentVal);
    }

    updateTriggerText() {
        const dict = I18N_DICT[state.lang];
        const currentVal = this.hiddenInput.value;
        if (currentVal) {
            const selectedOption = this.options.find(o => o.id === currentVal);
            this.selectedText.textContent = selectedOption ? selectedOption.name : (dict[this.placeholder] || this.placeholder);
            this.selectedText.classList.remove('select-placeholder');
        } else {
            this.selectedText.textContent = dict[this.placeholder] || this.placeholder;
            this.selectedText.classList.add('select-placeholder');
        }
    }

    renderOptions(currentVal) {
        this.optionsList.innerHTML = '';
        const dict = I18N_DICT[state.lang];

        // Add "None" option
        const noneOpt = document.createElement('div');
        noneOpt.className = `select-option ${!currentVal ? 'selected' : ''}`;
        noneOpt.dataset.id = '';
        noneOpt.textContent = dict[this.placeholder] || this.placeholder;
        noneOpt.onclick = () => this.select('', dict[this.placeholder] || this.placeholder);
        this.optionsList.appendChild(noneOpt);

        this.options.forEach(opt => {
            const el = document.createElement('div');
            el.className = `select-option ${opt.id === currentVal ? 'selected' : ''}`;
            el.dataset.id = opt.id;
            el.textContent = opt.name;
            el.onclick = () => this.select(opt.id, opt.name);
            this.optionsList.appendChild(el);
        });

        this.hiddenInput.value = currentVal || '';
        this.updateTriggerText();
    }

    filterOptions() {
        const dict = I18N_DICT[state.lang];
        const query = this.searchInput.value.toLowerCase();
        const items = this.optionsList.querySelectorAll('.select-option');
        let hasResults = false;

        items.forEach(item => {
            if (item.classList.contains('no-results')) {
                item.remove();
                return;
            }
            // Don't filter the "None" option
            if (item.dataset.id === '') {
                item.classList.remove('hidden');
                return;
            }
            const text = item.textContent.toLowerCase();
            const isVisible = text.includes(query);
            item.classList.toggle('hidden', !isVisible);
            if (isVisible) hasResults = true;
        });

        if (!hasResults && query !== '') {
            const noResults = document.createElement('div');
            noResults.className = 'select-option no-results';
            noResults.textContent = dict.noSearchResults || '검색 결과가 없습니다.';
            this.optionsList.appendChild(noResults);
        }
    }

    select(id, name) {
        this.hiddenInput.value = id;
        this.updateTriggerText();
        this.close();
        if (this.onChange) this.onChange(id);

        // Update selection styling
        this.optionsList.querySelectorAll('.select-option').forEach(el => {
            el.classList.toggle('selected', el.dataset.id === id);
        });
    }

    setValue(id) {
        this.hiddenInput.value = id || '';
        const selected = this.options.find(o => o.id === id);
        this.selectedText.textContent = selected ? selected.name : this.placeholder;

        // Update selection styling
        this.optionsList.querySelectorAll('.select-option').forEach(el => {
            el.classList.toggle('selected', el.dataset.id === (id || ''));
        });
    }

    refreshOptions() {
        const personId = document.getElementById('personId').value;
        const options = state.people
            .filter(p => p.id !== personId)
            .map(p => ({ id: p.id, name: p.name }));
        this.updateOptions(options, this.hiddenInput.value);
    }
}

function isSamplePeople(people) {
    if (!Array.isArray(people) || people.length !== SAMPLE_DATA.people.length) return false;
    return people.every((p, i) => p.id === SAMPLE_DATA.people[i].id && p.name === SAMPLE_DATA.people[i].name);
}

function loadData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            const data = JSON.parse(saved);
            state.people = data.people || [];
            state.lang = data.lang || 'ko';
            state.history = data.history || [];
            state.redoStack = data.redoStack || [];
            if (data.options) {
                state.options = { ...state.options, ...data.options };
                updateOptionsUI();
            }
            updateLanguageUI();
            if (isSamplePeople(state.people) || localStorage.getItem(DATA_VERSION_KEY) !== DATA_VERSION) {
                loadDefaultFamilyJson(true);
            }
        } catch (e) {
            state.people = SAMPLE_DATA.people;
            state.history = [];
            state.redoStack = [];
            loadDefaultFamilyJson();
        }
    } else {
        state.people = SAMPLE_DATA.people;
        state.history = [];
        state.redoStack = [];
        updateLanguageUI();
        loadDefaultFamilyJson();
    }
}

async function loadDefaultFamilyJson(forceSave = false) {
    try {
        const res = await fetch(`./family-data.json?v=${encodeURIComponent(DATA_VERSION)}`);
        if (!res.ok) return false;
        const data = await res.json();
        if (!data || !Array.isArray(data.people)) return false;
        state.people = data.people;
        state.history = [];
        state.redoStack = [];
        if (data.lang) state.lang = data.lang;
        if (data.options) {
            state.options = { ...state.options, ...data.options };
            updateOptionsUI();
        }
        updateLanguageUI();
        localStorage.setItem(DATA_VERSION_KEY, DATA_VERSION);
        if (forceSave) saveData();
        render();
        if (!loadViewportState() || forceSave) {
            centerTree();
        }
        return true;
    } catch (e) {
        return false;
    }
}

function updateOptionsUI() {
    const optionMap = {
        'optShowBirth': 'showBirth',
        'optShowDeath': 'showDeath',
        'optShowBonGwan': 'showBonGwan',
        'optShowWeddingDate': 'showWeddingDate',
        'optShowAddress': 'showAddress',
        'optFilterIncomplete': 'filterIncomplete',
        'optFilterUncertain': 'filterUncertain'
    };

    Object.entries(optionMap).forEach(([elId, optKey]) => {
        const el = document.getElementById(elId);
        if (el) el.checked = state.options[optKey];
    });

    if (searchableSelects.filterPerson) {
        searchableSelects.filterPerson.setValue(state.options.filterPersonId);
    }
}

function pushToHistory() {
    // Save current people state to history (deep copy)
    state.history.push(JSON.stringify(state.people));
    // Clear redo stack when a new action is performed
    state.redoStack = [];
    // Limit history size to 50 steps
    if (state.history.length > 50) state.history.shift();

    // Save history state to localStorage
    saveData();
}

function undo() {
    if (state.history.length === 0) return;

    // Save current state to redo stack
    state.redoStack.push(JSON.stringify(state.people));

    // Restore previous state
    const previous = state.history.pop();
    state.people = JSON.parse(previous);

    saveData();
    render();
}

function redo() {
    if (state.redoStack.length === 0) return;

    // Save current state to history stack
    state.history.push(JSON.stringify(state.people));

    // Restore redo state
    const next = state.redoStack.pop();
    state.people = JSON.parse(next);

    saveData();
    render();
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 'v1',
        lang: state.lang,
        people: state.people,
        history: state.history,
        redoStack: state.redoStack,
        options: state.options
    }));
}

// --- Event Listeners ---
/**
 * Date Input Formatter
 */
function attachDateFormatter(input) {
    if (!input) return;
    input.addEventListener('input', (e) => {
        let val = e.target.value;
        const hasQuestionMark = val.includes('?');

        // Remove everything except digits and '?'
        const digitsOnly = val.replace(/\D/g, '');

        if (digitsOnly.length === 8 && !val.includes('-')) {
            const y = digitsOnly.substring(0, 4);
            const m = digitsOnly.substring(4, 6);
            const d = digitsOnly.substring(6, 8);
            e.target.value = `${y}-${m}-${d}${hasQuestionMark ? '?' : ''}`;
        }
    });
}

function setupEventListeners() {
    // Options & Filtering
    document.getElementById('optionsBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('optionsDropdown').classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
        // If the user was dragging/scrolling, don't close dropdowns
        if (state.wasDragged) {
            state.wasDragged = false;
            return;
        }

        // Close dropdowns if clicking outside
        if (!e.target.closest('#optionsBtn') && !e.target.closest('#optionsDropdown')) {
            document.getElementById('optionsDropdown').classList.add('hidden');
        }
        // Legend visibility is now managed exclusively by its toggle button
    });

    document.getElementById('optionsDropdown').addEventListener('click', (e) => {
        e.stopPropagation();
    });

    document.getElementById('legendBox').addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Checkbox Listeners
    const optionMap = {
        'optShowBirth': 'showBirth',
        'optShowDeath': 'showDeath',
        'optShowBonGwan': 'showBonGwan',
        'optShowWeddingDate': 'showWeddingDate',
        'optShowAddress': 'showAddress',
        'optFilterIncomplete': 'filterIncomplete',
        'optFilterUncertain': 'filterUncertain'
    };

    Object.entries(optionMap).forEach(([elId, optKey]) => {
        document.getElementById(elId).addEventListener('change', (e) => {
            state.options[optKey] = e.target.checked;
            render();
        });
    });

    document.getElementById('clearFilterBtn').addEventListener('click', () => {
        state.options.filterPersonId = null;
        searchableSelects.filterPerson.setValue(null);
        render();
    });

    // Viewport Pan & Middle Click Reset
    viewport.addEventListener('mousedown', (e) => {
        state.wasDragged = false; // Reset drag flag on mousedown
        // Middle click (button 1) to reset zoom
        if (e.button === 1) {
            e.preventDefault();
            resetZoomToCenter();
            return;
        }

        if (e.target === treeContainer || e.target === viewport) {
            if (e.ctrlKey) {
                // Start Area Selection
                state.isSelecting = true;
                state.selectionStart = { x: e.clientX, y: e.clientY };
                const selectionBox = document.getElementById('selectionBox');

                // Adjust for viewport offset
                const viewportRect = viewport.getBoundingClientRect();
                const startX = e.clientX - viewportRect.left;
                const startY = e.clientY - viewportRect.top;

                selectionBox.style.left = `${startX}px`;
                selectionBox.style.top = `${startY}px`;
                selectionBox.style.width = '0px';
                selectionBox.style.height = '0px';
                selectionBox.classList.remove('hidden');
            } else {
                // Start Panning
                state.isPanning = true;
                state.dragStart = { x: e.clientX - state.panX, y: e.clientY - state.panY };

                // Clear selection when clicking background
                if (state.selectedIds.size > 0) {
                    state.selectedIds.clear();
                    render();
                }
            }
        }
    });

    window.addEventListener('mousemove', (e) => {
        if (state.isSelecting) {
            state.wasDragged = true;
            const selectionBox = document.getElementById('selectionBox');

            // Get viewport offset to adjust mouse position
            const viewportRect = viewport.getBoundingClientRect();
            const mouseX = e.clientX - viewportRect.left;
            const mouseY = e.clientY - viewportRect.top;
            const startX = state.selectionStart.x - viewportRect.left;
            const startY = state.selectionStart.y - viewportRect.top;

            const left = Math.min(mouseX, startX);
            const top = Math.min(mouseY, startY);
            const width = Math.abs(mouseX - startX);
            const height = Math.abs(mouseY - startY);

            selectionBox.style.left = `${left}px`;
            selectionBox.style.top = `${top}px`;
            selectionBox.style.width = `${width}px`;
            selectionBox.style.height = `${height}px`;

            // Identify people within selection box
            const rect = selectionBox.getBoundingClientRect();
            state.people.forEach(person => {
                const card = document.querySelector(`.person-card[data-id="${person.id}"]`);
                if (card) {
                    const cardRect = card.getBoundingClientRect();
                    const isInside = (
                        cardRect.left >= rect.left &&
                        cardRect.right <= rect.right &&
                        cardRect.top >= rect.top &&
                        cardRect.bottom <= rect.bottom
                    );
                    if (isInside) {
                        state.selectedIds.add(person.id);
                    }
                }
            });
            render();
        } else if (state.isPanning) {
            state.wasDragged = true;
            state.panX = e.clientX - state.dragStart.x;
            state.panY = e.clientY - state.dragStart.y;
            updateTransform();
        } else if (state.dragTarget) {
            state.wasDragged = true;
            handleCardDrag(e);
        }
    });

    window.addEventListener('mouseup', () => {
        if (state.isSelecting) {
            state.isSelecting = false;
            document.getElementById('selectionBox').classList.add('hidden');
        }

        if (state.dragTarget || state.isPanning) {
            if (state.dragTarget) {
                // Only push to history if position actually changed
                const currentState = JSON.stringify(state.people);
                if (state.preDragState !== currentState) {
                    state.history.push(state.preDragState);
                    state.redoStack = [];
                    if (state.history.length > 50) state.history.shift();
                }
            }
            saveData();
            guideGroup.innerHTML = ''; // Clear guides
        }
        state.isPanning = false;
        state.dragTarget = null;
        state.preDragState = null;
    });

    // Zoom
    viewport.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        zoom(delta, e.clientX, e.clientY);
    }, { passive: false });

    // Buttons
    document.getElementById('addPersonBtn').onclick = () => showModal();
    document.getElementById('cleanUpBtn').addEventListener('click', cleanUpLayout);
    document.getElementById('addSpouseBtn').onclick = () => addSpouseRow();

    // Language Toggle
    const langToggleBtn = document.getElementById('langToggleBtn');
    if (langToggleBtn) {
        langToggleBtn.onclick = toggleLanguage;
    }

    // Search Input Handler
    const searchInput = document.getElementById('treeSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.searchTerm = e.target.value.toLowerCase().trim();
            state.searchResultIndex = 0; // Reset index on new search
            render();
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && state.searchTerm) {
                const matches = state.people.filter(person => isPersonMatch(person, state.searchTerm));

                if (matches.length > 0) {
                    const person = matches[state.searchResultIndex % matches.length];
                    centerPerson(person);
                    state.searchResultIndex++;
                    render();
                }
            }
        });
    }

    // Zoom/Pan controls
    document.getElementById('zoomInBtn').onclick = () => zoom(1.2);
    document.getElementById('zoomOutBtn').onclick = () => zoom(0.8);
    document.getElementById('zoomResetBtn').onclick = () => resetZoomToCenter();
    document.getElementById('exportBtn').onclick = exportData;
    document.getElementById('importBtn').onclick = () => fileInput.click();
    document.getElementById('resetBtn').onclick = resetData;
    document.getElementById('legendToggleBtn').onclick = (e) => {
        e.stopPropagation();
        document.getElementById('legendBox').classList.toggle('hidden');
    };
    document.getElementById('closeModalBtn').onclick = hideModal;
    document.getElementById('deletePersonBtn').onclick = deletePerson;

    fileInput.onchange = importData;

    personForm.onsubmit = handleFormSubmit;

    // ESC key to close modal & Zoom shortcuts & Undo/Redo
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !personModal.classList.contains('hidden')) {
            hideModal();
            return;
        }

        // Undo/Redo (Ctrl+Z, Ctrl+Y)
        if (e.ctrlKey) {
            if (e.key === 'z') {
                e.preventDefault();
                undo();
            } else if (e.key === 'y') {
                e.preventDefault();
                redo();
            }
        }

        // Zoom shortcuts (only when modal is not open)
        if (personModal.classList.contains('hidden')) {
            if (e.key === '+' || e.key === '=') {
                zoom(1.2);
            } else if (e.key === '-' || e.key === '_') {
                zoom(0.8);
            } else if (e.key === '*') {
                resetZoomToCenter();
            }
        }
    });

    // Date Input Shortcuts (8 digits to YYYY-MM-DD) & Allow '?'
    ['personBirth', 'personDeath'].forEach(id => {
        attachDateFormatter(document.getElementById(id));
    });
}

function handleCardDrag(e) {
    if (!state.dragTarget) return;

    // Use total delta from start of drag
    const totalDx = (e.clientX - state.dragStart.x) / state.scale;
    const totalDy = (e.clientY - state.dragStart.y) / state.scale;

    // We snap only based on the primary drag target
    const primaryPerson = state.people.find(p => p.id === state.dragTarget);
    if (!primaryPerson) return;

    const primaryInitialPos = state.dragTargetsInitialPos.get(state.dragTarget);
    let targetX = primaryInitialPos.x + totalDx;
    let targetY = primaryInitialPos.y + totalDy;

    // Smart Guides & Snapping (Only for the primary card being dragged)
    guideGroup.innerHTML = '';
    const SNAP_DIST = 12;
    let bestSnapX = { dist: Infinity, coord: null, myIndex: -1 };
    let bestSnapY = { dist: Infinity, coord: null, myIndex: -1 };

    const myPoints = {
        x: [targetX, targetX + CARD_W / 2, targetX + CARD_W],
        y: [targetY, targetY + CARD_H_LOGICAL / 2, targetY + CARD_H_LOGICAL]
    };

    state.people.forEach(other => {
        if (state.selectedIds.has(other.id)) return; // Don't snap against other selected cards

        const otherPoints = {
            x: [other.x, other.x + CARD_W / 2, other.x + CARD_W],
            y: [other.y, other.y + CARD_H_LOGICAL / 2, other.y + CARD_H_LOGICAL]
        };

        myPoints.x.forEach((mx, mi) => {
            otherPoints.x.forEach((ox) => {
                const dist = Math.abs(mx - ox);
                if (dist < SNAP_DIST && dist < bestSnapX.dist) {
                    bestSnapX = { dist, coord: ox, myIndex: mi };
                }
            });
        });

        myPoints.y.forEach((my, mi) => {
            otherPoints.y.forEach((oy) => {
                const dist = Math.abs(my - oy);
                if (dist < SNAP_DIST && dist < bestSnapY.dist) {
                    bestSnapY = { dist, coord: oy, myIndex: mi };
                }
            });
        });
    });

    if (bestSnapX.coord !== null) {
        const offset = [0, CARD_W / 2, CARD_W][bestSnapX.myIndex];
        targetX = bestSnapX.coord - offset;
        renderGuideLine('v', bestSnapX.coord);
    }

    if (bestSnapY.coord !== null) {
        const offset = [0, CARD_H_LOGICAL / 2, CARD_H_LOGICAL][bestSnapY.myIndex];
        targetY = bestSnapY.coord - offset;
        renderGuideLine('h', bestSnapY.coord);
    }

    // Apply the final delta (including snap) to all selected cards
    const finalDx = targetX - primaryInitialPos.x;
    const finalDy = targetY - primaryInitialPos.y;

    state.selectedIds.forEach(id => {
        const p = state.people.find(p => p.id === id);
        const initial = state.dragTargetsInitialPos.get(id);
        if (p && initial) {
            p.x = initial.x + finalDx;
            p.y = initial.y + finalDy;
        }
    });

    render();
}

function renderGuideLine(type, coord) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('class', 'guide-line');
    if (type === 'v') {
        line.setAttribute('x1', coord);
        line.setAttribute('y1', -5000);
        line.setAttribute('x2', coord);
        line.setAttribute('y2', 5000);
    } else {
        line.setAttribute('x1', -5000);
        line.setAttribute('y1', coord);
        line.setAttribute('x2', 5000);
        line.setAttribute('y2', coord);
    }
    guideGroup.appendChild(line);
}

function updateParentFilters(targetKey, selectedParentId) {
    const targetSelect = searchableSelects[targetKey];
    const currentTargetVal = targetSelect.hiddenInput.value;
    const personId = document.getElementById('personId').value;

    // If no parent selected in the source, show all valid people in the target
    if (!selectedParentId) {
        populateSelect(targetKey, currentTargetVal, personId);
        return;
    }

    // If a parent is selected, limit target to their spouses
    const parent = state.people.find(p => p.id === selectedParentId);
    if (parent && parent.spouses) {
        const spouseIds = parent.spouses.map(s => typeof s === 'object' ? s.spouseId : s);

        const filteredOptions = state.people
            .filter(p => spouseIds.includes(p.id))
            .map(p => ({ id: p.id, name: p.name }));

        targetSelect.updateOptions(filteredOptions, currentTargetVal);
    }
}

function populateSelect(key, currentVal, excludeId) {
    const select = searchableSelects[key];
    const options = state.people
        .filter(p => p.id !== excludeId)
        .map(p => ({ id: p.id, name: p.name }));
    select.updateOptions(options, currentVal);
}

// --- UI Actions ---
function updateTransform() {
    // Apply Bounding Box Constraint
    if (state.people.length > 0) {
        const margin = 2000; // Extra space around the family tree
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

        state.people.forEach(p => {
            minX = Math.min(minX, p.x);
            maxX = Math.max(maxX, p.x + CARD_W);
            minY = Math.min(minY, p.y);
            maxY = Math.max(maxY, p.y + CARD_H_LOGICAL);
        });

        const minPanX = window.innerWidth - (maxX + margin) * state.scale;
        const maxPanX = -(minX - margin) * state.scale;
        const minPanY = window.innerHeight - (maxY + margin) * state.scale;
        const maxPanY = -(minY - margin) * state.scale;

        state.panX = Math.max(minPanX, Math.min(maxPanX, state.panX));
        state.panY = Math.max(minPanY, Math.min(maxPanY, state.panY));
    }

    treeContainer.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.scale})`;
    lineGroup.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.scale})`;
    document.getElementById('zoomResetBtn').textContent = `${Math.round(state.scale * 100)}%`;
    saveViewportState();
}

function resetZoomToCenter() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Calculate how much we need to shift pan to keep center
    const dx = (centerX - state.panX) / state.scale;
    const dy = (centerY - state.panY) / state.scale;

    state.panX = centerX - dx * 1.0;
    state.panY = centerY - dy * 1.0;
    state.scale = 1.0;

    updateTransform();
}

function zoom(delta, centerX = window.innerWidth / 2, centerY = window.innerHeight / 2) {
    const newScale = Math.min(Math.max(state.scale * delta, 0.1), 3);

    // Adjust pan to keep center
    const dx = (centerX - state.panX) / state.scale;
    const dy = (centerY - state.panY) / state.scale;

    state.panX = centerX - dx * newScale;
    state.panY = centerY - dy * newScale;
    state.scale = newScale;

    updateTransform();
}

function centerTree() {
    if (state.people.length === 0) return;
    const xs = state.people.map(p => p.x);
    const ys = state.people.map(p => p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);

    const centerX = (minX + maxX + CARD_W) / 2;
    const centerY = (minY + maxY + 150) / 2;

    state.panX = window.innerWidth / 2 - centerX;
    state.panY = window.innerHeight / 2 - centerY;
    updateTransform();
}

function centerPerson(person) {
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;

    // Smoothly center the person
    state.panX = viewW / 2 - (person.x + CARD_W / 2) * state.scale;
    state.panY = viewH / 2 - (person.y + 75) * state.scale;

    updateTransform();
}

/**
 * Dynamic Spouse Rows
 */
function addSpouseRow(spouseData = null) {
    const dict = I18N_DICT[state.lang];
    const container = document.getElementById('spousesContainer');
    const rowId = 'spouse_row_' + Date.now() + Math.random().toString(36).substr(2, 5);
    const spouseId = spouseData ? (typeof spouseData === 'object' ? spouseData.spouseId : spouseData) : '';
    const weddingDate = spouseData ? (typeof spouseData === 'object' ? spouseData.weddingDate : '') : '';
    const divorceDate = spouseData ? (typeof spouseData === 'object' ? (spouseData.divorceDate || '') : '') : '';

    const row = document.createElement('div');
    row.id = rowId;
    row.className = 'flex gap-3 items-start animate-in fade-in slide-in-from-top-2 duration-200';
    row.innerHTML = `
        <div class="flex-[1.5] searchable-select">
            <div class="select-trigger px-3 py-2 text-sm">
                <div class="flex items-center gap-2">
                    <button type="button" class="select-target-btn" title="${dict.selectDirectly}">
                        <i data-lucide="mouse-pointer-2" class="w-3.5 h-3.5"></i>
                    </button>
                    <span class="selected-text">${dict.spousePlaceholder}</span>
                </div>
                <i data-lucide="chevron-down" class="w-4 h-4 text-[#6c5d4a]"></i>
            </div>
            <div class="select-dropdown hidden">
                <div class="select-search-container p-2">
                    <input type="text" class="select-search-input px-3 py-1.5 text-sm" placeholder="${dict.nameSearchPlaceholder}">
                </div>
                <div class="select-options-list"></div>
            </div>
            <input type="hidden" class="spouse-id-input" value="${spouseId}">
        </div>
        <div class="flex-1">
            <input type="text" class="wedding-date-input hanji-input w-full px-3 py-2 text-sm" 
                placeholder="${dict.weddingDatePlaceholder}" value="${weddingDate}">
        </div>
        <div class="flex-1">
            <input type="text" class="divorce-date-input hanji-input w-full px-3 py-2 text-sm" 
                placeholder="${dict.divorceDatePlaceholder}" value="${divorceDate}">
        </div>
        <button type="button" class="remove-spouse-btn hanji-icon-btn hanji-icon-danger shrink-0" title="${dict.deleteSpouseBtn}">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
    `;

    container.appendChild(row);
    lucide.createIcons();

    // Attach date formatters
    attachDateFormatter(row.querySelector('.wedding-date-input'));
    attachDateFormatter(row.querySelector('.divorce-date-input'));

    // Init searchable select for this row
    const select = new SearchableSelect(row.querySelector('.searchable-select'), 'spousePlaceholder', null);

    // Store select instance
    searchableSelects.spouseRows[rowId] = select;

    // Populate options
    const personId = document.getElementById('personId').value;
    const options = state.people
        .filter(p => p.id !== personId)
        .map(p => ({ id: p.id, name: p.name }));
    select.updateOptions(options, spouseId);

    // Setup remove button
    row.querySelector('.remove-spouse-btn').onclick = () => {
        row.remove();
        delete searchableSelects.spouseRows[rowId];
    };

    // Setup selection mode for this row
    row.querySelector('.select-target-btn').onclick = (e) => {
        e.stopPropagation();
        select.close();
        startSelectionMode(rowId);
    };

    return rowId;
}

// --- CRUD Operations ---
function showModal(personId = null) {
    state.selectedIds = new Set(personId ? [personId] : []);
    const person = state.people.find(p => p.id === personId) || { name: '', bonGwan: '', gender: 'male', birth: '', death: '', birthPlace: '', notes: '', spouses: [], parentIds: [] };

    const dict = I18N_DICT[state.lang];
    document.getElementById('modalTitle').textContent = personId ? dict.modalTitle : dict.modalTitleAdd;
    document.getElementById('personId').value = personId || '';
    document.getElementById('personName').value = person.name;
    document.getElementById('personBonGwan').value = person.bonGwan || '';
    document.getElementById('personGender').value = person.gender;
    document.getElementById('personBirth').value = person.birth || '';
    document.getElementById('personDeath').value = person.death || '';
    document.getElementById('personBirthPlace').value = person.birthPlace || '';
    document.getElementById('personNotes').value = person.notes || '';

    // Initial population of dropdowns
    populateSelect('parent1', person.parentIds[0], personId);
    populateSelect('parent2', person.parentIds[1], personId);

    // Multiple spouses
    const spousesContainer = document.getElementById('spousesContainer');
    spousesContainer.innerHTML = '';
    searchableSelects.spouseRows = {};

    if (person.spouses && person.spouses.length > 0) {
        person.spouses.forEach(s => addSpouseRow(s));
    }

    // Apply initial filters if parents are already set
    if (person.parentIds[0]) updateParentFilters('parent2', person.parentIds[0]);
    if (person.parentIds[1]) updateParentFilters('parent1', person.parentIds[1]);

    document.getElementById('deletePersonBtn').classList.toggle('hidden', !personId);
    personModal.classList.remove('hidden');
    lucide.createIcons();
}

function hideModal() {
    personModal.classList.add('hidden');
    state.selectedIds.clear();
}

function handleFormSubmit(e) {
    e.preventDefault();
    pushToHistory();
    const id = document.getElementById('personId').value;
    const name = document.getElementById('personName').value;
    const bonGwan = document.getElementById('personBonGwan').value;
    const gender = document.getElementById('personGender').value;
    const birth = document.getElementById('personBirth').value;
    const death = document.getElementById('personDeath').value;
    const birthPlace = document.getElementById('personBirthPlace').value;
    const notes = document.getElementById('personNotes').value;
    const p1 = document.getElementById('parent1Id').value;
    const p2 = document.getElementById('parent2Id').value;

    // Collect multiple spouses
    const spouseRows = document.querySelectorAll('#spousesContainer > div');
    const spouses = Array.from(spouseRows).map(row => {
        const sId = row.querySelector('.spouse-id-input').value;
        const wDate = row.querySelector('.wedding-date-input').value;
        const dDate = row.querySelector('.divorce-date-input').value;
        return sId ? { spouseId: sId, weddingDate: wDate, divorceDate: dDate } : null;
    }).filter(s => s);

    const parentIds = [p1, p2].filter(pid => pid);

    if (id) {
        // Update
        const person = state.people.find(p => p.id === id);

        // Sync bi-directional spouse relations
        // 1. Clear current ID from old spouses
        person.spouses.forEach(s => {
            const sid = typeof s === 'object' ? s.spouseId : s;
            const spouse = state.people.find(p => p.id === sid);
            if (spouse) {
                spouse.spouses = spouse.spouses.filter(ss => (typeof ss === 'object' ? ss.spouseId : ss) !== id);
            }
        });

        person.name = name;
        person.bonGwan = bonGwan;
        person.gender = gender;
        person.birth = birth;
        person.death = death;
        person.birthPlace = birthPlace;
        person.notes = notes;
        person.parentIds = parentIds;
        person.spouses = spouses;

        // 2. Add current ID to new spouses
        spouses.forEach(s => {
            const spouse = state.people.find(p => p.id === s.spouseId);
            if (spouse) {
                spouse.spouses = spouse.spouses.filter(ss => (typeof ss === 'object' ? ss.spouseId : ss) !== id);
                spouse.spouses.push({ spouseId: id, weddingDate: s.weddingDate, divorceDate: s.divorceDate });
            }
        });
    } else {
        // Create
        const centerX = (window.innerWidth / 2 - state.panX) / state.scale - CARD_W / 2;
        const centerY = (window.innerHeight / 2 - state.panY) / state.scale - CARD_H_LOGICAL / 2;

        const newId = Date.now().toString();
        const newPerson = {
            id: newId,
            name, bonGwan, gender, birth, death, birthPlace, notes, parentIds, spouses,
            x: centerX,
            y: centerY
        };
        state.people.push(newPerson);

        // Add to new spouses
        spouses.forEach(s => {
            const spouse = state.people.find(p => p.id === s.spouseId);
            if (spouse) {
                spouse.spouses.push({ spouseId: newId, weddingDate: s.weddingDate, divorceDate: s.divorceDate });
            }
        });
    }

    saveData();
    hideModal();
    render();
}

function deletePerson() {
    if (state.selectedIds.size === 0) return;
    if (!confirm('정말 삭제하시겠습니까?')) return;

    pushToHistory();
    const idsToDelete = Array.from(state.selectedIds);
    state.people = state.people.filter(p => !state.selectedIds.has(p.id));
    // Cleanup references
    state.people.forEach(p => {
        p.parentIds = p.parentIds.filter(id => !state.selectedIds.has(id));
        p.spouses = p.spouses.filter(s => !state.selectedIds.has(typeof s === 'object' ? s.spouseId : s));
    });

    saveData();
    hideModal();
    render();
}

// --- Selection Mode ---
function startSelectionMode(targetType) {
    const sourceId = document.getElementById('personId').value;
    selectionMode = { active: true, targetType, sourceId };

    document.body.classList.add('selection-mode-active');

    const overlay = document.createElement('div');
    overlay.id = 'selectionOverlay';
    overlay.className = 'selection-overlay';

    const labels = { parent1: '부모 1', parent2: '부모 2' };
    const label = labels[targetType] || '배우자';

    overlay.innerHTML = `
        <i data-lucide="mouse-pointer-2" class="w-5 h-5"></i>
        <span>연결할 <strong>${label}</strong> 카드를 클릭하세요</span>
        <button id="cancelSelectionBtn" class="ml-4 border border-[#f4ebd7]/60 hover:bg-[#f4ebd7] hover:text-[#1e1812] px-3 py-1 text-sm transition-colors">취소</button>
    `;
    document.body.appendChild(overlay);
    lucide.createIcons();

    document.getElementById('cancelSelectionBtn').onclick = stopSelectionMode;
}

function stopSelectionMode() {
    selectionMode.active = false;
    document.body.classList.remove('selection-mode-active');
    const overlay = document.getElementById('selectionOverlay');
    if (overlay) overlay.remove();
}

function handlePersonSelection(targetPersonId) {
    if (!selectionMode.active) return;

    const targetPerson = state.people.find(p => p.id === targetPersonId);
    if (!targetPerson) return;

    // Don't select self
    if (targetPersonId === selectionMode.sourceId) {
        alert('자기 자신을 연결할 수 없습니다.');
        return;
    }

    const { targetType } = selectionMode;

    if (targetType.startsWith('spouse_row_')) {
        searchableSelects.spouseRows[targetType].setValue(targetPersonId);
    } else {
        searchableSelects[targetType].setValue(targetPersonId);

        // Trigger parent-specific effects
        if (targetType === 'parent1' || targetType === 'parent2') {
            handleParentBonGwanInheritance(targetPersonId);
            if (targetType === 'parent1') {
                updateParentFilters('parent2', targetPersonId);
            } else {
                updateParentFilters('parent1', targetPersonId);
            }
        }
    }

    stopSelectionMode();
}

// --- BonGwan Inheritance ---
function handleParentBonGwanInheritance(parentId) {
    const parent = state.people.find(p => p.id === parentId);
    // Inherit only from father (male)
    if (!parent || parent.gender !== 'male') return;

    const bonGwanInput = document.getElementById('personBonGwan');
    const currentBonGwan = bonGwanInput.value.trim();
    const parentBonGwan = (parent.bonGwan || '').trim();

    // 1. Child inherits from Father (If child's is empty)
    if (!currentBonGwan && parentBonGwan) {
        bonGwanInput.value = parentBonGwan;
    }
    // 2. Father inherits from Child (If father's is empty)
    else if (currentBonGwan && !parentBonGwan) {
        pushToHistory(); // Record state before modifying another person
        parent.bonGwan = currentBonGwan;
        saveData();
        render(); // Update father's card if visible
    }
}

// --- Rendering ---
function translateAddress(address, dateStr) {
    if (!address) return address;

    let result = address;

    // 1. 서울 역사적 명칭 처리 (중문 모드일 때만)
    if (state.lang === 'zh' && (result.includes('서울') || result.includes('한성') || result.includes('경성'))) {
        let seoulReplacement = '';
        if (dateStr) {
            const dateVal = dateStr.replace(/-/g, '');
            const year = parseInt(dateVal.substring(0, 4));

            if (year < 1910) {
                seoulReplacement = '漢城府';
            } else if (year >= 1910 && year <= 1945) {
                seoulReplacement = '京城府';
            } else if (year >= 1946) {
                if (dateVal.length >= 8) {
                    seoulReplacement = (dateVal < "20050119") ? '漢城市' : '首爾市';
                } else {
                    seoulReplacement = (year < 2005) ? '漢城市' : '首爾市';
                }
            }
        }

        if (seoulReplacement) {
            result = result.replace(/서울(특별시|시)?/g, seoulReplacement);
            result = result.replace(/한성(부|시)?/g, seoulReplacement);
            result = result.replace(/경성(부)?/g, seoulReplacement);
        }
    }

    // 2. 지명 번역 (중문 모드일 때만)
    if (state.lang === 'zh') {
        const keys = Object.keys(PLACE_NAME_MAP).sort((a, b) => b.length - a.length);
        keys.forEach(key => {
            if (key === '서울' && result.match(/漢城府|京城府|漢城市|首爾市/)) return;
            const regex = new RegExp(key, 'g');
            result = result.replace(regex, PLACE_NAME_MAP[key]);
        });

        // 대만식 관례에 따라 모든 띄어쓰기 제거
        result = result.replace(/\s+/g, '');
    }

    return result;
}

function getRelatedPersonIds(targetId) {
    const related = new Set();
    if (!targetId) return related;

    related.add(targetId);

    // Find ancestors and descendants recursively
    function collect(id) {
        const p = state.people.find(person => person.id === id);
        if (!p) return;

        // Parents
        (p.parentIds || []).forEach(parentId => {
            if (!related.has(parentId)) {
                related.add(parentId);
                collect(parentId);
            }
        });

        // Spouses
        (p.spouses || []).forEach(s => {
            const sId = typeof s === 'object' ? s.spouseId : s;
            if (!related.has(sId)) {
                related.add(sId);
                collect(sId);
            }
        });

        // Children
        state.people.forEach(child => {
            if (child.parentIds && child.parentIds.includes(id)) {
                if (!related.has(child.id)) {
                    related.add(child.id);
                    collect(child.id);
                }
            }
        });
    }

    collect(targetId);
    return related;
}

function render() {
    // Clear
    treeContainer.innerHTML = '';
    lineGroup.innerHTML = '';

    const relatedIds = state.options.filterPersonId ? getRelatedPersonIds(state.options.filterPersonId) : null;

    // Filter People
    const filteredPeople = state.people.filter(person => {
        // 1. Relation Filter
        if (relatedIds && !relatedIds.has(person.id)) return false;

        // 2. Incomplete Filter (Hide if checked)
        if (state.options.filterIncomplete) {
            const isIncomplete = !person.name || !person.bonGwan || !person.birth || !person.birthPlace;
            if (isIncomplete) return false;
        }

        // 3. Uncertain Filter (Hide if checked)
        if (state.options.filterUncertain) {
            const dataStr = JSON.stringify(person);
            if (dataStr.includes('?')) return false;
        }

        return true;
    });

    const filteredIds = new Set(filteredPeople.map(p => p.id));

    // Search matches for count & navigation
    let matches = [];
    if (state.searchTerm) {
        matches = state.people.filter(person => isPersonMatch(person, state.searchTerm));
    }

    const searchCountEl = document.getElementById('searchCount');
    if (searchCountEl) {
        if (matches.length > 0) {
            const currentIndex = (state.searchResultIndex - 1 + matches.length) % matches.length;
            searchCountEl.textContent = `${matches.length > 0 ? currentIndex + 1 : 0} / ${matches.length}`;
            searchCountEl.classList.remove('hidden');
        } else {
            searchCountEl.classList.add('hidden');
        }
    }

    // Render Cards
    filteredPeople.forEach(person => {
        const isSelected = state.selectedIds.has(person.id);
        const isSearching = isPersonMatch(person, state.searchTerm);

        // Focus state for search navigation
        const isFocus = matches.length > 0 && matches[(state.searchResultIndex - 1 + matches.length) % matches.length].id === person.id;

        const card = document.createElement('div');
        card.className = `person-card ${person.gender} ${isSelected ? 'selected' : ''} ${isSearching ? 'searching' : ''} ${isFocus ? 'search-focus' : ''}`;
        card.dataset.id = person.id; // Added for selection logic
        card.style.left = `${person.x}px`;
        card.style.top = `${person.y}px`;

        const birthStr = state.options.showBirth ? (person.birth || '') : '';
        const deathStr = state.options.showDeath && person.death ? `~ ${person.death}` : '';
        const dateLine = (birthStr || deathStr) ? `<div class="person-date">${birthStr} ${deathStr}</div>` : '';
        const translatedAddress = translateAddress(person.birthPlace, person.birth);
        const addressLine = state.options.showAddress && person.birthPlace ? `<div class="person-address line-clamp-2">${translatedAddress}</div>` : '';
        const notesIndicator = person.notes ? `<div class="notes-indicator" title="${person.notes}"><i data-lucide="sticky-note" class="w-3.5 h-3.5"></i></div>` : '';

        card.innerHTML = `
            <div class="card-header">
                <i data-lucide="${person.gender === 'male' ? 'mars' : 'venus'}" class="gender-icon"></i>
                <span class="bon-gwan-text">${state.options.showBonGwan ? (person.bonGwan || '') : ''}</span>
            </div>
            <div class="person-name">${person.name}</div>
            <div class="person-info">
                ${dateLine}
                ${addressLine}
            </div>
            ${notesIndicator}
        `;

        card.onmousedown = (e) => {
            e.stopPropagation();

            if (e.ctrlKey) {
                if (state.selectedIds.has(person.id)) {
                    state.selectedIds.delete(person.id);
                } else {
                    state.selectedIds.add(person.id);
                }
                render();
            } else {
                if (!state.selectedIds.has(person.id)) {
                    state.selectedIds.clear();
                    state.selectedIds.add(person.id);
                    render();
                }
            }

            state.dragTarget = person.id;
            state.dragStart = { x: e.clientX, y: e.clientY };
            state.preDragState = JSON.stringify(state.people);
            // Store initial positions of all selected cards
            state.dragTargetsInitialPos = new Map();
            state.selectedIds.forEach(id => {
                const p = state.people.find(p => p.id === id);
                if (p) state.dragTargetsInitialPos.set(id, { x: p.x, y: p.y });
            });
        };

        card.onclick = (e) => {
            e.stopPropagation();
            if (selectionMode.active) {
                handlePersonSelection(person.id);
            } else if (!e.ctrlKey) {
                showModal(person.id);
            }
        };

        treeContainer.appendChild(card);
    });

    // Render Lines
    // 1. First, render all child lines (Blue) - These are lower in Z-order
    filteredPeople.forEach(person => {
        if (person.parentIds && person.parentIds.length > 0) {
            const parents = person.parentIds
                .filter(pid => pid && filteredIds.has(pid))
                .map(pid => state.people.find(p => p.id === pid))
                .filter(p => p);

            if (parents.length === 2) {
                const p1C = getCenter(parents[0]);
                const p2C = getCenter(parents[1]);
                const midX = (p1C.x + p2C.x) / 2;
                const midY = (p1C.y + p2C.y) / 2;
                const cCenter = getCenter(person);
                drawBezier(midX, midY, cCenter.x, cCenter.y, 'child-line');
            } else if (parents.length === 1) {
                const pC = getCenter(parents[0]);
                const cCenter = getCenter(person);
                drawBezier(pC.x, pC.y, cCenter.x, cCenter.y, 'child-line');
            }
        }
    });

    // 2. Second, render all spouse lines (Pink) - These are higher in Z-order (Hard Constraint)
    filteredPeople.forEach(person => {
        const pCenter = getCenter(person);
        person.spouses.forEach(s => {
            const sId = typeof s === 'object' ? s.spouseId : s;
            const weddingDate = typeof s === 'object' ? s.weddingDate : null;
            const divorceDate = typeof s === 'object' ? s.divorceDate : null;

            if (filteredIds.has(sId)) {
                const spouse = state.people.find(p => p.id === sId);
                if (spouse && state.people.indexOf(person) < state.people.indexOf(spouse)) {
                    const sCenter = getCenter(spouse);
                    const isDivorced = !!divorceDate;
                    drawLine(pCenter, sCenter, `spouse-line ${isDivorced ? 'divorced' : ''}`);

                    if (state.options.showWeddingDate && (weddingDate || divorceDate)) {
                        const labelText = weddingDate && divorceDate
                            ? `${weddingDate}\n~${divorceDate}`
                            : (weddingDate || `~${divorceDate}`);
                        drawTextOnLine(pCenter, sCenter, labelText);
                    }
                }
            }
        });
    });

    lucide.createIcons();
}

function getCenter(person) {
    return { x: person.x + CARD_W / 2, y: person.y + CARD_H_LOGICAL / 2 };
}

function drawLine(p1, p2, className) {
    // Draw visible line (Spouse lines don't need halos to avoid cutting crossing child lines)
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', p1.x);
    line.setAttribute('y1', p1.y);
    line.setAttribute('x2', p2.x);
    line.setAttribute('y2', p2.y);
    line.setAttribute('class', className);
    lineGroup.appendChild(line);
}

function drawBezier(x1, y1, x2, y2, className) {
    const my = (y1 + y2) / 2;
    const d = `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;

    // Draw visible line
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', className);
    lineGroup.appendChild(path);
}

function drawTextOnLine(p1, p2, text) {
    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2;

    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    const textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');

    textEl.setAttribute('x', midX);
    textEl.setAttribute('y', midY - 10);
    textEl.setAttribute('text-anchor', 'middle');
    textEl.setAttribute('class', 'wedding-date-text');

    const lines = text.split('\n');
    lines.forEach((lineText, i) => {
        const tspan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        tspan.setAttribute('x', midX);
        if (i > 0) tspan.setAttribute('dy', '1.2em');
        tspan.textContent = lineText;
        textEl.appendChild(tspan);
    });

    lineGroup.appendChild(textEl);

    const bbox = textEl.getBBox();
    rect.setAttribute('x', bbox.x - 4);
    rect.setAttribute('y', bbox.y - 2);
    rect.setAttribute('width', bbox.width + 8);
    rect.setAttribute('height', bbox.height + 4);
    rect.setAttribute('rx', 2);
    rect.setAttribute('fill', '#f4ebd7');
    rect.setAttribute('stroke', 'rgba(42, 34, 26, 0.28)');
    rect.setAttribute('stroke-width', '1');
    rect.setAttribute('opacity', '0.94');

    lineGroup.insertBefore(rect, textEl);
}

// --- Data Export/Import ---
function exportData() {
    const dataStr = JSON.stringify({
        version: 'v1',
        people: state.people,
        history: state.history,
        redoStack: state.redoStack,
        options: state.options
    }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `가계도_데이터_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
}

function importData(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const imported = JSON.parse(event.target.result);
            state.people = imported.people || [];
            state.lang = imported.lang || 'ko';
            state.history = imported.history || [];
            state.redoStack = imported.redoStack || [];
            if (imported.options) {
                state.options = { ...state.options, ...imported.options };
                updateOptionsUI();
            }
            updateLanguageUI();
            saveData();
            render();
            centerTree();
        } catch (e) {
            alert(I18N_DICT[state.lang].invalidFile);
        }
    };
    reader.readAsText(file);
}

async function resetData() {
    if (confirm(I18N_DICT[state.lang].confirmReset)) {
        pushToHistory();
        const loaded = await loadDefaultFamilyJson(true);
        if (!loaded) {
            state.people = JSON.parse(JSON.stringify(SAMPLE_DATA.people));
            state.lang = 'ko';
            updateLanguageUI();
            saveData();
            render();
            centerTree();
        }
    }
}

/**
 * Resolve overlapping cards
 */
function cleanUpLayout() {
    pushToHistory();

    const iterations = 30; // 겹침 해소를 위한 반복 횟수
    const minGap = 40;     // 카드 사이의 최소 간격 (큰 카드 크기에 맞춰 상향)
    const moveFactor = 0.5; // 이동 강도

    let hasMoved = false;
    const cards = state.people;

    for (let iter = 0; iter < iterations; iter++) {
        let currentIterMoved = false;

        for (let i = 0; i < cards.length; i++) {
            for (let j = i + 1; j < cards.length; j++) {
                const p1 = cards[i];
                const p2 = cards[j];

                // 겹침 확인 (여유 공간 포함)
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;

                const overlapX = (CARD_W + minGap) - Math.abs(dx);
                const overlapY = (CARD_H_MIN + minGap) - Math.abs(dy);

                if (overlapX > 0 && overlapY > 0) {
                    currentIterMoved = true;
                    hasMoved = true;

                    // 더 적게 겹친 방향으로 밀어내기
                    if (overlapX < overlapY) {
                        const push = (overlapX * moveFactor);
                        if (dx > 0) {
                            p1.x += push;
                            p2.x -= push;
                        } else {
                            p1.x -= push;
                            p2.x += push;
                        }
                    } else {
                        const push = (overlapY * moveFactor);
                        if (dy > 0) {
                            p1.y += push;
                            p2.y -= push;
                        } else {
                            p1.y -= push;
                            p2.y += push;
                        }
                    }
                }
            }
        }
        if (!currentIterMoved) break;
    }

    if (hasMoved) {
        // 애니메이션 클래스 추가 후 렌더링
        const cardElements = document.querySelectorAll('.person-card');
        cardElements.forEach(el => el.classList.add('animating'));

        render();
        saveData();

        // 애니메이션 종료 후 클래스 제거
        setTimeout(() => {
            cardElements.forEach(el => el.classList.remove('animating'));
        }, 400);
    }
}

// Start
init();
