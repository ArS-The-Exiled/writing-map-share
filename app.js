(() => {
  const STORAGE_KEY = 'writing-map.share.v1.single';
  const MAPS_KEY = 'writing-map.share.v1.maps';
  const RESULT_TYPE_RESET_KEY = 'writing-map.share.v1.result-type-reset';
  const THEME_KEY = 'writing-map.share.v1.theme';
  const PREFERENCES_KEY = 'writing-map.share.v1.preferences';
  const LEGACY_KEY = 'writing-map.share.v1.legacy';
  const CARD_WIDTH = 260;
  const PREVIOUS_FIRST_X = 170;
  const TIMELINE_LAYOUT_VERSION = 2;
  const TIMELINE_LAYOUT_SHIFT = 154;
  const FIRST_X = PREVIOUS_FIRST_X + TIMELINE_LAYOUT_SHIFT;
  const FIRST_Y = 66;
  const TIMELINE_X = 300;
  const COLUMN_STEP = 405;
  const SNAP_RADIUS = 68;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const COLOR_RECENTS_KEY = 'writing-map.share.v1.color-recents';
  const BUILTIN_PALETTES = [
    { id: 'moss-paper', name: '苔原纸感', background: '#f3f2e9', card: '#fffdf5', line: '#9eaa96', accent: '#55775b' },
    { id: 'sea-mist', name: '海雾蓝灰', background: '#edf3f4', card: '#fcfefe', line: '#91a9b5', accent: '#52788a' },
    { id: 'clay-sun', name: '暖沙陶土', background: '#f4eee7', card: '#fffaf4', line: '#c0a18a', accent: '#9b6044' },
    { id: 'lavender-fog', name: '薰衣草雾', background: '#f0eef5', card: '#fcfaff', line: '#a59ab9', accent: '#6b5c88' },
    { id: 'deep-forest', name: '深林夜色', background: '#1c241f', card: '#29342d', line: '#86998a', accent: '#7fa982' }
  ];
  const COLOR_SWATCHES = [
    '#253129', '#485749', '#78916f', '#a7be9d', '#d5e6d1', '#f3f2e9', '#fffdf5', '#ffffff',
    '#294f5d', '#52788a', '#91a9b5', '#d5e7eb', '#eef6f6', '#e8eef3', '#bdcfe0', '#7994aa',
    '#734a38', '#9b6044', '#c47c5c', '#e5ad82', '#f3dfc7', '#f8efe1', '#7a5c34', '#c2a36c',
    '#554766', '#6b5c88', '#a59ab9', '#d7cfe5', '#f0eef5', '#b76b76', '#d7959d', '#f0d0d1'
  ];

  const canvas = document.getElementById('canvas');
  const canvasZoomSpace = document.getElementById('canvasZoomSpace');
  const workspace = document.querySelector('.workspace');
  const mapSidebar = document.getElementById('mapSidebar');
  const mapList = document.getElementById('mapList');
  const toggleSidebarButton = document.getElementById('toggleSidebar');
  const nodeToolsSidebar = document.getElementById('nodeToolsSidebar');
  const selectionProperties = document.getElementById('selectionProperties');
  const selectionType = document.getElementById('selectionType');
  const selectionSummary = document.getElementById('selectionSummary');
  const selectedNodeTypeRow = document.getElementById('selectedNodeTypeRow');
  const selectedNodeType = document.getElementById('selectedNodeType');
  const selectedNodeColorRow = document.getElementById('selectedNodeColorRow');
  const selectedNodeColor = document.getElementById('selectedNodeColor');
  const selectedNodePreviewArea = document.getElementById('selectedNodePreviewArea');
  const selectedNodePreview = document.getElementById('selectedNodePreview');
  const selectedNodePreviewTitle = document.getElementById('selectedNodePreviewTitle');
  const selectedNodePreviewBody = document.getElementById('selectedNodePreviewBody');
  const selectedNodePreviewResult = document.getElementById('selectedNodePreviewResult');
  const selectedNodePreviewResultText = document.getElementById('selectedNodePreviewResultText');
  const selectedNodeActions = document.getElementById('selectedNodeActions');
  const cancelNodeSettings = document.getElementById('cancelNodeSettings');
  const applyNodeSettings = document.getElementById('applyNodeSettings');
  const resetNodeColorButton = document.getElementById('resetNodeColor');
  const selectedEdgeColorRow = document.getElementById('selectedEdgeColorRow');
  const selectedEdgeColor = document.getElementById('selectedEdgeColor');
  const resetEdgeColorButton = document.getElementById('resetEdgeColor');
  const createMapButton = document.getElementById('createMapButton');
  const addRootButton = document.getElementById('addRoot');
  const addNodeMenu = document.getElementById('addNodeMenu');
  const addTimelineNodeOption = document.getElementById('addTimelineNodeOption');
  const addCardNodeOption = document.getElementById('addCardNodeOption');
  const addResultNodeOption = document.getElementById('addResultNodeOption');
  const placementGhost = document.getElementById('placementGhost');
  const darkModeToggle = document.getElementById('darkModeToggle');
  const settingsButton = document.getElementById('settingsButton');
  const settingsDialog = document.getElementById('settingsDialog');
  const settingsForm = document.getElementById('settingsForm');
  const autoNumberToggle = document.getElementById('autoNumberToggle');
  const startAtZeroToggle = document.getElementById('startAtZeroToggle');
  const templateCard = document.getElementById('nodeTemplate');
  const templateTitle = document.getElementById('templateTitle');
  const templateBody = document.getElementById('templateBody');
  const templateNodeType = document.getElementById('templateNodeType');
  const templateResultRow = document.getElementById('templateResultRow');
  const templatePresetName = document.getElementById('templatePresetName');
  const saveTemplatePresetButton = document.getElementById('saveTemplatePreset');
  const templatePresetStatus = document.getElementById('templatePresetStatus');
  const nodePresetDialog = document.getElementById('nodePresetDialog');
  const nodePresetList = document.getElementById('nodePresetList');
  const nodeToolPanel = document.getElementById('nodeToolPanel');
  const toggleAddNodePanel = document.getElementById('toggleAddNodePanel');
  const templateFill = document.getElementById('templateFill');
  const viewport = document.getElementById('canvasViewport');
  const nodeLayer = document.getElementById('nodeLayer');
  const edgeLayer = document.getElementById('edgeLayer');
  const timelineLayer = document.getElementById('timelineLayer');
  const timelineControls = document.getElementById('timelineControls');
  const storyName = document.getElementById('storyName');
  const searchInput = document.getElementById('globalSearch');
  const searchPopover = document.getElementById('searchPopover');
  const searchList = document.getElementById('searchList');
  const searchCount = document.getElementById('searchCount');
  const saveIndicator = document.getElementById('saveIndicator');
  const saveText = document.getElementById('saveText');
  const undoButton = document.getElementById('undoButton');
  const redoButton = document.getElementById('redoButton');
  const selectAllButton = document.getElementById('selectAll');
  const copyButton = document.getElementById('copySelected');
  const pasteButton = document.getElementById('pasteNodes');
  const deleteButton = document.getElementById('deleteSelected');
  const arrangeButton = document.getElementById('arrangeSelected');
  const jsonFileInput = document.getElementById('jsonFileInput');
  const majorTitleDialog = document.getElementById('majorTitleDialog');
  const majorTitleForm = document.getElementById('majorTitleForm');
  const majorTitleInput = document.getElementById('majorTitleInput');
  const cancelMajorTitle = document.getElementById('cancelMajorTitle');

  const loadedMaps = loadMaps();
  let maps = loadedMaps.maps;
  let activeMapId = loadedMaps.activeMapId;
  let state = maps.find(map => map.id === activeMapId) || maps[0];
  let preferences = loadPreferences();
  let settingsPaletteAtOpen = null;
  let canvasZoom = 1;
  let templateFillCustom = preferences.template?.customFill === true;
  let addNodePanelOpen = false;
  let pendingNodeEdit = null;
  let saveTimer;
  let drawFrame;
  let nodeDrag = null;
  let timelineDrag = null;
  let linkDrag = null;
  let tempPath = null;
  let selectedNodeId = null;
  let selectedEdgeId = null;
  let selectedNodeIds = new Set();
  let selectedEdgeIds = new Set();
  let selectedMajorIds = new Set();
  let selectedPort = null;
  let copiedNodeBundle = null;
  let pendingPort = null;
  let suppressNextPortClick = false;
  let editingMajorId = null;
  let textEditBase = null;
  let textEditTimer = null;
  let marquee = null;
  let canvasPan = null;
  let moderatedPan = null;
  let autoScrollTimer = null;
  let activeDragPointer = null;
  let suppressNextNodeClick = false;
  let suppressNextCanvasClick = false;
  let placementMode = null;
  let placementConfig = null;
  const undoStack = [];
  const redoStack = [];
  const elements = new Map();
  const positions = new Map();
  let nodeColorCache = new Map();

  function makeId() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function createStarterMap() {
    const makeNode = (title, body, x, y, majorTitle = '') => ({
      id: makeId(), title, majorTitle, major: !!majorTitle, hasCard: true,
      body, x, y, width: CARD_WIDTH, fillColor: ''
    });
    const intro = makeNode('欢迎使用写作地图', '把时间轴当作故事主线：先放大纲，再向右接出更细的想法。双击这个格子就能开始编辑。', FIRST_X, 72, '快速上手');
    const question = makeNode('每格写一个问题', '每个格子可以是一段大纲、一个问题或一个事件。单击选中，双击格子编辑标题和内文。', FIRST_X + 380, 72);
    const connection = makeNode('用连线表达关系', '从格子左右两侧的小圆点拖到另一个格子的圆点，即可连接。每个圆点可以连出多条线。', FIRST_X + 380, 270);
    const expand = makeNode('向右逐层展开', '按格子右上角的＋，会新增并连接一个右侧格子。继续展开细节，不用收起内容。', FIRST_X + 380, 468);
    const search = makeNode('随时搜索全图', '按 Ctrl+F 搜索标题、内文和大节点名称。Ctrl+Z 撤销，Ctrl+Y 重做。', FIRST_X + 760, 72);
    const canvas = makeNode('移动与选择', '拖动空白区域平移画布；按住 Ctrl 再拖动可框选。选择多个格子后，可以一起移动或整理。', FIRST_X + 760, 270);
    const save = makeNode('地图自动保存在本机', '左侧地图栏可以新建和切换地图。内容会保存在当前浏览器；导出 JSON 可备份或手动迁移。', FIRST_X + 760, 468);
    const nodes = [intro, question, connection, expand, search, canvas, save];
    const link = (from, to) => ({
      id: makeId(), from: { nodeId: from.id, side: 'right' }, to: { nodeId: to.id, side: 'left' }
    });
    return {
      id: makeId(), title: '新手教学', timelineLayoutVersion: TIMELINE_LAYOUT_VERSION,
      nodes, edges: [link(intro, question), link(intro, connection), link(intro, expand), link(question, search), link(connection, canvas), link(expand, save)]
    };
  }

  function createBlankMap(title) {
    return { id: makeId(), title, timelineLayoutVersion: TIMELINE_LAYOUT_VERSION, nodes: [], edges: [] };
  }

  function validColor(value) {
    return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
  }

  function migrateLegacyEdgeColors(edges, nodes) {
    const colors = new Map((nodes || []).filter(node => node && validColor(node.lineColor)).map(node => [String(node.id), node.lineColor]));
    return edges.map(edge => {
      if (!edge || !edge.from || !edge.to || validColor(edge.color)) return edge;
      const color = colors.get(String(edge.from.nodeId)) || colors.get(String(edge.to.nodeId));
      return color ? { ...edge, color } : edge;
    });
  }

  function contrastText(color) {
    const parts = color.match(/[0-9a-f]{2}/gi).map(value => parseInt(value, 16));
    const lightness = (parts[0] * 299 + parts[1] * 587 + parts[2] * 114) / 1000;
    return lightness > 145 ? '#253129' : '#f3f6f1';
  }

  function blendColors(base, accent, amount) {
    const baseParts = base.match(/[0-9a-f]{2}/gi).map(value => parseInt(value, 16));
    const accentParts = accent.match(/[0-9a-f]{2}/gi).map(value => parseInt(value, 16));
    return `#${baseParts.map((value, index) => Math.round(value * (1 - amount) + accentParts[index] * amount).toString(16).padStart(2, '0')).join('')}`;
  }

  function loadPreferences() {
    const fallback = { autoNumber: false, startAtZero: false, background: '', card: '', line: '', accent: '', template: null, customPalettes: [], nodePresets: [] };
    try {
      const saved = JSON.parse(localStorage.getItem(PREFERENCES_KEY));
      if (!saved || typeof saved !== 'object') return fallback;
      return {
        autoNumber: saved.autoNumber === true,
        startAtZero: saved.startAtZero === true,
        background: validColor(saved.background) ? saved.background : '',
        card: validColor(saved.card) ? saved.card : '',
        line: validColor(saved.line) ? saved.line : '',
        accent: validColor(saved.accent) ? saved.accent : '',
        customPalettes: Array.isArray(saved.customPalettes) ? saved.customPalettes.filter(palette => palette && typeof palette.name === 'string' && validColor(palette.background) && validColor(palette.card) && validColor(palette.line) && validColor(palette.accent)).map(palette => ({ id: String(palette.id || makeId()), name: palette.name.slice(0, 24), background: palette.background, card: palette.card, line: palette.line, accent: palette.accent })) : [],
        nodePresets: Array.isArray(saved.nodePresets) ? saved.nodePresets.filter(preset => preset && typeof preset.name === 'string' && ['node', 'result'].includes(preset.type)).slice(0, 40).map(preset => ({
          id: String(preset.id || makeId()), name: preset.name.trim().slice(0, 24), type: preset.type,
          title: String(preset.title || ''), body: String(preset.body || ''),
          fillColor: validColor(preset.fillColor) ? preset.fillColor : ''
        })).filter(preset => preset.name) : [],
        template: saved.template && typeof saved.template === 'object' ? {
          type: ['major', 'result'].includes(saved.template.type) ? saved.template.type : 'node',
          title: String(saved.template.title || ''), body: String(saved.template.body || ''),
          fillColor: validColor(saved.template.fillColor) ? saved.template.fillColor : '',
          customFill: saved.template.customFill === true || saved.template.inheritColor === false
        } : null
      };
    } catch (error) { return fallback; }
  }

  function savePreferences() {
    try { localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences)); } catch (error) { /* Keep the settings for this session. */ }
  }

  function applyPreferences() {
    const root = document.documentElement;
    const properties = {
      background: '--paper', card: '--card', line: '--link-color', accent: '--green'
    };
    Object.entries(properties).forEach(([key, property]) => {
      if (preferences[key]) root.style.setProperty(property, preferences[key]);
      else root.style.removeProperty(property);
    });
    if (preferences.accent) root.style.setProperty('--green-dark', preferences.accent);
    else root.style.removeProperty('--green-dark');
    if (preferences.accent) root.style.setProperty('--green-pale', blendColors(preferences.background || cssColor('--paper', '#f6f5f1'), preferences.accent, .16));
    else root.style.removeProperty('--green-pale');
    if (preferences.background) {
      const rgb = preferences.background.match(/[0-9a-f]{2}/gi).map(value => parseInt(value, 16));
      const lightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
      const target = lightness > 145 ? [54, 77, 57] : [193, 210, 194];
      const dot = rgb.map((value, index) => Math.round(value * .9 + target[index] * .1));
      root.style.setProperty('--dot-color', `rgb(${dot.join(', ')})`);
    } else root.style.removeProperty('--dot-color');
    document.getElementById('metaThemeColor').content = preferences.background || (root.dataset.theme === 'dark' ? '#171c19' : '#f6f5f1');
  }

  function cssColor(property, fallback) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(property).trim();
    if (validColor(value)) return value;
    const hex = value.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i);
    if (hex) return `#${hex.slice(1).map(part => Number(part).toString(16).padStart(2, '0')).join('')}`;
    return fallback;
  }

  function majorAncestor(node) {
    if (isMajorNode(node)) return node;
    const byId = new Map(state.nodes.map(item => [item.id, item]));
    const queue = [node.id], visited = new Set(queue);
    while (queue.length) {
      const current = queue.shift();
      for (const edge of state.edges) {
        if (edge.to.nodeId !== current) continue;
        const parent = byId.get(edge.from.nodeId);
        if (!parent || visited.has(parent.id)) continue;
        if (isMajorNode(parent)) return parent;
        visited.add(parent.id); queue.push(parent.id);
      }
    }
    return null;
  }

  function majorBranchNodes(majorNode) {
    const byId = new Map(state.nodes.map(item => [item.id, item]));
    const visited = new Set([majorNode.id]);
    const queue = [majorNode.id];
    const descendants = [];
    while (queue.length) {
      const parentId = queue.shift();
      for (const edge of state.edges) {
        if (edge.from.nodeId !== parentId) continue;
        const child = byId.get(edge.to.nodeId);
        if (!child || visited.has(child.id)) continue;
        visited.add(child.id);
        if (isMajorNode(child)) continue;
        descendants.push(child);
        queue.push(child.id);
      }
    }
    return descendants;
  }

  function nodeColors(node) {
    if (nodeColorCache.has(node.id)) return nodeColorCache.get(node.id);
    const ancestor = majorAncestor(node);
    const fill = node.fillColor || (ancestor && ancestor.id !== node.id ? ancestor.fillColor : '') || cssColor('--card', '#fffefa');
    const ink = contrastText(fill);
    const colors = {
      fill, ink,
      muted: ink === '#253129' ? '#485749' : '#d7e2d7',
      divider: blendColors(fill, ink, .16),
      line: cssColor('--link-color', '#acbba7')
    };
    nodeColorCache.set(node.id, colors);
    return colors;
  }

  function isMajorNode(node) {
    return node.major === true;
  }

  function takeSnapshot() {
    const active = document.activeElement;
    let editor = null;
    if (active === storyName || active?.classList?.contains('node-title') || active?.classList?.contains('node-body')) {
      editor = {
        nodeId: active === storyName ? null : active.closest('.story-node')?.dataset.nodeId || null,
        field: active === storyName ? 'storyName' : active.classList.contains('node-title') ? 'node-title' : 'node-body',
        start: active.selectionStart ?? 0,
        end: active.selectionEnd ?? 0
      };
    }
    return JSON.parse(JSON.stringify({
      title: storyName.value,
      nodes: state.nodes,
      edges: state.edges,
      selectedNodeId,
      selectedEdgeId,
      selectedNodeIds: [...selectedNodeIds],
      selectedEdgeIds: [...selectedEdgeIds],
      selectedMajorIds: [...selectedMajorIds],
      selectedPort,
      editor
    }));
  }

  function contentKey(snapshot) {
    return JSON.stringify({ title: snapshot.title, nodes: snapshot.nodes, edges: snapshot.edges });
  }

  function updateHistoryControls() {
    undoButton.disabled = undoStack.length === 0;
    redoButton.disabled = redoStack.length === 0;
    const hasSelection = selectedNodeIds.size || selectedEdgeIds.size || selectedMajorIds.size || selectedPort;
    deleteButton.disabled = !hasSelection;
    deleteButton.title = selectedPort ? '删除该连接点的所有连线'
      : selectedNodeIds.size ? '删除选中的格子和连线'
      : selectedMajorIds.size ? '移除选中的大节点'
      : selectedEdgeIds.size ? '删除选中的连线' : '删除选中的格子和连线';
    deleteButton.setAttribute('aria-label', deleteButton.title);
    arrangeButton.disabled = selectedNodeIds.size < 2;
    copyButton.disabled = selectedNodeIds.size + selectedMajorIds.size === 0;
    pasteButton.disabled = !copiedNodeBundle?.nodes?.length;
  }

  function copySelectedNodes() {
    const selectedIds = new Set([...selectedNodeIds, ...selectedMajorIds]);
    const nodes = state.nodes.filter(node => selectedIds.has(node.id) && (node.hasCard !== false || isMajorNode(node)));
    if (!nodes.length) return;
    copiedNodeBundle = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: []
    };
    updateHistoryControls();
  }

  function pasteCopiedNodes() {
    if (!copiedNodeBundle?.nodes?.length) return;
    const before = captureChangeStart();
    const idMap = new Map(copiedNodeBundle.nodes.map(node => [node.id, makeId()]));
    const newNodes = copiedNodeBundle.nodes.map(original => {
      const node = JSON.parse(JSON.stringify(original));
      node.id = idMap.get(original.id);
      const offsetX = 72, offsetY = 72;
      const requestedX = original.x + offsetX;
      const requestedY = Math.max(24, original.y + offsetY);
      if (node.hasCard !== false) {
        const position = findFreePosition(requestedX, requestedY);
        node.x = position.x;
        node.y = position.y;
      } else {
        node.x = requestedX;
        node.y = requestedY;
      }
      return node;
    });
    const knownIds = new Set([...state.nodes.map(node => node.id), ...newNodes.map(node => node.id)]);
    const newEdges = copiedNodeBundle.edges.map(original => {
      const edge = JSON.parse(JSON.stringify(original));
      edge.id = makeId();
      if (idMap.has(edge.from.nodeId)) edge.from.nodeId = idMap.get(edge.from.nodeId);
      if (idMap.has(edge.to.nodeId)) edge.to.nodeId = idMap.get(edge.to.nodeId);
      return edge;
    }).filter(edge => knownIds.has(edge.from.nodeId) && knownIds.has(edge.to.nodeId));
    state.nodes.push(...newNodes);
    state.edges.push(...newEdges);
    selectedNodeIds = new Set(newNodes.filter(node => node.hasCard !== false).map(node => node.id));
    selectedMajorIds = new Set(newNodes.filter(isMajorNode).map(node => node.id));
    selectedEdgeIds.clear(); selectedPort = null;
    selectedNodeId = selectedNodeIds.values().next().value || null; selectedEdgeId = null;
    drawMap(); syncSelectionStyles(); recordHistory(before); saveSoon();
    const first = newNodes.find(node => node.hasCard !== false);
    if (first) elements.get(first.id)?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
  }

  function recordHistory(before) {
    if (!before || contentKey(before) === contentKey(takeSnapshot())) return;
    undoStack.push(before);
    if (undoStack.length > 120) undoStack.shift();
    redoStack.length = 0;
    updateHistoryControls();
  }

  function flushTextEdit() {
    clearTimeout(textEditTimer);
    textEditTimer = null;
    if (!textEditBase) return;
    const before = textEditBase;
    textEditBase = null;
    recordHistory(before);
  }

  function beginTextEdit(event) {
    const target = event.target;
    if (target !== storyName && !target?.classList?.contains('node-title') && !target?.classList?.contains('node-body')) return;
    if (!textEditBase) {
      textEditBase = takeSnapshot();
      redoStack.length = 0;
      updateHistoryControls();
    }
    clearTimeout(textEditTimer);
  }

  function noteTextEdit() {
    if (!textEditBase) return;
    clearTimeout(textEditTimer);
    textEditTimer = setTimeout(flushTextEdit, 650);
  }

  function captureChangeStart() {
    flushTextEdit();
    return takeSnapshot();
  }

  function restoreSnapshot(snapshot) {
    clearTimeout(textEditTimer);
    textEditTimer = null;
    textEditBase = null;
    state.title = snapshot.title || '未命名故事';
    state.nodes = snapshot.nodes || [];
    state.edges = snapshot.edges || [];
    storyName.value = state.title;
    selectedNodeIds = new Set(snapshot.selectedNodeIds || (snapshot.selectedNodeId ? [snapshot.selectedNodeId] : []));
    selectedEdgeIds = new Set(snapshot.selectedEdgeIds || (snapshot.selectedEdgeId ? [snapshot.selectedEdgeId] : []));
    selectedMajorIds = new Set(snapshot.selectedMajorIds || []);
    selectedNodeId = selectedNodeIds.values().next().value || null;
    selectedEdgeId = selectedEdgeIds.values().next().value || null;
    selectedPort = snapshot.selectedPort || null;
    elements.forEach(card => card.classList.remove('is-editing'));
    state.nodes.forEach(node => {
      if (node.hasCard === false) return;
      const card = ensureElement(node);
      card.querySelector('.node-title').value = node.title || '';
      card.querySelector('.node-body').value = node.body || '';
    });
    if (snapshot.editor?.nodeId && ['node-title', 'node-body'].includes(snapshot.editor.field)) {
      elements.get(snapshot.editor.nodeId)?.classList.add('is-editing');
    }
    drawMap();
    saveSoon();
    updateHistoryControls();
    if (snapshot.editor) {
      requestAnimationFrame(() => {
        const field = snapshot.editor.field === 'storyName'
          ? storyName
          : elements.get(snapshot.editor.nodeId)?.querySelector(`.${snapshot.editor.field}`);
        if (!field) return;
        field.focus();
        try { field.setSelectionRange(snapshot.editor.start, snapshot.editor.end); } catch (error) { /* Some input types have no selection range. */ }
      });
    }
  }

  function undo() {
    flushTextEdit();
    if (!undoStack.length) return;
    const before = undoStack.pop();
    redoStack.push(takeSnapshot());
    restoreSnapshot(before);
  }

  function redo() {
    flushTextEdit();
    if (!redoStack.length) return;
    const after = redoStack.pop();
    undoStack.push(takeSnapshot());
    restoreSnapshot(after);
  }

  function syncSelectionStyles() {
    elements.forEach((card, nodeId) => card.classList.toggle('is-selected', selectedNodeIds.has(nodeId)));
    edgeLayer.querySelectorAll('.map-link').forEach(path => path.classList.toggle('is-selected', selectedEdgeIds.has(path.dataset.edgeId)));
    nodeLayer.querySelectorAll('.port').forEach(port => {
      port.classList.toggle('is-port-selected', selectedPort?.nodeId === port.dataset.nodeId && selectedPort?.side === port.dataset.side);
      port.classList.toggle('is-owner-selected', selectedNodeIds.has(port.dataset.nodeId));
    });
    timelineLayer.querySelectorAll('.time-dot').forEach(dot => {
      const selected = selectedMajorIds.has(dot.dataset.majorId);
      dot.classList.toggle('is-selected', selected);
      if (selected || dot.classList.contains('is-match')) { dot.style.fill = ''; dot.style.stroke = ''; }
      else {
        const node = state.nodes.find(item => item.id === dot.dataset.majorId);
        if (node) { dot.style.fill = nodeColors(node).fill; dot.style.stroke = nodeColors(node).line; }
      }
    });
    timelineLayer.querySelectorAll('.major-index-label').forEach(label => {
      const node = state.nodes.find(item => item.id === label.dataset.majorNumber);
      if (!node) return;
      label.style.fill = label.dataset.match === 'true' ? '#253129'
        : selectedMajorIds.has(node.id)
          ? (document.documentElement.dataset.theme === 'dark' ? '#f3f6f1' : '#253129')
          : contrastText(nodeColors(node).fill);
    });
    timelineControls.querySelectorAll('.major-name-button').forEach(label => label.classList.toggle('is-selected', selectedMajorIds.has(label.dataset.editMajor)));
    edgeLayer.querySelectorAll('.timeline-link').forEach(path => path.classList.toggle('is-selected', selectedMajorIds.has(path.dataset.majorId)));
    renderSelectionProperties();
    updateHistoryControls();
  }

  function renderSelectionProperties() {
    if (!selectionProperties) return;
    const nodeIds = [...new Set([...selectedNodeIds, ...selectedMajorIds])].filter(id => state.nodes.some(node => node.id === id));
    const edges = state.edges.filter(edge => selectedEdgeIds.has(edge.id));
    const hasSelection = !!selectedPort || nodeIds.length > 0 || edges.length > 0;
    selectionProperties.hidden = !hasSelection;
    selectedNodeColorRow.hidden = nodeIds.length === 0 || edges.length > 0 || !!selectedPort;
    resetNodeColorButton.hidden = selectedNodeColorRow.hidden;
    selectedEdgeColorRow.hidden = edges.length === 0 || nodeIds.length > 0 || !!selectedPort;
    resetEdgeColorButton.hidden = selectedEdgeColorRow.hidden;
    if (!hasSelection) return;

    document.getElementById('deletePropertySelection').textContent = selectedPort ? '删除该点的连线' : '删除';
    if (selectedPort) {
      selectionType.textContent = '连接点';
      selectionSummary.textContent = selectedPort.side === 'timeline'
        ? '时间轴大节点连接点'
        : `${selectedPort.side === 'left' ? '左' : '右'}侧连接点`;
      return;
    }
    if (nodeIds.length && !edges.length) {
      const node = state.nodes.find(item => item.id === nodeIds[0]);
      selectionType.textContent = nodeIds.length > 1
        ? `节点（${nodeIds.length}）`
        : selectedMajorIds.has(node.id) && !selectedNodeIds.has(node.id) ? '大节点' : '格子';
      const selectedTimelinePoint = selectedMajorIds.has(node.id) && !selectedNodeIds.has(node.id);
      selectionSummary.textContent = nodeIds.length > 1 ? `已选中 ${nodeIds.length} 个节点` : (selectedTimelinePoint ? node.majorTitle : node.title) || '未命名节点';
      selectedNodeColor.value = nodeColors(node).fill;
      updateColorPicker(selectedNodeColor);
      return;
    }
    if (edges.length && !nodeIds.length) {
      const edge = edges[0];
      const from = state.nodes.find(node => node.id === edge.from.nodeId);
      const to = state.nodes.find(node => node.id === edge.to.nodeId);
      selectionType.textContent = edges.length > 1 ? `连线（${edges.length}）` : '连线';
      selectionSummary.textContent = edges.length > 1 ? `已选中 ${edges.length} 条连线` : `${from?.title || from?.majorTitle || '节点'} → ${to?.title || to?.majorTitle || '节点'}`;
      selectedEdgeColor.value = validColor(edge.color) ? edge.color : cssColor('--link-color', '#acbba7');
      updateColorPicker(selectedEdgeColor);
      return;
    }
    selectionType.textContent = '多个项目';
    selectionSummary.textContent = `${nodeIds.length} 个节点，${edges.length} 条连线`;
  }

  function applySelectedEdgeColor(color) {
    const edges = state.edges.filter(edge => selectedEdgeIds.has(edge.id));
    if (!edges.length) return;
    const before = captureChangeStart();
    edges.forEach(edge => {
      if (color) edge.color = color;
      else delete edge.color;
    });
    drawMap(); syncSelectionStyles(); recordHistory(before); saveSoon();
  }

  function clearSelection() {
    selectedNodeIds.clear(); selectedEdgeIds.clear(); selectedMajorIds.clear();
    selectedNodeId = null; selectedEdgeId = null; selectedPort = null;
    syncSelectionStyles();
  }

  function selectAllItems() {
    selectedNodeIds = new Set(state.nodes.filter(node => node.hasCard !== false && !isMajorNode(node)).map(node => node.id));
    selectedMajorIds = new Set(state.nodes.filter(isMajorNode).map(node => node.id));
    selectedEdgeIds = new Set(state.edges.map(edge => edge.id));
    selectedNodeId = selectedNodeIds.values().next().value || null;
    selectedEdgeId = selectedEdgeIds.values().next().value || null;
    selectedPort = null;
    syncSelectionStyles();
  }

  function selectNode(id, additive = false, toggle = false) {
    selectedPort = null;
    if (!additive) { selectedNodeIds.clear(); selectedEdgeIds.clear(); selectedMajorIds.clear(); }
    if (id) {
      if (toggle && selectedNodeIds.has(id)) selectedNodeIds.delete(id);
      else selectedNodeIds.add(id);
    }
    selectedNodeId = selectedNodeIds.values().next().value || null;
    selectedEdgeId = selectedEdgeIds.values().next().value || null;
    syncSelectionStyles();
  }

  function selectEdge(id, additive = false, toggle = false) {
    selectedPort = null;
    if (!additive) { selectedNodeIds.clear(); selectedEdgeIds.clear(); selectedMajorIds.clear(); }
    if (id) {
      if (toggle && selectedEdgeIds.has(id)) selectedEdgeIds.delete(id);
      else selectedEdgeIds.add(id);
    }
    selectedNodeId = selectedNodeIds.values().next().value || null;
    selectedEdgeId = selectedEdgeIds.values().next().value || null;
    syncSelectionStyles();
  }

  function selectMajor(id, additive = false, toggle = false) {
    selectedPort = null;
    if (!additive) { selectedNodeIds.clear(); selectedEdgeIds.clear(); selectedMajorIds.clear(); }
    if (id) {
      if (toggle && selectedMajorIds.has(id)) selectedMajorIds.delete(id);
      else selectedMajorIds.add(id);
    }
    selectedNodeId = selectedNodeIds.values().next().value || null;
    selectedEdgeId = selectedEdgeIds.values().next().value || null;
    syncSelectionStyles();
  }

  function deleteSelection() {
    if (selectedPort) {
      const { nodeId, side } = selectedPort;
      const hasPortEdges = state.edges.some(edge =>
        (edge.from.nodeId === nodeId && edge.from.side === side) || (edge.to.nodeId === nodeId && edge.to.side === side));
      if (!hasPortEdges) return;
      const before = captureChangeStart();
      state.edges = state.edges.filter(edge =>
        !((edge.from.nodeId === nodeId && edge.from.side === side) || (edge.to.nodeId === nodeId && edge.to.side === side)));
      selectedPort = null;
      drawMap(); recordHistory(before); saveSoon();
      return;
    }
    if (selectedEdgeIds.size && !selectedNodeIds.size && !selectedMajorIds.size) {
      const before = captureChangeStart();
      state.edges = state.edges.filter(edge => !selectedEdgeIds.has(edge.id));
      selectedEdgeIds.clear(); selectedEdgeId = null;
      drawMap(); recordHistory(before); saveSoon();
      return;
    }
    const selectedIds = new Set([...selectedNodeIds].filter(id => state.nodes.some(node => node.id === id && node.hasCard !== false)));
    const selectedMajors = new Set([...selectedMajorIds].filter(id => state.nodes.some(node => node.id === id && isMajorNode(node))));
    if (!selectedIds.size && !selectedMajors.size) return;
    const before = captureChangeStart();
    state.nodes = state.nodes.filter(node => {
      const removeCard = selectedIds.has(node.id);
      const removeMajor = selectedMajors.has(node.id);
      if (removeMajor) { node.major = false; node.majorTitle = ''; }
      if (removeCard) { node.hasCard = false; node.title = ''; node.body = ''; }
      if (removeMajor && node.hasCard) node.x = Math.max(FIRST_X + 36, node.x);
      return node.hasCard !== false || isMajorNode(node);
    });
    state.edges = state.edges.filter(edge => !selectedEdgeIds.has(edge.id) && !selectedIds.has(edge.from.nodeId) && !selectedIds.has(edge.to.nodeId));
    selectedNodeIds.clear(); selectedEdgeIds.clear(); selectedMajorIds.clear(); selectedNodeId = null; selectedEdgeId = null; selectedPort = null;
    drawMap();
    recordHistory(before);
    saveSoon();
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.nodes) && Array.isArray(saved.edges)) {
        return {
          title: saved.title || '未命名故事',
          nodes: saved.nodes.map((node, index) => {
            const x = Number.isFinite(node.x) ? node.x : PREVIOUS_FIRST_X;
            const major = typeof node.major === 'boolean' ? node.major : x <= PREVIOUS_FIRST_X + 35;
            const hasSeparateMajorTitle = typeof node.majorTitle === 'string';
            return {
              id: node.id || makeId(),
              title: String(node.cardTitle ?? (major && !hasSeparateMajorTitle ? '' : node.title || '')),
              majorTitle: String(node.majorTitle ?? (major ? node.title || '' : '')),
              major,
              hasCard: node.hasCard !== false,
              body: node.body || '', hasResult: node.hasResult === true, result: String(node.result || ''), x, y: Number.isFinite(node.y) ? node.y : FIRST_Y + index * 180,
              width: Number.isFinite(node.width) ? Math.max(CARD_WIDTH, node.width) : CARD_WIDTH,
              fillColor: validColor(node.fillColor) ? node.fillColor : ''
            };
          }),
          edges: migrateLegacyEdgeColors(saved.edges.filter(edge => edge && edge.from && edge.to && !(edge.from.side === 'right' && edge.to.side === 'right')), saved.nodes)
        };
      }
    } catch (error) { /* Fall through to an older save or a blank map. */ }

    try {
      const old = JSON.parse(localStorage.getItem(LEGACY_KEY));
      if (old && Array.isArray(old.roots)) {
        const migrated = { title: old.title || '未命名故事', nodes: [], edges: [] };
        let y = FIRST_Y;
        const addOldNode = (node, depth, parentId = null) => {
          const id = node.id || makeId();
          migrated.nodes.push({
            id, title: depth === 0 ? '' : node.title || '', majorTitle: depth === 0 ? node.title || '' : '',
            major: depth === 0, hasCard: true, body: node.body || '', x: PREVIOUS_FIRST_X + depth * COLUMN_STEP, y, width: CARD_WIDTH
          });
          if (parentId) migrated.edges.push({ id: makeId(), from: { nodeId: parentId, side: 'right' }, to: { nodeId: id, side: 'left' } });
          y += 170;
          (node.children || []).forEach(child => addOldNode(child, depth + 1, id));
        };
        old.roots.forEach(root => { addOldNode(root, 0); y += 30; });
        return migrated;
      }
    } catch (error) { /* Start with an empty board if old data is unreadable. */ }
    return { title: '未命名故事', nodes: [], edges: [] };
  }

  function loadMaps() {
    try {
      const resetLegacyResultTypes = localStorage.getItem(RESULT_TYPE_RESET_KEY) !== 'done';
      const saved = JSON.parse(localStorage.getItem(MAPS_KEY));
      if (saved && Array.isArray(saved.maps) && saved.maps.length) {
        const storedMaps = saved.maps.filter(map => map && Array.isArray(map.nodes) && Array.isArray(map.edges)).map((map, mapIndex) => {
          const shiftX = map.timelineLayoutVersion === TIMELINE_LAYOUT_VERSION ? 0 : TIMELINE_LAYOUT_SHIFT;
          const previousFirstX = shiftX ? PREVIOUS_FIRST_X : FIRST_X;
          const nodes = map.nodes.map((node, index) => {
            const x = Number.isFinite(node.x) ? node.x : previousFirstX;
            const major = typeof node.major === 'boolean' ? node.major : x <= previousFirstX + 35;
            const hasSeparateMajorTitle = typeof node.majorTitle === 'string';
            return {
              id: String(node.id || makeId()),
              title: String(node.cardTitle ?? (major && !hasSeparateMajorTitle ? '' : node.title || '')),
              majorTitle: String(node.majorTitle ?? (major ? node.title || '' : '')),
              major, hasCard: node.hasCard !== false, body: String(node.body || ''), hasResult: node.hasResult === true, result: String(node.result || ''), x: x + shiftX,
              y: Number.isFinite(node.y) ? Math.max(24, node.y) : FIRST_Y + index * 180,
              width: Number.isFinite(node.width) ? Math.max(CARD_WIDTH, node.width) : CARD_WIDTH,
              fillColor: validColor(node.fillColor) ? node.fillColor : ''
            };
          });
          const ids = new Set(nodes.map(node => node.id));
          const edges = migrateLegacyEdgeColors(map.edges.filter(edge => edge?.from && edge?.to && !(edge.from.side === 'right' && edge.to.side === 'right') && ids.has(String(edge.from.nodeId)) && ids.has(String(edge.to.nodeId))), map.nodes);
          return {
            id: String(map.id || makeId()), title: String(map.title || `未命名地图 ${mapIndex + 1}`),
            timelineLayoutVersion: TIMELINE_LAYOUT_VERSION, nodes, edges
          };
        });
        if (storedMaps.length) {
          if (resetLegacyResultTypes) {
            storedMaps.forEach(map => map.nodes.forEach(node => {
              if (node.hasResult === true && String(node.result || '').trim()) node.body = `${node.body || ''}${node.body ? '\n' : ''}结果：${node.result}`;
              node.hasResult = false; node.result = '';
            }));
            localStorage.setItem(RESULT_TYPE_RESET_KEY, 'done');
          }
          const activeMapId = storedMaps.some(map => map.id === saved.activeMapId) ? saved.activeMapId : storedMaps[0].id;
          return { maps: storedMaps, activeMapId };
        }
      }
    } catch (error) { /* Migrate the current single-map save below. */ }
    const legacyState = loadState();
    try {
      if (localStorage.getItem(RESULT_TYPE_RESET_KEY) !== 'done') {
        legacyState.nodes.forEach(node => {
          if (node.hasResult === true && String(node.result || '').trim()) node.body = `${node.body || ''}${node.body ? '\n' : ''}结果：${node.result}`;
          node.hasResult = false; node.result = '';
        });
        localStorage.setItem(RESULT_TYPE_RESET_KEY, 'done');
      }
    } catch (error) { /* Ignore unavailable migration markers. */ }
    if (!legacyState.nodes.length && !legacyState.edges.length) {
      const starterMap = createStarterMap();
      return { maps: [starterMap], activeMapId: starterMap.id };
    }
    const firstMap = {
      ...legacyState, id: makeId(), timelineLayoutVersion: TIMELINE_LAYOUT_VERSION,
      nodes: legacyState.nodes.map(node => ({ ...node, x: node.x + TIMELINE_LAYOUT_SHIFT }))
    };
    return { maps: [firstMap], activeMapId: firstMap.id };
  }

  function renderMapList() {
    mapList.replaceChildren();
    maps.forEach(map => {
      const row = document.createElement('div');
      row.className = 'map-item-row';
      const item = document.createElement('button');
      item.type = 'button'; item.className = 'map-item'; item.dataset.mapId = map.id;
      item.classList.toggle('is-active', map.id === activeMapId);
      if (map.id === activeMapId) item.setAttribute('aria-current', 'page');
      const mark = document.createElement('span'); mark.className = 'map-item-mark'; mark.setAttribute('aria-hidden', 'true');
      const copy = document.createElement('span'); copy.className = 'map-item-copy';
      const name = document.createElement('span'); name.className = 'map-item-name'; name.textContent = map.title || '未命名地图';
      const count = map.nodes.filter(node => node.hasCard !== false).length;
      const meta = document.createElement('span'); meta.className = 'map-item-meta'; meta.textContent = `${count} 个格子`;
      copy.append(name, meta); item.append(mark, copy);
      const remove = document.createElement('button');
      remove.type = 'button'; remove.className = 'map-delete'; remove.dataset.deleteMapId = map.id;
      remove.title = `删除地图：${map.title || '未命名地图'}`; remove.setAttribute('aria-label', remove.title);
      remove.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 13h11l1-13M9 7V4h6v3"/></svg>';
      row.append(item, remove);
      mapList.append(row);
    });
  }

  function persistMapsNow() {
    clearTimeout(saveTimer);
    state.title = storyName.value.trim() || '未命名地图';
    const active = maps.find(map => map.id === activeMapId);
    if (active) active.title = state.title;
    try {
      localStorage.setItem(MAPS_KEY, JSON.stringify({ activeMapId, maps }));
      saveIndicator.classList.remove('saving');
      saveText.textContent = '已保存到此设备';
      renderMapList();
    } catch (error) {
      saveIndicator.classList.remove('saving');
      saveText.textContent = '浏览器暂时无法保存';
    }
  }

  function saveSoon() {
    clearTimeout(saveTimer);
    saveIndicator.classList.add('saving');
    saveText.textContent = '正在保存…';
    saveTimer = setTimeout(persistMapsNow, 350);
  }

  function switchMap(mapId) {
    if (mapId === activeMapId) return;
    const next = maps.find(map => map.id === mapId);
    if (!next) return;
    cancelCardPlacement(); closeAddNodeMenu();
    flushTextEdit();
    persistMapsNow();
    cancelAnimationFrame(drawFrame);
    nodeDrag = null; timelineDrag = null; linkDrag = null; tempPath?.remove(); tempPath = null;
    marquee?.element?.remove(); marquee = null; canvas.classList.remove('is-marquee-selecting');
    clearPendingPort(); clearSnapVisuals();
    if (majorTitleDialog.open) majorTitleDialog.close();
    editingMajorId = null;
    activeMapId = mapId; state = next; storyName.value = state.title;
    selectedNodeId = null; selectedEdgeId = null; selectedNodeIds.clear(); selectedEdgeIds.clear(); selectedMajorIds.clear(); selectedPort = null;
    undoStack.length = 0; redoStack.length = 0;
    searchInput.value = ''; searchPopover.hidden = true; searchList.replaceChildren(); searchCount.textContent = '0 个匹配';
    elements.clear(); positions.clear(); nodeLayer.replaceChildren();
    drawMap(); updateHistoryControls(); renderMapList();
    persistMapsNow();
  }

  function createMap() {
    flushTextEdit();
    persistMapsNow();
    const nextNumber = maps.length + 1;
    const map = createBlankMap(`未命名地图 ${nextNumber}`);
    maps.push(map);
    switchMap(map.id);
  }

  function deleteMap(mapId) {
    const map = maps.find(item => item.id === mapId);
    if (!map) return;
    if (!window.confirm(`确定删除地图“${map.title || '未命名地图'}”吗？此操作无法撤销。`)) return;
    flushTextEdit();
    persistMapsNow();
    const deletedIndex = maps.findIndex(item => item.id === mapId);
    maps = maps.filter(item => item.id !== mapId);
    if (!maps.length) maps.push(createBlankMap('未命名地图'));
    if (activeMapId === mapId) {
      const next = maps[Math.min(deletedIndex, maps.length - 1)];
      switchMap(next.id);
    } else {
      renderMapList();
      persistMapsNow();
    }
  }

  function createNode(x, y, shouldRecord = true, major = false, config = {}) {
    const before = shouldRecord ? captureChangeStart() : null;
    const node = {
      id: makeId(), title: String(config.title || ''), majorTitle: '', major, hasCard: true,
      body: String(config.body || ''), hasResult: config.hasResult === true, result: String(config.result || ''), x, y, width: CARD_WIDTH,
      fillColor: validColor(config.fillColor) ? config.fillColor : ''
    };
    state.nodes.push(node);
    ensureElement(node);
    selectedEdgeIds.clear(); selectedPort = null;
    if (major) {
      selectedNodeIds.clear(); selectedMajorIds = new Set([node.id]);
      selectedNodeId = null;
    } else {
      selectedMajorIds.clear(); selectedNodeIds = new Set([node.id]); selectedNodeId = node.id;
    }
    selectedEdgeId = null;
    drawMap();
    if (before) recordHistory(before);
    saveSoon();
    elements.get(node.id)?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: major ? 'nearest' : 'center' });
    return node;
  }

  function createTimelineNode() {
    const y = state.nodes.length ? Math.max(...state.nodes.map(node => node.y + (elements.get(node.id)?.offsetHeight || 96))) + 48 : FIRST_Y;
    createNode(FIRST_X, y, true, true);
  }

  function closeAddNodeMenu() {
    addNodeMenu.hidden = true;
    addRootButton.setAttribute('aria-expanded', 'false');
  }

  function placementCoordinates(clientX, clientY) {
    const point = canvasPoint(clientX, clientY);
    return findFreePosition(Math.max(FIRST_X, point.x - CARD_WIDTH / 2), Math.max(FIRST_Y, point.y - 52));
  }

  function updatePlacementGhost(clientX, clientY) {
    const position = placementCoordinates(clientX, clientY);
    placementGhost.style.left = `${position.x}px`;
    placementGhost.style.top = `${position.y}px`;
    return position;
  }

  function beginCardPlacement(kind, config = {}) {
    placementMode = kind;
    placementConfig = { title: String(config.title || ''), body: String(config.body || ''), fillColor: validColor(config.fillColor) ? config.fillColor : '' };
    closeAddNodeMenu();
    const resultPreview = placementGhost.querySelector('.placement-ghost-result');
    resultPreview.hidden = kind !== 'result';
    placementGhost.querySelector('.placement-ghost-title').textContent = placementConfig.title || (kind === 'result' ? '结果方块' : '新节点');
    placementGhost.querySelector('.placement-ghost-body').textContent = placementConfig.body || '点击画布放置 · Esc 取消';
    const fill = placementConfig.fillColor || cssColor('--card', '#fffefa');
    const ink = contrastText(fill);
    placementGhost.style.setProperty('--node-fill', fill);
    placementGhost.style.setProperty('--node-ink', ink);
    placementGhost.style.setProperty('--node-muted', ink === '#253129' ? '#485749' : '#d7e2d7');
    placementGhost.style.setProperty('--node-divider', blendColors(fill, ink, .16));
    const resultText = resultPreview.querySelector('span');
    if (resultText) resultText.textContent = '放置后填写结果';
    placementGhost.hidden = false;
    const rect = viewport.getBoundingClientRect();
    updatePlacementGhost(rect.left + viewport.clientWidth / 2, rect.top + viewport.clientHeight / 2);
  }

  function cancelCardPlacement() {
    placementMode = null;
    placementConfig = null;
    placementGhost.hidden = true;
  }

  function placeCardAt(clientX, clientY) {
    const position = updatePlacementGhost(clientX, clientY);
    const isResult = placementMode === 'result';
    const config = placementConfig || {};
    cancelCardPlacement();
    createNode(position.x, position.y, true, false, { ...config, hasResult: isResult, result: '' });
  }

  function syncSelectedNodeType() {
    const selectedId = selectedNodeIds.size === 1 ? [...selectedNodeIds][0]
      : selectedMajorIds.size === 1 ? [...selectedMajorIds][0] : selectedNodeId;
    const node = state.nodes.find(item => item.id === selectedId && item.hasCard !== false);
    selectedNodeTypeRow.hidden = !node;
    if (node) {
      if (!pendingNodeEdit || pendingNodeEdit.nodeId !== node.id) {
        pendingNodeEdit = { nodeId: node.id, fillColor: node.fillColor || '', hasResult: node.hasResult === true };
      }
      selectedNodeType.value = pendingNodeEdit.hasResult ? 'result' : 'node';
      updateSelectedNodePreview();
    } else {
      selectedNodePreviewArea.hidden = true; selectedNodePreview.hidden = true; selectedNodeActions.hidden = true;
    }
  }

  function selectedCardNode() {
    const selectedId = selectedNodeIds.size === 1 ? [...selectedNodeIds][0]
      : selectedMajorIds.size === 1 ? [...selectedMajorIds][0] : selectedNodeId;
    return state.nodes.find(item => item.id === selectedId && item.hasCard !== false) || null;
  }

  function updateSelectedNodePreview() {
    const node = state.nodes.find(item => item.id === pendingNodeEdit?.nodeId && item.hasCard !== false);
    if (!node) { selectedNodePreviewArea.hidden = true; selectedNodePreview.hidden = true; selectedNodeActions.hidden = true; return; }
    const ancestor = majorAncestor(node);
    const fill = pendingNodeEdit.fillColor || (ancestor && ancestor.id !== node.id ? ancestor.fillColor : '') || cssColor('--card', '#fffefa');
    const ink = contrastText(fill);
    selectedNodePreview.style.setProperty('--node-fill', fill);
    selectedNodePreview.style.setProperty('--node-ink', ink);
    selectedNodePreview.style.setProperty('--node-muted', ink === '#253129' ? '#485749' : '#d7e2d7');
    selectedNodePreview.style.setProperty('--node-divider', blendColors(fill, ink, .16));
    selectedNodePreviewTitle.textContent = node.title || '新节点';
    selectedNodePreviewBody.textContent = node.body || '节点内容';
    selectedNodePreviewResult.hidden = !pendingNodeEdit.hasResult;
    selectedNodePreviewResultText.textContent = node.result || '结果内容';
    selectedNodePreviewArea.hidden = false;
    selectedNodePreview.hidden = false;
    selectedNodeActions.hidden = false;
    selectedNodeColor.value = validColor(pendingNodeEdit.fillColor) ? pendingNodeEdit.fillColor : fill;
    selectedNodeType.value = pendingNodeEdit.hasResult ? 'result' : 'node';
  }

  function beginPendingNodeEdit(node) {
    if (!node || node.hasCard === false) return;
    pendingNodeEdit = { nodeId: node.id, fillColor: node.fillColor || '', hasResult: node.hasResult === true };
    updateSelectedNodePreview();
  }

  function openRightNodeSettings() {
    workspace.classList.add('is-node-tools-open');
    nodeToolsSidebar.setAttribute('aria-hidden', 'false');
  }

  function closeRightNodeSettings() {
    workspace.classList.remove('is-node-tools-open');
    nodeToolsSidebar.setAttribute('aria-hidden', 'true');
  }

  function insertTimelineNodeAfter(anchorId) {
    const anchor = state.nodes.find(node => node.id === anchorId && isMajorNode(node));
    if (!anchor) return;
    const before = captureChangeStart();
    const anchorHeight = elements.get(anchor.id)?.offsetHeight || 96;
    const y = anchor.y + anchorHeight + 24;
    const shift = 96 + 48;
    state.nodes.forEach(node => { if (node.id !== anchor.id && node.y >= y) node.y += shift; });
    const node = { id: makeId(), title: '', majorTitle: '', major: true, hasCard: true, body: '', x: FIRST_X, y, width: CARD_WIDTH };
    state.nodes.push(node);
    ensureElement(node);
    selectedNodeIds.clear(); selectedMajorIds = new Set([node.id]); selectedEdgeIds.clear(); selectedPort = null;
    selectedNodeId = null; selectedEdgeId = null;
    drawMap(); recordHistory(before); saveSoon();
  }

  function insertTimelineNodeAtStart() {
    const before = captureChangeStart();
    const shift = 96 + 48;
    state.nodes.forEach(node => { node.y += shift; });
    const node = { id: makeId(), title: '', majorTitle: '', major: true, hasCard: true, body: '', x: FIRST_X, y: FIRST_Y, width: CARD_WIDTH };
    state.nodes.push(node);
    ensureElement(node);
    selectedNodeIds.clear(); selectedMajorIds = new Set([node.id]); selectedEdgeIds.clear(); selectedPort = null;
    selectedNodeId = null; selectedEdgeId = null;
    drawMap(); recordHistory(before); saveSoon();
  }

  function openMajorTitleDialog(nodeId) {
    const node = state.nodes.find(item => item.id === nodeId && isMajorNode(item));
    if (!node) return;
    editingMajorId = node.id;
    selectMajor(node.id);
    elements.get(node.id)?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    majorTitleInput.value = node.majorTitle || '';
    if (!majorTitleDialog.open) majorTitleDialog.showModal();
    requestAnimationFrame(() => { majorTitleInput.focus(); majorTitleInput.select(); });
  }

  function focusMajor(nodeId) {
    const node = state.nodes.find(item => item.id === nodeId && isMajorNode(item));
    if (!node) return;
    selectMajor(node.id);
    elements.get(node.id)?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
  }

  function saveMajorTitle(event) {
    event.preventDefault();
    const node = state.nodes.find(item => item.id === editingMajorId);
    if (!node) { majorTitleDialog.close(); return; }
    const before = captureChangeStart();
    node.majorTitle = majorTitleInput.value;
    editingMajorId = null;
    majorTitleDialog.close();
    drawMap(); recordHistory(before); saveSoon();
  }

  function findFreePosition(x, y) {
    const margin = 22;
    const offsets = [0];
    for (let step = 1; step < 100; step++) offsets.push(step * 28, -step * 28);
    for (const offset of offsets) {
      const candidateY = Math.max(24, y + offset);
      const collision = state.nodes.some(node => {
        if (node.hasCard === false) return false;
        const height = elements.get(node.id)?.offsetHeight || 126;
        const width = node.width || CARD_WIDTH;
        return x < node.x + width + margin && x + CARD_WIDTH + margin > node.x &&
          candidateY < node.y + height + margin && candidateY + 126 + margin > node.y;
      });
      if (!collision) return { x, y: candidateY };
    }
    return { x, y: Math.max(24, y + 2800) };
  }

  function addConnectedNode(parentId) {
    const parent = state.nodes.find(node => node.id === parentId);
    if (!parent) return;
    const before = captureChangeStart();
    const position = findFreePosition(parent.x + nodeWidth(parent) + (COLUMN_STEP - CARD_WIDTH), parent.y);
    const child = createNode(position.x, position.y, false, false);
    state.edges.push({ id: makeId(), from: { nodeId: parent.id, side: 'right' }, to: { nodeId: child.id, side: 'left' } });
    selectedNodeIds = new Set([child.id]); selectedMajorIds.clear(); selectedEdgeIds.clear(); selectedPort = null;
    selectedNodeId = child.id;
    drawMap();
    recordHistory(before);
    saveSoon();
  }

  function deleteNodeCompletely(nodeId) {
    const node = state.nodes.find(item => item.id === nodeId);
    if (!node) return;
    const before = captureChangeStart();
    state.nodes = state.nodes.filter(item => item.id !== nodeId);
    state.edges = state.edges.filter(edge => edge.from.nodeId !== nodeId && edge.to.nodeId !== nodeId);
    selectedNodeIds.delete(nodeId); selectedMajorIds.delete(nodeId);
    selectedNodeId = selectedNodeIds.values().next().value || null;
    selectedEdgeIds.clear(); selectedEdgeId = null; selectedPort = null;
    drawMap(); recordHistory(before); saveSoon();
  }

  function updateTemplatePreview() {
    const title = templateTitle.value.trim() || (templateNodeType.value === 'major' ? '时间轴大节点' : '新节点');
    templateCard.style.setProperty('--node-fill', templateFillCustom ? templateFill.value : cssColor('--card', '#fffefa'));
    templateCard.style.borderColor = cssColor('--line', '#d9ddd5');
    document.getElementById('templatePreviewTitle').textContent = title;
    document.getElementById('templatePreviewBody').textContent = templateBody.value.trim() || '拖入画布';
  }

  function saveTemplatePreferences() {
    preferences.template = { type: templateNodeType.value, title: templateTitle.value, body: templateBody.value, fillColor: templateFill.value, customFill: templateFillCustom };
    savePreferences();
  }

  function builtInNodePresets(type) {
    const isResult = type === 'result';
    return [
      { id: `builtin-${type}-default`, name: isResult ? '结果方块' : '一般方块', type, title: '', body: '', fillColor: '' },
      { id: `builtin-${type}-accent`, name: isResult ? '强调结果方块' : '强调方块', type, title: '', body: '', fillColor: cssColor('--green', '#567a61') },
      { id: `builtin-${type}-soft`, name: isResult ? '柔和结果方块' : '柔和方块', type, title: '', body: '', fillColor: cssColor('--green-pale', '#eaf1e9') }
    ];
  }

  function renderNodePresetPicker(type) {
    nodePresetList.replaceChildren();
    const builtIns = builtInNodePresets(type);
    const savedPresets = preferences.nodePresets.filter(preset => preset.type === type);
    const addSection = (title, presets) => {
      if (!presets.length) return;
      const heading = document.createElement('h3');
      heading.className = 'node-preset-section-title';
      heading.textContent = title;
      nodePresetList.append(heading);
      presets.forEach(preset => {
        const option = document.createElement('button');
        option.type = 'button';
        option.className = 'node-preset-option';
        const swatch = document.createElement('span');
        swatch.className = 'node-preset-swatch';
        swatch.style.backgroundColor = preset.fillColor || cssColor('--card', '#fffefa');
        const copy = document.createElement('span');
        copy.className = 'node-preset-copy';
        const name = document.createElement('strong');
        name.textContent = preset.name;
        const detail = document.createElement('span');
        detail.textContent = [preset.title, preset.body].filter(Boolean).join(' · ') || (preset.fillColor ? `自定义颜色 ${preset.fillColor}` : '使用当前默认颜色');
        copy.append(name, detail);
        option.append(swatch, copy);
        option.addEventListener('click', () => {
          nodePresetDialog.close();
          beginCardPlacement(type, preset);
        });
        nodePresetList.append(option);
      });
    };
    addSection('内建方案', builtIns);
    addSection('我的方案', savedPresets);
  }

  function openNodePresetPicker(type) {
    closeAddNodeMenu();
    renderNodePresetPicker(type);
    if (!nodePresetDialog.open) nodePresetDialog.showModal();
  }

  function saveCurrentNodePreset() {
    const name = templatePresetName.value.trim();
    if (!name) {
      templatePresetStatus.textContent = '请先输入方案名称';
      templatePresetName.focus();
      return;
    }
    const type = templateNodeType.value;
    if (!['node', 'result'].includes(type)) {
      templatePresetStatus.textContent = '时间轴大节点不需要放置方案';
      return;
    }
    const preset = {
      id: makeId(), name: name.slice(0, 24), type,
      title: templateTitle.value.trim(), body: templateBody.value.trim(),
      fillColor: templateFillCustom ? templateFill.value : ''
    };
    preferences.nodePresets = [
      ...preferences.nodePresets.filter(item => !(item.type === type && item.name === preset.name)),
      preset
    ].slice(-40);
    savePreferences();
    templatePresetName.value = '';
    templatePresetStatus.textContent = `已保存「${preset.name}」`;
  }

  function resetTemplateColors() {
    templateFill.value = cssColor('--card', '#fffefa');
    templateFillCustom = false;
    updateTemplatePreview();
    saveTemplatePreferences();
    refreshColorPickers();
  }

  function openSettings() {
    document.getElementById('settingBackground').value = cssColor('--paper', '#f6f5f1');
    document.getElementById('settingCard').value = cssColor('--card', '#fffefa');
    document.getElementById('settingLine').value = cssColor('--link-color', '#acbba7');
    document.getElementById('settingAccent').value = cssColor('--green', '#567a61');
    autoNumberToggle.checked = preferences.autoNumber;
    startAtZeroToggle.checked = preferences.startAtZero;
    darkModeToggle.checked = document.documentElement.dataset.theme === 'dark';
    renderPalettePresets();
    settingsPaletteAtOpen = currentSettingsPalette();
    const current = settingsPaletteAtOpen;
    const matched = [...BUILTIN_PALETTES, ...preferences.customPalettes].find(palette => ['background', 'card', 'line', 'accent'].every(key => palette[key].toLowerCase() === current[key].toLowerCase()));
    document.getElementById('palettePreset').value = matched ? matched.id : '';
    refreshColorPickers();
    settingsDialog.showModal();
  }

  function currentSettingsPalette() {
    return {
      background: document.getElementById('settingBackground').value,
      card: document.getElementById('settingCard').value,
      line: document.getElementById('settingLine').value,
      accent: document.getElementById('settingAccent').value
    };
  }

  function renderPalettePresets() {
    const select = document.getElementById('palettePreset');
    select.replaceChildren(new Option('当前配色', ''));
    BUILTIN_PALETTES.forEach(palette => select.add(new Option(palette.name, palette.id)));
    if (preferences.customPalettes.length) {
      const group = document.createElement('optgroup');
      group.label = '我的预设';
      preferences.customPalettes.forEach(palette => group.append(new Option(palette.name, palette.id)));
      select.append(group);
    }
  }

  function applyPaletteToSettings(palette) {
    if (!palette) return;
    for (const key of ['background', 'card', 'line', 'accent']) {
      const input = document.getElementById(`setting${key[0].toUpperCase()}${key.slice(1)}`);
      input.value = palette[key];
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    refreshColorPickers();
  }

  function addCurrentPalette() {
    const nameInput = document.getElementById('newPaletteName');
    const name = nameInput.value.trim() || `自定义配色 ${preferences.customPalettes.length + 1}`;
    const palette = { id: makeId(), name, ...currentSettingsPalette() };
    preferences.customPalettes.push(palette);
    savePreferences();
    renderPalettePresets();
    document.getElementById('palettePreset').value = palette.id;
    nameInput.value = '';
  }

  function readRecentColors() {
    try {
      const recent = JSON.parse(localStorage.getItem(COLOR_RECENTS_KEY));
      return Array.isArray(recent) ? recent.filter(validColor).slice(0, 10) : [];
    } catch (error) { return []; }
  }

  function writeRecentColor(color) {
    if (!validColor(color)) return;
    const recent = [color, ...readRecentColors().filter(item => item.toLowerCase() !== color.toLowerCase())].slice(0, 10);
    try { localStorage.setItem(COLOR_RECENTS_KEY, JSON.stringify(recent)); } catch (error) { /* Ignore optional recent-color storage failures. */ }
    refreshColorPickers();
  }

  function colorParts(color) {
    return [1, 3, 5].map(index => parseInt(color.slice(index, index + 2), 16));
  }

  function rgbHex(parts) {
    return `#${parts.map(value => Math.max(0, Math.min(255, Number(value) || 0)).toString(16).padStart(2, '0')).join('')}`;
  }

  function rgbToHsv(color) {
    const [r8, g8, b8] = colorParts(color);
    const r = r8 / 255, g = g8 / 255, b = b8 / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
    let h = 0;
    if (delta) {
      if (max === r) h = 60 * (((g - b) / delta) % 6);
      else if (max === g) h = 60 * ((b - r) / delta + 2);
      else h = 60 * ((r - g) / delta + 4);
    }
    return { h: (h + 360) % 360, s: max ? delta / max : 0, v: max };
  }

  function hsvHex(h, s, v) {
    const chroma = v * s;
    const x = chroma * (1 - Math.abs((h / 60) % 2 - 1));
    const m = v - chroma;
    let rgb;
    if (h < 60) rgb = [chroma, x, 0];
    else if (h < 120) rgb = [x, chroma, 0];
    else if (h < 180) rgb = [0, chroma, x];
    else if (h < 240) rgb = [0, x, chroma];
    else if (h < 300) rgb = [x, 0, chroma];
    else rgb = [chroma, 0, x];
    return rgbHex(rgb.map(channel => Math.round((channel + m) * 255)));
  }

  function closeColorMenus(except = null) {
    document.querySelectorAll('.color-picker-menu:not([hidden])').forEach(menu => {
      if (menu !== except) menu.hidden = true;
    });
  }

  function updateColorPicker(input) {
    const picker = input?._colorPicker;
    if (!picker) return;
    const color = validColor(input.value) ? input.value : '#ffffff';
    picker.sample.style.background = color;
    picker.value.textContent = color.toUpperCase();
    const [red, green, blue] = colorParts(color);
    const hsv = rgbToHsv(color);
    picker.hex.value = color.toUpperCase();
    [red, green, blue].forEach((value, index) => {
      picker.numbers[index].value = String(value);
    });
    picker.plane.style.backgroundColor = `hsl(${hsv.h} 100% 50%)`;
    picker.planeMarker.style.left = `${hsv.s * 100}%`;
    picker.planeMarker.style.top = `${(1 - hsv.v) * 100}%`;
    picker.hueMarker.style.left = `${hsv.h / 360 * 100}%`;
    const recents = readRecentColors();
    picker.recent.replaceChildren();
    recents.forEach(recentColor => picker.recent.append(makeColorSwatch(recentColor, input)));
  }

  function makeColorSwatch(color, input) {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'picker-swatch'; button.style.background = color;
    button.title = color.toUpperCase(); button.setAttribute('aria-label', `选择颜色 ${color}`);
    button.addEventListener('click', () => setPickerColor(input, color, true));
    return button;
  }

  function setPickerColor(input, color, remember = false, commit = true) {
    if (!validColor(color)) return;
    input.value = color.toLowerCase();
    input.dispatchEvent(new Event('input', { bubbles: true }));
    if (commit) input.dispatchEvent(new Event('change', { bubbles: true }));
    if (remember) writeRecentColor(color.toLowerCase());
  }

  function installColorPickers() {
    document.querySelectorAll('input[type="color"]').forEach(input => {
      if (input._colorPicker) return;
      const wrapper = document.createElement('div'); wrapper.className = 'color-picker';
      const trigger = document.createElement('button'); trigger.type = 'button'; trigger.className = 'color-picker-trigger';
      const sample = document.createElement('span'); sample.className = 'color-picker-sample';
      const value = document.createElement('code'); value.className = 'color-picker-value';
      trigger.append(sample, value);
      const menu = document.createElement('div'); menu.className = 'color-picker-menu'; menu.hidden = true;
      menu.addEventListener('pointerdown', event => event.stopPropagation());
      const commonTitle = document.createElement('p'); commonTitle.className = 'picker-section-title'; commonTitle.textContent = '常用配色';
      const swatches = document.createElement('div'); swatches.className = 'picker-swatches';
      COLOR_SWATCHES.forEach(color => swatches.append(makeColorSwatch(color, input)));
      const recentTitle = document.createElement('p'); recentTitle.className = 'picker-section-title'; recentTitle.textContent = '最近用过';
      const recent = document.createElement('div'); recent.className = 'picker-recents';
      const actions = document.createElement('div'); actions.className = 'picker-actions';
      const eyedropper = document.createElement('button'); eyedropper.type = 'button'; eyedropper.textContent = '滴管取色';
      eyedropper.disabled = typeof window.EyeDropper !== 'function';
      eyedropper.title = eyedropper.disabled ? '当前浏览器不支持滴管取色' : '从屏幕上拾取颜色';
      eyedropper.addEventListener('click', async () => {
        if (typeof window.EyeDropper !== 'function') return;
        menu.hidden = true;
        try { const result = await new window.EyeDropper().open(); setPickerColor(input, result.sRGBHex, true); }
        catch (error) { /* Canceling the system picker leaves the current color unchanged. */ }
      });
      actions.append(eyedropper);
      const advanced = document.createElement('details'); advanced.className = 'picker-rgb';
      const summary = document.createElement('summary'); summary.textContent = '彩虹选色 / RGB 与 HEX 数字';
      const visual = document.createElement('div'); visual.className = 'picker-visual-picker';
      const plane = document.createElement('div'); plane.className = 'picker-color-plane'; plane.tabIndex = 0; plane.setAttribute('role', 'slider'); plane.setAttribute('aria-label', '饱和度与明度');
      const planeMarker = document.createElement('span'); planeMarker.className = 'picker-color-plane-marker'; plane.append(planeMarker);
      const hue = document.createElement('div'); hue.className = 'picker-hue-strip'; hue.tabIndex = 0; hue.setAttribute('role', 'slider'); hue.setAttribute('aria-label', '色相');
      const hueMarker = document.createElement('span'); hueMarker.className = 'picker-hue-marker'; hue.append(hueMarker);
      visual.append(plane, hue);
      const grid = document.createElement('div'); grid.className = 'picker-rgb-grid';
      const numbers = [];
      const updateFromSurface = (surface, event, mode) => {
        const rect = surface.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const hsv = rgbToHsv(input.value);
        if (mode === 'hue') hsv.h = ratio * 360;
        else { hsv.s = ratio; hsv.v = 1 - Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)); }
        setPickerColor(input, hsvHex(hsv.h, hsv.s, hsv.v), false, false);
      };
      const attachSurface = (surface, mode) => {
        surface.addEventListener('pointerdown', event => {
          if (event.button !== 0) return;
          event.preventDefault();
          surface.setPointerCapture(event.pointerId);
          updateFromSurface(surface, event, mode);
        });
        surface.addEventListener('pointermove', event => {
          if (surface.hasPointerCapture(event.pointerId)) updateFromSurface(surface, event, mode);
        });
        surface.addEventListener('pointerup', event => {
          if (!surface.hasPointerCapture(event.pointerId)) return;
          updateFromSurface(surface, event, mode);
          surface.releasePointerCapture(event.pointerId);
          input.dispatchEvent(new Event('change', { bubbles: true }));
          writeRecentColor(input.value);
        });
        surface.addEventListener('keydown', event => {
          if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
          event.preventDefault();
          const hsv = rgbToHsv(input.value);
          if (mode === 'hue') hsv.h = (hsv.h + (event.key === 'ArrowRight' || event.key === 'ArrowUp' ? 5 : 355)) % 360;
          else if (event.key === 'ArrowLeft') hsv.s = Math.max(0, hsv.s - .02);
          else if (event.key === 'ArrowRight') hsv.s = Math.min(1, hsv.s + .02);
          else if (event.key === 'ArrowUp') hsv.v = Math.min(1, hsv.v + .02);
          else hsv.v = Math.max(0, hsv.v - .02);
          setPickerColor(input, hsvHex(hsv.h, hsv.s, hsv.v), false, false);
          input.dispatchEvent(new Event('change', { bubbles: true }));
          writeRecentColor(input.value);
        });
      };
      attachSurface(plane, 'plane'); attachSurface(hue, 'hue');
      ['R', 'G', 'B'].forEach((channel, index) => {
        const row = document.createElement('label'); row.append(document.createTextNode(channel));
        const number = document.createElement('input'); number.type = 'number'; number.min = '0'; number.max = '255'; number.step = '1';
        row.append(number); grid.append(row); numbers.push(number);
        const updateChannel = () => {
          const parts = colorParts(input.value); parts[index] = Number(number.value);
          setPickerColor(input, rgbHex(parts), false, false);
        };
        number.addEventListener('input', updateChannel);
        number.addEventListener('change', () => { input.dispatchEvent(new Event('change', { bubbles: true })); writeRecentColor(input.value); });
      });
      const hexRow = document.createElement('label'); hexRow.className = 'picker-hex'; hexRow.append(document.createTextNode('HEX'));
      const hex = document.createElement('input'); hex.type = 'text'; hex.maxLength = 7; hex.spellcheck = false; hex.autocomplete = 'off';
      hex.addEventListener('input', () => { if (validColor(hex.value)) setPickerColor(input, hex.value, false, false); });
      hex.addEventListener('change', () => { if (validColor(hex.value)) { input.dispatchEvent(new Event('change', { bubbles: true })); writeRecentColor(hex.value); } });
      hexRow.append(hex); grid.append(hexRow);
      advanced.append(summary, visual, grid);
      menu.append(commonTitle, swatches, recentTitle, recent, actions, advanced);
      input.classList.add('native-color-input'); input.tabIndex = -1; input.disabled = true; input.setAttribute('aria-hidden', 'true');
      input.after(wrapper); wrapper.append(trigger, menu);
      input._colorPicker = { wrapper, trigger, sample, value, menu, recent, hex, plane, planeMarker, hueMarker, numbers };
      input.addEventListener('input', () => updateColorPicker(input));
      trigger.addEventListener('click', () => {
        const opening = menu.hidden;
        closeColorMenus(menu);
        if (!opening) { menu.hidden = true; return; }
        updateColorPicker(input); menu.hidden = false;
        const rect = trigger.getBoundingClientRect();
        const width = Math.min(292, window.innerWidth - 28);
        menu.style.left = `${Math.max(14, Math.min(rect.left, window.innerWidth - width - 14))}px`;
        const menuHeight = Math.min(menu.getBoundingClientRect().height, window.innerHeight - 28);
        menu.style.top = `${Math.max(14, Math.min(rect.bottom + 6, window.innerHeight - menuHeight - 14))}px`;
      });
      updateColorPicker(input);
    });
  }

  function refreshColorPickers() {
    document.querySelectorAll('input[type="color"]').forEach(input => updateColorPicker(input));
  }

  function saveSettings(event) {
    event.preventDefault();
    preferences = {
      ...preferences,
      autoNumber: autoNumberToggle.checked,
      startAtZero: startAtZeroToggle.checked,
      background: document.getElementById('settingBackground').value,
      card: document.getElementById('settingCard').value,
      line: document.getElementById('settingLine').value,
      accent: document.getElementById('settingAccent').value
    };
    applyPreferences();
    if (!templateFillCustom) templateFill.value = cssColor('--card', '#fffefa');
    updateTemplatePreview(); saveTemplatePreferences(); savePreferences();
    refreshColorPickers();
    settingsDialog.close(); drawMap();
  }

  function ensureElement(node) {
    if (elements.has(node.id)) return elements.get(node.id);
    const card = document.createElement('article');
    card.className = 'story-node';
    card.dataset.nodeId = node.id;

    const leftPort = document.createElement('button');
    leftPort.type = 'button'; leftPort.className = 'port port-left';
    leftPort.dataset.side = 'left'; leftPort.dataset.nodeId = node.id;
    leftPort.title = isMajorNode(node) ? '大节点连接点：拖线连接其他节点，或依次点击两个连接点' : '拖线，或依次点击两个连接点';
    leftPort.setAttribute('aria-label', isMajorNode(node) ? '大节点左侧连接点' : '左侧连接点');

    const rightPort = document.createElement('button');
    rightPort.type = 'button'; rightPort.className = 'port port-right';
    rightPort.dataset.side = 'right'; rightPort.dataset.nodeId = node.id;
    rightPort.title = isMajorNode(node) ? '大节点连接点：拖线连接其他节点，或依次点击两个连接点' : '拖线，或依次点击两个连接点';
    rightPort.setAttribute('aria-label', isMajorNode(node) ? '大节点右侧连接点' : '右侧连接点');

    const title = document.createElement('textarea');
    title.className = 'node-title'; title.value = node.title; title.placeholder = ''; title.rows = 1; title.wrap = 'off'; title.readOnly = true;
    title.setAttribute('aria-label', '节点名称');
    const add = document.createElement('button');
    add.type = 'button'; add.className = 'node-add'; add.dataset.action = 'add-right';
    add.title = '在右侧新增并连接节点'; add.setAttribute('aria-label', '在右侧新增并连接节点'); add.textContent = '+';
    const remove = document.createElement('button');
    remove.type = 'button'; remove.className = 'node-remove'; remove.dataset.action = 'remove-node';
    remove.title = '删除节点和所有连线'; remove.setAttribute('aria-label', '删除节点和所有连线'); remove.textContent = '−';
    const settings = document.createElement('button');
    settings.type = 'button'; settings.className = 'node-settings'; settings.dataset.action = 'settings-node';
    settings.title = '节点设置'; settings.setAttribute('aria-label', '节点设置');
    settings.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z"/></svg>';
    const body = document.createElement('textarea');
    body.className = 'node-body'; body.placeholder = ''; body.value = node.body;
    body.rows = 2; body.readOnly = true; body.setAttribute('aria-label', '节点内容');
    const divider = document.createElement('div'); divider.className = 'title-divider'; ariaHide(divider);
    const resultRow = document.createElement('div'); resultRow.className = 'node-result-row';
    const resultLabel = document.createElement('span'); resultLabel.className = 'node-result-label'; resultLabel.textContent = '结果';
    const result = document.createElement('textarea'); result.className = 'node-result'; result.placeholder = ''; result.value = node.result || '';
    result.rows = 1; result.readOnly = true; result.setAttribute('aria-label', '结果内容');
    result.addEventListener('click', () => {
      if (node.hasResult !== true) return;
      card.classList.add('is-editing');
      card.querySelectorAll('.node-title, .node-body, .node-result').forEach(field => { field.readOnly = false; });
      result.focus();
    });
    result.addEventListener('input', () => {
      const current = state.nodes.find(item => item.id === node.id);
      if (!current) return;
      current.result = result.value;
      autosizeResult(result);
      noteTextEdit(); saveSoon(); scheduleDraw();
    });
    resultRow.append(resultLabel, result);

    card.append(leftPort, rightPort, add, remove, settings, title, divider, body, resultRow);
    nodeLayer.append(card);
    elements.set(node.id, card);
    autosizeTitle(title);
    autosizeBody(body);
    return card;
  }

  function ariaHide(element) { element.setAttribute('aria-hidden', 'true'); }

  const measureCanvas = document.createElement('canvas');
  const measureContext = measureCanvas.getContext('2d');

  function nodeWidth(node) { return Math.max(CARD_WIDTH, node.width || CARD_WIDTH); }

  function autosizeTitle(textarea) {
    const style = getComputedStyle(textarea);
    measureContext.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const longestLine = (textarea.value || '').split('\n').reduce((width, line) => Math.max(width, measureContext.measureText(line).width), 0);
    const width = Math.max(CARD_WIDTH, Math.ceil(longestLine + 36 + 90));
    const lineHeight = parseFloat(style.lineHeight) || 21;
    textarea.style.height = `${Math.max(lineHeight, textarea.value.split('\n').length * lineHeight)}px`;
    return width;
  }

  function autosizeBody(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.max(38, textarea.scrollHeight)}px`;
  }

  function autosizeResult(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.max(22, textarea.scrollHeight)}px`;
  }

  function pointFor(node, side) {
    const card = elements.get(node.id);
    const height = positions.get(node.id)?.height || (card ? card.offsetHeight : 126);
    if (side === 'timeline' && isMajorNode(node)) return { x: TIMELINE_X, y: node.y + height / 2 };
    return { x: node.x + (side === 'right' ? nodeWidth(node) : 0), y: node.y + height / 2 };
  }

  function curve(a, b) {
    const dx = b.x - a.x;
    const direction = dx < 0 ? -1 : 1;
    const bend = Math.max(44, Math.min(150, Math.abs(dx) * .45));
    return `M ${a.x} ${a.y} C ${a.x + bend * direction} ${a.y}, ${b.x - bend * direction} ${b.y}, ${b.x} ${b.y}`;
  }

  function svgElement(tag, attrs = {}) {
    const element = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([name, value]) => element.setAttribute(name, value));
    return element;
  }

  function drawMap() {
    nodeColorCache = new Map();
    const query = searchInput.value.trim().toLocaleLowerCase();
    for (const node of state.nodes) {
      if (node.hasCard === false) { positions.delete(node.id); continue; }
      const card = ensureElement(node);
      const title = card.querySelector('.node-title');
      const body = card.querySelector('.node-body');
      const resultRow = card.querySelector('.node-result-row');
      const result = card.querySelector('.node-result');
      const editing = card.classList.contains('is-editing');
      title.readOnly = !editing;
      body.readOnly = !editing;
      result.readOnly = !editing;
      result.value = node.result || '';
      resultRow.hidden = node.hasResult !== true;
      title.style.cursor = editing ? 'text' : 'default';
      node.width = autosizeTitle(title);
      const colors = nodeColors(node);
      card.style.setProperty('--node-fill', colors.fill);
      card.style.setProperty('--node-ink', colors.ink);
      card.style.setProperty('--node-muted', colors.muted);
      card.style.setProperty('--node-divider', colors.divider);
      card.style.width = `${nodeWidth(node)}px`;
      autosizeBody(body);
      autosizeResult(result);
      card.style.left = `${node.x}px`;
      card.style.top = `${node.y}px`;
      card.classList.toggle('is-selected', selectedNodeIds.has(node.id));
      card.querySelectorAll('.port').forEach(port => port.classList.toggle('is-port-selected', selectedPort?.nodeId === port.dataset.nodeId && selectedPort?.side === port.dataset.side));
      card.querySelectorAll('.port').forEach(port => port.classList.toggle('is-owner-selected', selectedNodeIds.has(node.id)));
      positions.set(node.id, { x: node.x, y: node.y, width: nodeWidth(node), height: card.offsetHeight });
    }
    for (const [id, card] of elements) {
      if (!state.nodes.some(node => node.id === id && node.hasCard !== false)) { card.remove(); elements.delete(id); positions.delete(id); }
    }

    const maxRight = state.nodes.filter(node => node.hasCard !== false).reduce((max, node) => Math.max(max, node.x + nodeWidth(node)), FIRST_X + CARD_WIDTH);
    const maxBottom = state.nodes.reduce((max, node) => Math.max(max, node.y + (positions.get(node.id)?.height || 126)), FIRST_Y);
    const width = Math.max(1120, viewport.clientWidth + 80, maxRight + 150);
    const height = Math.max(620, maxBottom + 260, viewport.clientHeight + 1000, viewport.scrollTop + viewport.clientHeight + 900);
    canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
    syncCanvasZoomSpace(width, height);
    edgeLayer.setAttribute('width', width); edgeLayer.setAttribute('height', height); edgeLayer.setAttribute('viewBox', `0 0 ${width} ${height}`);
    timelineLayer.setAttribute('width', width); timelineLayer.setAttribute('height', height); timelineLayer.setAttribute('viewBox', `0 0 ${width} ${height}`);
    edgeLayer.replaceChildren(); timelineLayer.replaceChildren(); timelineControls.replaceChildren();

    const axisX = TIMELINE_X;
    const timelineNodes = state.nodes.filter(isMajorNode).sort((a, b) => a.y - b.y);
    timelineLayer.append(svgElement('path', { d: `M ${axisX} 0 L ${axisX} ${height}`, class: 'timeline-line' }));
    timelineNodes.forEach((node, index) => {
      const point = pointFor(node, 'left');
      const cy = node.y + (positions.get(node.id)?.height || 126) / 2;
      const majorMatches = query && node.majorTitle?.toLocaleLowerCase().includes(query);
      const isMajorSelected = selectedMajorIds.has(node.id);
      const displayNumber = index + (preferences.startAtZero ? 0 : 1);
      const dot = svgElement('circle', { cx: axisX, cy, r: preferences.autoNumber ? 10 : 4, class: `time-dot${isMajorSelected ? ' is-selected' : ''}${majorMatches ? ' is-match' : ''}`, 'data-major-id': node.id, tabindex: 0, 'aria-label': preferences.autoNumber ? `时间轴节点 ${displayNumber}` : '时间轴大节点' });
      if (!majorMatches && !isMajorSelected) {
        dot.style.fill = nodeColors(node).fill;
        dot.style.stroke = nodeColors(node).line;
      }
      timelineLayer.append(dot);
      if (preferences.autoNumber) {
        const number = svgElement('text', { x: axisX, y: cy + 3, class: 'major-index-label', 'data-major-number': node.id, 'aria-hidden': 'true' });
        number.textContent = String(displayNumber);
        number.dataset.match = String(!!majorMatches);
        number.style.fill = majorMatches ? '#253129' : isMajorSelected
          ? (document.documentElement.dataset.theme === 'dark' ? '#f3f6f1' : '#253129')
          : contrastText(nodeColors(node).fill);
        timelineLayer.append(number);
      }
      if (node.hasCard !== false) {
        const rootLink = svgElement('path', { d: `M ${axisX + 4} ${cy} L ${point.x} ${point.y}`, class: 'timeline-link' });
        rootLink.dataset.majorId = node.id;
        const rootHit = svgElement('path', { d: `M ${axisX + 18} ${cy} L ${point.x} ${point.y}`, class: 'map-link-hit timeline-link-hit', 'data-major-link': node.id });
        edgeLayer.append(rootHit);
        edgeLayer.append(rootLink);
      }

      const add = document.createElement('button');
      add.type = 'button'; add.className = 'timeline-add'; add.dataset.insertAfter = node.id;
      add.title = '在此大节点之后插入'; add.setAttribute('aria-label', '在此大节点之后新增时间节点');
      add.textContent = '+'; add.style.top = `${cy}px`;
      const remove = document.createElement('button');
      remove.type = 'button'; remove.className = 'timeline-remove'; remove.dataset.removeMajor = node.id;
      remove.title = '删除大节点和所有连线'; remove.setAttribute('aria-label', '删除大节点和所有连线');
      remove.textContent = '−'; remove.style.top = `${cy + 16}px`;
      const name = document.createElement('button');
      name.type = 'button'; name.className = 'major-name-button'; name.dataset.editMajor = node.id;
      name.title = node.majorTitle || '双击编辑大节点名称'; name.textContent = node.majorTitle || ''; name.style.top = `${cy}px`;
      add.style.top = `${cy - 16}px`;
      name.classList.toggle('is-selected', selectedMajorIds.has(node.id));
      name.classList.toggle('is-match', !!majorMatches);
      timelineControls.append(add, name, remove);
    });
    if (!timelineNodes.length) {
      const add = document.createElement('button');
      add.type = 'button'; add.className = 'timeline-add'; add.dataset.insertFirst = 'true';
      add.classList.add('is-nearest-axis');
      add.title = '新增第一个时间节点'; add.setAttribute('aria-label', '新增第一个时间节点');
      add.textContent = '+'; add.style.top = `${FIRST_Y + 48}px`;
      timelineControls.append(add);
    }

    const nodeById = new Map(state.nodes.map(node => [node.id, node]));
    const matchingIds = new Set();
    if (query) state.nodes.forEach(node => {
      if (`${node.title} ${node.body} ${node.hasResult ? '结果' : ''} ${node.result || ''} ${node.majorTitle || ''}`.toLocaleLowerCase().includes(query)) matchingIds.add(node.id);
    });
    state.edges.forEach(edge => {
      const from = nodeById.get(edge.from.nodeId), to = nodeById.get(edge.to.nodeId);
      if (!from || !to) return;
      const d = curve(pointFor(from, edge.from.side), pointFor(to, edge.to.side));
      const hit = svgElement('path', { d, class: 'map-link-hit', 'data-edge-id': edge.id });
      const path = svgElement('path', { d, class: 'map-link', 'data-edge-id': edge.id });
      if (matchingIds.has(from.id) || matchingIds.has(to.id)) path.classList.add('is-related');
      if (selectedEdgeIds.has(edge.id)) path.classList.add('is-selected');
      if (validColor(edge.color) && !selectedEdgeIds.has(edge.id)) path.style.stroke = edge.color;
      edgeLayer.append(hit, path);
    });

    canvas.classList.toggle('is-empty', !state.nodes.some(node => node.hasCard !== false || isMajorNode(node)));
    applySearch(searchInput.value, false);
    renderSelectionProperties();
    if (addNodePanelOpen) selectionProperties.hidden = true;
    syncSelectedNodeType();
    updateHistoryControls();
  }

  function scheduleDraw() {
    cancelAnimationFrame(drawFrame);
    drawFrame = requestAnimationFrame(drawMap);
  }

  function canvasPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return { x: (clientX - rect.left) / canvasZoom, y: (clientY - rect.top) / canvasZoom };
  }

  function syncCanvasZoomSpace(width = parseFloat(canvas.style.width) || 1120, height = parseFloat(canvas.style.height) || 620) {
    canvas.style.transform = `scale(${canvasZoom})`;
    canvasZoomSpace.style.width = `${width * canvasZoom}px`;
    canvasZoomSpace.style.height = `${height * canvasZoom}px`;
  }

  function zoomCanvasAt(clientX, clientY, wheelDelta) {
    const nextZoom = Math.max(.45, Math.min(2, canvasZoom * Math.exp(-wheelDelta * .00065)));
    if (Math.abs(nextZoom - canvasZoom) < .001) return;

    const rect = canvas.getBoundingClientRect();
    const contentX = (clientX - rect.left) / canvasZoom;
    const contentY = (clientY - rect.top) / canvasZoom;
    const viewportRect = viewport.getBoundingClientRect();
    canvasZoom = nextZoom;
    syncCanvasZoomSpace();
    canvas.getBoundingClientRect();
    canvasZoomSpace.getBoundingClientRect();
    viewport.scrollLeft = contentX * canvasZoom - (clientX - viewportRect.left);
    viewport.scrollTop = contentY * canvasZoom - (clientY - viewportRect.top);
  }

  function scrollAtDragPointer(clientX, clientY) {
    const rect = viewport.getBoundingClientRect();
    const margin = 14, maxSpeed = 16;
    const speed = (position, start, end) => {
      if (position < start + margin) return -Math.ceil(maxSpeed * Math.min(1, (start + margin - position) / margin));
      if (position > end - margin) return Math.ceil(maxSpeed * Math.min(1, (position - (end - margin)) / margin));
      return 0;
    };
    const dx = speed(clientX, rect.left, rect.right), dy = speed(clientY, rect.top, rect.bottom);
    viewport.scrollLeft += dx;
    viewport.scrollTop += dy;
    return { dx, dy, nearEdge: clientX < rect.left + margin || clientX > rect.right - margin || clientY < rect.top + margin || clientY > rect.bottom - margin };
  }

  function hasActiveEdgeDrag() {
    return !!(nodeDrag?.active || timelineDrag?.active || linkDrag?.moved);
  }

  function stopAutoScroll() {
    if (autoScrollTimer) clearInterval(autoScrollTimer);
    autoScrollTimer = null;
    activeDragPointer = null;
  }

  function autoScrollViewport(clientX, clientY) {
    activeDragPointer = { clientX, clientY };
    if (!hasActiveEdgeDrag()) { stopAutoScroll(); return; }
    const update = () => {
      const result = scrollAtDragPointer(activeDragPointer.clientX, activeDragPointer.clientY);
      // Keep the drag calculation running even at the current scroll limit. It
      // grows the canvas from the dragged item's new position, giving the next
      // auto-scroll tick more room to move into.
      if (nodeDrag?.active && (result.dx || result.dy)) updateNodeDragAt(activeDragPointer.clientX, activeDragPointer.clientY);
      if (timelineDrag?.active && (result.dx || result.dy)) updateTimelineDragAt(activeDragPointer.clientX, activeDragPointer.clientY);
      if (linkDrag?.moved && (result.dx || result.dy)) updateLinkPreview(activeDragPointer);
      return result;
    };
    const result = update();
    if (!hasActiveEdgeDrag() || !result.nearEdge) { stopAutoScroll(); return; }
    if (!autoScrollTimer) {
      autoScrollTimer = setInterval(() => {
        if (!activeDragPointer || !hasActiveEdgeDrag()) { stopAutoScroll(); return; }
        update();
      }, 42);
    }
  }

  function startLink(event, port) {
    event.preventDefault();
    const node = state.nodes.find(item => item.id === port.dataset.nodeId);
    if (!node) return;
    selectNode(node.id);
    const side = port.dataset.side;
    const start = pointFor(node, side);
    linkDrag = { nodeId: node.id, side, start, snapTarget: null, moved: false };
    tempPath = svgElement('path', { d: curve(start, start), class: 'map-link temporary-link' });
    edgeLayer.append(tempPath);
    port.setPointerCapture(event.pointerId);
    nodeLayer.querySelectorAll('.story-node').forEach(card => card.classList.add('linking'));
  }

  function clearSnapVisuals() {
    nodeLayer.querySelectorAll('.is-snap-target').forEach(card => card.classList.remove('is-snap-target'));
    nodeLayer.querySelectorAll('.is-snap-port').forEach(port => port.classList.remove('is-snap-port'));
    timelineLayer.querySelectorAll('.is-snap-target').forEach(dot => dot.classList.remove('is-snap-target'));
  }

  function clearPendingPort() {
    pendingPort = null;
    nodeLayer.querySelectorAll('.is-pending-port').forEach(port => port.classList.remove('is-pending-port'));
    timelineLayer.querySelectorAll('.is-pending-port').forEach(port => port.classList.remove('is-pending-port'));
  }

  function alreadyConnected(first, second) {
    return state.edges.some(edge =>
      (edge.from.nodeId === first.nodeId && edge.to.nodeId === second.nodeId) ||
      (edge.from.nodeId === second.nodeId && edge.to.nodeId === first.nodeId)
    );
  }

  function connectedByPorts(first, second) {
    return state.edges.find(edge =>
      (edge.from.nodeId === first.nodeId && edge.from.side === first.side && edge.to.nodeId === second.nodeId && edge.to.side === second.side) ||
      (edge.from.nodeId === second.nodeId && edge.from.side === second.side && edge.to.nodeId === first.nodeId && edge.to.side === first.side)
    );
  }

  function canConnect(first, second) {
    return !!first && !!second && first.nodeId !== second.nodeId && !(first.side === 'right' && second.side === 'right') && !alreadyConnected(first, second);
  }

  function connectPorts(first, second) {
    if (!canConnect(first, second)) return false;
    const before = captureChangeStart();
    let from = first, to = second;
    if (first.side === 'timeline' && second.side !== 'timeline') { from = first; to = second; }
    else if (second.side === 'timeline' && first.side !== 'timeline') { from = second; to = first; }
    const edge = { id: makeId(), from: { nodeId: from.nodeId, side: from.side }, to: { nodeId: to.nodeId, side: to.side } };
    state.edges.push(edge);
    selectedNodeIds.clear(); selectedMajorIds.clear(); selectedNodeId = null;
    selectedEdgeIds = new Set([edge.id]); selectedEdgeId = edge.id; selectedPort = null;
    drawMap(); recordHistory(before); saveSoon();
    return true;
  }

  function completePortConnection(first, clicked) {
    const existing = connectedByPorts(first, clicked);
    if (existing) {
      const before = captureChangeStart();
      state.edges = state.edges.filter(edge => edge.id !== existing.id);
      selectedPort = null; selectedEdgeIds.clear(); selectedEdgeId = null;
      drawMap(); recordHistory(before); saveSoon();
      return;
    }
    if (!canConnect(first, clicked)) { selectedPort = null; syncSelectionStyles(); return; }
    connectPorts(first, clicked);
  }

  function handlePortClick(port) {
    if (suppressNextPortClick) { suppressNextPortClick = false; return; }
    const clicked = { nodeId: port.dataset.nodeId, side: port.dataset.side };
    if (!pendingPort) {
      selectedNodeIds.clear(); selectedEdgeIds.clear(); selectedMajorIds.clear(); selectedNodeId = null; selectedEdgeId = null;
      selectedPort = clicked;
      syncSelectionStyles();
      pendingPort = clicked;
      port.classList.add('is-pending-port');
      return;
    }
    const first = pendingPort;
    clearPendingPort();
    completePortConnection(first, clicked);
  }

  function updateLinkPreview(event) {
    if (!linkDrag || !tempPath) return;
    const cursor = canvasPoint(event.clientX, event.clientY);
    let closest = null;
    let closestDistance = SNAP_RADIUS;
    const origin = { nodeId: linkDrag.nodeId };
    state.nodes.forEach(node => {
      if (node.id === linkDrag.nodeId || alreadyConnected(origin, { nodeId: node.id })) return;
      const sides = isMajorNode(node) ? ['left', 'right', 'timeline'] : ['left', 'right'];
      sides.forEach(side => {
        if (linkDrag.side === 'right' && side === 'right') return;
        const point = pointFor(node, side);
        const distance = Math.hypot(point.x - cursor.x, point.y - cursor.y);
        if (distance <= closestDistance) {
          closestDistance = distance;
          closest = { nodeId: node.id, side, point };
        }
      });
    });
    clearSnapVisuals();
    linkDrag.snapTarget = closest;
    if (closest) {
      if (closest.side === 'timeline') {
        [...timelineLayer.querySelectorAll('.time-dot')].find(dot => dot.dataset.majorId === closest.nodeId)?.classList.add('is-snap-target');
      } else {
        const card = elements.get(closest.nodeId);
        card?.classList.add('is-snap-target');
        card?.querySelector(`.port-${closest.side}`)?.classList.add('is-snap-port');
      }
    }
    if (Math.hypot(cursor.x - linkDrag.start.x, cursor.y - linkDrag.start.y) >= 5) linkDrag.moved = true;
    tempPath.setAttribute('d', curve(linkDrag.start, closest ? closest.point : cursor));
  }

  function finishLink(event) {
    if (!linkDrag) return;
    updateLinkPreview(event);
    const source = { nodeId: linkDrag.nodeId, side: linkDrag.side };
    const target = linkDrag.snapTarget && { nodeId: linkDrag.snapTarget.nodeId, side: linkDrag.snapTarget.side };
    const didDrag = linkDrag.moved;
    if (didDrag) {
      clearPendingPort();
      suppressNextPortClick = true;
      setTimeout(() => { suppressNextPortClick = false; }, 120);
      if (canConnect(source, target)) connectPorts(source, target);
    }
    linkDrag = null;
    tempPath?.remove(); tempPath = null;
    clearSnapVisuals();
    nodeLayer.querySelectorAll('.story-node').forEach(card => card.classList.remove('linking'));
    drawMap();
  }

  nodeLayer.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    const port = event.target.closest('.port');
    if (port) { startLink(event, port); return; }
    const card = event.target.closest('.story-node');
    if (!card || event.target.closest('.node-add, button')) return;
    if (card.classList.contains('is-editing') && event.target.closest('textarea')) return;
    const node = state.nodes.find(item => item.id === card?.dataset.nodeId);
    if (!node) return;
    const additive = event.ctrlKey || event.metaKey;
    if (additive) {
      if (selectedNodeIds.has(node.id)) {
        selectedNodeIds.delete(node.id);
        selectedNodeId = selectedNodeIds.values().next().value || null;
        syncSelectionStyles();
        suppressNextNodeClick = true;
        setTimeout(() => { suppressNextNodeClick = false; }, 180);
        return;
      }
      selectNode(node.id, true);
      suppressNextNodeClick = true;
      setTimeout(() => { suppressNextNodeClick = false; }, 180);
    } else if (!selectedNodeIds.has(node.id)) selectNode(node.id);
    const point = canvasPoint(event.clientX, event.clientY);
    const draggedNodes = selectedNodeIds.has(node.id)
      ? state.nodes.filter(item => selectedNodeIds.has(item.id))
      : [node];
    nodeDrag = {
      node, card, dx: point.x - node.x, dy: point.y - node.y, startX: point.x, startY: point.y,
      active: false, before: null,
      items: draggedNodes.map(item => ({ node: item, x: item.x, y: item.y, card: elements.get(item.id) }))
    };
    card.setPointerCapture(event.pointerId);
  });

  nodeLayer.addEventListener('pointermove', (event) => {
    if (linkDrag && tempPath) {
      updateLinkPreview(event);
      autoScrollViewport(event.clientX, event.clientY);
      return;
    }
    if (!nodeDrag) return;
    updateNodeDragAt(event.clientX, event.clientY);
    autoScrollViewport(event.clientX, event.clientY);
    if (nodeDrag?.active) event.preventDefault();
  });

  function updateNodeDragAt(clientX, clientY) {
    if (!nodeDrag) return;
    const point = canvasPoint(clientX, clientY);
    if (!nodeDrag.active && Math.hypot(point.x - nodeDrag.startX, point.y - nodeDrag.startY) < 5) return;
    if (!nodeDrag.active) {
      nodeDrag.before = captureChangeStart();
      nodeDrag.active = true;
      nodeDrag.items.forEach(item => item.card?.classList.add('is-dragging'));
    }
    const dx = point.x - nodeDrag.startX, dy = point.y - nodeDrag.startY;
    nodeDrag.items.forEach(item => {
      item.node.x = Math.max(FIRST_X, item.x + dx);
      item.node.y = Math.max(24, item.y + dy);
      item.card.style.left = `${item.node.x}px`;
      item.card.style.top = `${item.node.y}px`;
    });
    scheduleDraw();
  }

  nodeLayer.addEventListener('pointerup', (event) => {
    if (linkDrag) { stopAutoScroll(); finishLink(event); return; }
    if (!nodeDrag) return;
    stopAutoScroll();
    if (nodeDrag.active) nodeDrag.items.forEach(item => item.card?.classList.remove('is-dragging'));
    const moved = nodeDrag.active;
    const before = nodeDrag.before;
    nodeDrag = null;
    if (moved) {
      suppressNextNodeClick = true;
      setTimeout(() => { suppressNextNodeClick = false; }, 180);
      drawMap(); recordHistory(before); saveSoon();
    }
  });
  nodeLayer.addEventListener('pointercancel', (event) => {
    stopAutoScroll();
    if (linkDrag) {
      linkDrag = null; tempPath?.remove(); tempPath = null;
      clearSnapVisuals();
      clearPendingPort();
      nodeLayer.querySelectorAll('.story-node').forEach(card => card.classList.remove('linking'));
      return;
    }
    if (nodeDrag) { nodeDrag.items.forEach(item => item.card?.classList.remove('is-dragging')); nodeDrag = null; drawMap(); }
  });
  nodeLayer.addEventListener('click', (event) => {
    if (suppressNextNodeClick) { suppressNextNodeClick = false; return; }
    const port = event.target.closest('.port');
    if (port) {
      handlePortClick(port);
      return;
    }
    const card = event.target.closest('.story-node');
    if (!card) {
      return;
    }
    if (event.target.closest('.node-remove')) {
      deleteNodeCompletely(card.dataset.nodeId);
      return;
    }
    if (event.target.closest('.node-add')) {
      selectNode(card.dataset.nodeId);
      addConnectedNode(card.dataset.nodeId);
      return;
    }
    const nodeId = card.dataset.nodeId;
    if (event.target.closest('.node-body')) {
      const additive = event.ctrlKey || event.metaKey;
      if (additive) selectNode(nodeId, true, true);
      else if (!selectedNodeIds.has(nodeId)) selectNode(nodeId);
      return;
    }
    if (!event.ctrlKey && !event.metaKey && !selectedNodeIds.has(nodeId)) selectNode(nodeId);
  });

  nodeLayer.addEventListener('dblclick', (event) => {
    const card = event.target.closest('.story-node');
    if (!card || event.target.closest('button, .node-add')) return;
    const node = state.nodes.find(item => item.id === card.dataset.nodeId);
    if (!node) return;
    card.classList.add('is-editing');
    const title = card.querySelector('.node-title'), body = card.querySelector('.node-body');
    title.readOnly = false; body.readOnly = false;
    const divider = card.querySelector('.title-divider').getBoundingClientRect();
    const field = event.target.closest('.node-title, .node-body') || (event.clientY <= divider.bottom ? title : body);
    field.focus();
    if (field === title) field.select();
  });

  timelineControls.addEventListener('click', (event) => {
    const removeMajor = event.target.closest('[data-remove-major]');
    if (removeMajor) { deleteNodeCompletely(removeMajor.dataset.removeMajor); return; }
    const addAfter = event.target.closest('[data-insert-after]');
    if (addAfter) { insertTimelineNodeAfter(addAfter.dataset.insertAfter); return; }
    if (event.target.closest('[data-insert-first]')) { insertTimelineNodeAtStart(); return; }
    const editMajor = event.target.closest('[data-edit-major]');
    if (editMajor) selectMajor(editMajor.dataset.editMajor, event.ctrlKey || event.metaKey, event.ctrlKey || event.metaKey);
  });
  timelineControls.addEventListener('dblclick', (event) => {
    const editMajor = event.target.closest('[data-edit-major]');
    if (editMajor) openMajorTitleDialog(editMajor.dataset.editMajor);
  });
  document.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('.timeline-add, .timeline-remove')) return;
    const target = event.target.closest('.major-name-button, [data-major-id]');
    if (!target) return;
    const nodeId = target.dataset.editMajor || target.dataset.majorId;
    const node = state.nodes.find(item => item.id === nodeId && isMajorNode(item));
    if (!node) return;
    if (!selectedMajorIds.has(nodeId)) selectMajor(nodeId);
    const point = canvasPoint(event.clientX, event.clientY);
    const followers = majorBranchNodes(node).map(follower => ({ node: follower, originalY: follower.y }));
    timelineDrag = { node, followers, startY: point.y, originalY: node.y, startPoint: point, before: null, active: false };
    try { target.setPointerCapture(event.pointerId); } catch (error) { /* Some SVG targets do not support pointer capture. */ }
  });
  document.addEventListener('pointermove', (event) => {
    if (!timelineDrag) return;
    updateTimelineDragAt(event.clientX, event.clientY);
    autoScrollViewport(event.clientX, event.clientY);
    if (timelineDrag?.active) event.preventDefault();
  });

  function updateTimelineDragAt(clientX, clientY) {
    if (!timelineDrag) return;
    const point = canvasPoint(clientX, clientY);
    if (!timelineDrag.active && Math.hypot(point.x - timelineDrag.startPoint.x, point.y - timelineDrag.startPoint.y) < 5) return;
    if (!timelineDrag.active) {
      timelineDrag.before = captureChangeStart();
      timelineDrag.active = true;
    }
    const requestedDelta = point.y - timelineDrag.startY;
    const branchPositions = [timelineDrag.originalY, ...timelineDrag.followers.map(item => item.originalY)];
    const minDelta = Math.max(...branchPositions.map(y => 24 - y));
    const delta = Math.max(requestedDelta, minDelta);
    timelineDrag.node.y = timelineDrag.originalY + delta;
    timelineDrag.followers.forEach(item => { item.node.y = item.originalY + delta; });
    scheduleDraw();
  }
  document.addEventListener('pointerup', () => {
    if (!timelineDrag) return;
    stopAutoScroll();
    const moved = timelineDrag.active;
    const before = timelineDrag.before;
    timelineDrag = null;
    if (!moved) return;
    suppressNextCanvasClick = true;
    setTimeout(() => { suppressNextCanvasClick = false; }, 220);
    drawMap(); recordHistory(before); saveSoon();
  });
  document.addEventListener('pointercancel', () => {
    if (!timelineDrag) return;
    stopAutoScroll();
    const { active, before } = timelineDrag;
    timelineDrag = null;
    if (active) { drawMap(); recordHistory(before); saveSoon(); }
  });
  timelineLayer.addEventListener('click', (event) => {
    const dot = event.target.closest('[data-major-id]');
    if (dot) {
      event.stopPropagation();
      if (pendingPort) {
        const first = pendingPort;
        clearPendingPort();
        completePortConnection(first, { nodeId: dot.dataset.majorId, side: 'timeline' });
        return;
      }
      selectMajor(dot.dataset.majorId, event.ctrlKey || event.metaKey, event.ctrlKey || event.metaKey);
    }
  });
  timelineLayer.addEventListener('dblclick', (event) => {
    const dot = event.target.closest('[data-major-id]');
    if (dot) { event.stopPropagation(); focusMajor(dot.dataset.majorId); }
  });

  edgeLayer.addEventListener('click', (event) => {
    const timelineHit = event.target.closest('.timeline-link-hit');
    if (timelineHit) {
      event.stopPropagation();
      clearPendingPort();
      selectMajor(timelineHit.dataset.majorLink);
      return;
    }
    const hit = event.target.closest('.map-link-hit');
    if (!hit) return;
    event.stopPropagation();
    clearPendingPort();
    selectEdge(hit.dataset.edgeId, event.ctrlKey || event.metaKey, event.ctrlKey || event.metaKey);
  });

  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('.story-node, .timeline-controls, [data-major-id], .map-link-hit, .empty-state')) return;
    const point = canvasPoint(event.clientX, event.clientY);
    if (!(event.ctrlKey || event.metaKey)) {
      canvasPan = { clientX: event.clientX, clientY: event.clientY, scrollLeft: viewport.scrollLeft, scrollTop: viewport.scrollTop, dragged: false };
      canvas.setPointerCapture(event.pointerId);
      return;
    }
    marquee = {
      start: point, current: point, additive: event.ctrlKey || event.metaKey,
      initialNodes: new Set(selectedNodeIds), initialMajorIds: new Set(selectedMajorIds), dragged: false, element: null
    };
    canvas.classList.add('is-marquee-selecting');
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (canvasPan) {
      const dx = event.clientX - canvasPan.clientX, dy = event.clientY - canvasPan.clientY;
      if (Math.hypot(dx, dy) > 3) canvasPan.dragged = true;
      if (canvasPan.dragged) {
        viewport.scrollLeft = canvasPan.scrollLeft - dx;
        viewport.scrollTop = canvasPan.scrollTop - dy;
        event.preventDefault();
      }
      return;
    }
    if (!marquee) return;
    const point = canvasPoint(event.clientX, event.clientY);
    marquee.current = point;
    if (!marquee.dragged && Math.hypot(point.x - marquee.start.x, point.y - marquee.start.y) < 4) return;
    marquee.dragged = true;
    if (!marquee.element) {
      marquee.element = document.createElement('div');
      marquee.element.className = 'selection-marquee';
      canvas.append(marquee.element);
    }
    const left = Math.min(point.x, marquee.start.x), top = Math.min(point.y, marquee.start.y);
    const width = Math.abs(point.x - marquee.start.x), height = Math.abs(point.y - marquee.start.y);
    Object.assign(marquee.element.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
    const bounds = { left, top, right: left + width, bottom: top + height };
    const hitIds = state.nodes.filter(node => {
      const rect = positions.get(node.id);
      return rect && rect.x < bounds.right && rect.x + rect.width > bounds.left && rect.y < bounds.bottom && rect.y + rect.height > bounds.top;
    }).map(node => node.id);
    const hitMajorIds = state.nodes.filter(isMajorNode).filter(node => {
      const cy = node.y + (positions.get(node.id)?.height || 126) / 2;
      return bounds.left < TIMELINE_X + 10 && bounds.right > 31 && bounds.top < cy + 12 && bounds.bottom > cy - 12;
    }).map(node => node.id);
    selectedNodeIds = new Set(marquee.additive ? [...marquee.initialNodes, ...hitIds] : hitIds);
    selectedMajorIds = new Set(marquee.additive ? [...marquee.initialMajorIds, ...hitMajorIds] : hitMajorIds);
    selectedEdgeIds.clear(); selectedPort = null;
    selectedNodeId = selectedNodeIds.values().next().value || null; selectedEdgeId = null;
    syncSelectionStyles();
    event.preventDefault();
  });
  canvas.addEventListener('pointerup', () => {
    if (canvasPan) {
      if (canvasPan.dragged) {
        suppressNextCanvasClick = true;
        setTimeout(() => { suppressNextCanvasClick = false; }, 180);
      }
      canvasPan = null;
      return;
    }
    if (!marquee) return;
    const didDrag = marquee.dragged;
    marquee.element?.remove();
    canvas.classList.remove('is-marquee-selecting');
    if (!didDrag && !marquee.additive) clearSelection();
    if (didDrag) {
      suppressNextCanvasClick = true;
      setTimeout(() => { suppressNextCanvasClick = false; }, 180);
    }
    marquee = null;
  });
  canvas.addEventListener('pointercancel', () => {
    if (canvasPan) { canvasPan = null; return; }
    if (!marquee) return;
    marquee.element?.remove();
    marquee = null;
    canvas.classList.remove('is-marquee-selecting');
    drawMap();
  });

  canvas.addEventListener('click', (event) => {
    if (suppressNextCanvasClick) { suppressNextCanvasClick = false; return; }
    if (event.target.closest('.story-node, .timeline-controls, [data-major-id], .map-link-hit, .empty-state')) return;
    clearPendingPort();
    if (event.ctrlKey || event.metaKey) return;
    clearSelection();
  });

  nodeLayer.addEventListener('input', (event) => {
    const card = event.target.closest('.story-node');
    const node = state.nodes.find(item => item.id === card?.dataset.nodeId);
    if (!node) return;
    if (event.target.classList.contains('node-title')) {
      node.title = event.target.value;
      autosizeTitle(event.target);
      scheduleDraw();
    }
    if (event.target.classList.contains('node-body')) {
      node.body = event.target.value;
      autosizeBody(event.target);
      scheduleDraw();
    }
    saveSoon();
    noteTextEdit();
    if (searchInput.value.trim()) applySearch(searchInput.value);
  });

  function excerpt(text, query) {
    const clean = text.replace(/\s+/g, ' ').trim();
    if (!clean) return '空白节点';
    const at = clean.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
    if (at < 0) return clean.slice(0, 68);
    const start = Math.max(0, at - 22), end = Math.min(clean.length, at + query.length + 44);
    return `${start ? '…' : ''}${clean.slice(start, end)}${end < clean.length ? '…' : ''}`;
  }

  function applySearch(rawQuery, updateMap = true) {
    const query = rawQuery.trim();
    const normalized = query.toLocaleLowerCase();
    if (!normalized) {
      elements.forEach(card => card.classList.remove('is-match', 'is-unmatched'));
      if (updateMap) drawMap();
      searchPopover.hidden = true;
      return;
    }
    const matches = state.nodes.filter(node => `${node.title} ${node.body} ${node.majorTitle || ''}`.toLocaleLowerCase().includes(normalized));
    elements.forEach((card, id) => {
      const node = state.nodes.find(item => item.id === id);
      const match = node && `${node.title} ${node.body}`.toLocaleLowerCase().includes(normalized);
      card.classList.toggle('is-match', !!match);
      card.classList.toggle('is-unmatched', !match);
    });
    searchCount.textContent = `${matches.length} 个匹配`;
    searchList.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement('div'); empty.className = 'no-results'; empty.textContent = '没有找到匹配的节点'; searchList.append(empty);
    } else {
      matches.forEach(node => {
        const result = document.createElement('button'); result.type = 'button'; result.className = 'search-result'; result.dataset.resultId = node.id;
        const title = document.createElement('span'); title.className = 'result-title'; title.textContent = node.title.trim() || node.majorTitle?.trim() || '未命名节点';
        const preview = document.createElement('span'); preview.className = 'result-preview'; preview.textContent = excerpt(`${node.title} ${node.body} ${node.majorTitle || ''}`, query);
        result.append(title, preview); searchList.append(result);
      });
    }
    searchPopover.hidden = false;
    if (updateMap) drawMap();
  }

  function locateNode(id) {
    const node = state.nodes.find(item => item.id === id);
    const label = [...timelineControls.querySelectorAll('.major-name-button')].find(item => item.dataset.editMajor === id);
    const majorNameMatch = node && isMajorNode(node) && searchInput.value.trim() && node.majorTitle.toLocaleLowerCase().includes(searchInput.value.trim().toLocaleLowerCase());
    const target = majorNameMatch ? label : elements.get(id) || label;
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    target.classList.remove('is-focused');
    requestAnimationFrame(() => target.classList.add('is-focused'));
    setTimeout(() => target.classList.remove('is-focused'), 950);
  }

  function organizeSelected() {
    const selected = state.nodes.filter(node => selectedNodeIds.has(node.id));
    if (selected.length < 2) return;
    const selectedIds = new Set(selected.map(node => node.id));
    const nodeById = new Map(state.nodes.map(node => [node.id, node]));
    const adjacent = new Map(state.nodes.map(node => [node.id, []]));
    const timelineSeeds = new Set();
    state.edges.forEach(edge => {
      const fromId = edge.from?.nodeId, toId = edge.to?.nodeId;
      if (!adjacent.has(fromId) || !adjacent.has(toId) || fromId === toId) return;
      const fromTimeline = edge.from?.side === 'timeline' && isMajorNode(nodeById.get(fromId));
      const toTimeline = edge.to?.side === 'timeline' && isMajorNode(nodeById.get(toId));
      if (fromTimeline || toTimeline) {
        if (fromTimeline && !toTimeline && !isMajorNode(nodeById.get(toId))) timelineSeeds.add(toId);
        if (toTimeline && !fromTimeline && !isMajorNode(nodeById.get(fromId))) timelineSeeds.add(fromId);
        return;
      }
      adjacent.get(fromId).push(toId);
      adjacent.get(toId).push(fromId);
    });

    const allRegularNodes = state.nodes.filter(node => !isMajorNode(node));
    const regularNodes = selected.filter(node => !isMajorNode(node));
    const majorNodes = state.nodes.filter(isMajorNode);
    const cardHeight = node => positions.get(node.id)?.height || 126;
    const centerOf = node => node.y + cardHeight(node) / 2;
    const GRID_X_GAP = 56;
    const GRID_Y_GAP = 22;
    const before = captureChangeStart();

    // Keep timeline order and separate any major cards that currently overlap.
    let timelineBottom = 24;
    [...majorNodes].sort((a, b) => a.y - b.y).forEach(node => {
      const y = Math.max(24, node.y, timelineBottom + 36);
      node.x = FIRST_X;
      node.y = y;
      timelineBottom = y + cardHeight(node);
    });

    const firstLayerX = majorNodes.length
      ? FIRST_X
      : allRegularNodes.length ? Math.max(FIRST_X, Math.min(...allRegularNodes.map(node => node.x))) : FIRST_X;
    const depth = new Map();
    const queue = [];
    majorNodes.forEach(node => { depth.set(node.id, 1); queue.push(node.id); });
    timelineSeeds.forEach(id => { depth.set(id, 1); queue.push(id); });
    // Timeline-point links and card-port links belong to different layers.
    for (let index = 0; index < queue.length; index++) {
      const id = queue[index];
      adjacent.get(id).forEach(nextId => {
        if (!nodeById.has(nextId)) return;
        const nextDepth = depth.get(id) + 1;
        if (depth.has(nextId) && depth.get(nextId) <= nextDepth) return;
        depth.set(nextId, nextDepth);
        queue.push(nextId);
      });
    }

    // Unanchored boxes keep a layer inferred from their current horizontal position.
    allRegularNodes.forEach(node => {
      if (depth.has(node.id)) return;
      depth.set(node.id, Math.max(1, Math.round((node.x - firstLayerX) / COLUMN_STEP) + 1));
    });

    const layoutNodes = [...majorNodes, ...allRegularNodes];
    const maxDepth = Math.max(1, ...layoutNodes.map(node => depth.get(node.id) || 1));
    const layerWidths = new Map();
    layoutNodes.forEach(node => {
      const level = depth.get(node.id) || 1;
      layerWidths.set(level, Math.max(layerWidths.get(level) || CARD_WIDTH, nodeWidth(node)));
    });
    const layerX = new Map();
    let nextColumnX = firstLayerX;
    for (let level = 1; level <= maxDepth; level++) {
      layerX.set(level, nextColumnX);
      nextColumnX += (layerWidths.get(level) || CARD_WIDTH) + GRID_X_GAP;
    }

    const selectedByLayer = new Map();
    regularNodes.forEach(node => {
      const level = depth.get(node.id) || 1;
      if (!selectedByLayer.has(level)) selectedByLayer.set(level, []);
      selectedByLayer.get(level).push(node);
    });
    selectedByLayer.forEach(nodes => nodes.sort((a, b) => centerOf(a) - centerOf(b)));
    const centers = new Map(state.nodes.map(node => [node.id, centerOf(node)]));
    const selectedRegularIds = new Set(regularNodes.map(node => node.id));
    const centerFor = id => centers.get(id) ?? (nodeById.has(id) ? centerOf(nodeById.get(id)) : NaN);
    const neighboringIds = (node, level, direction) => adjacent.get(node.id).filter(id => {
      const neighborDepth = depth.get(id);
      return Number.isFinite(neighborDepth) && (direction === 'parents' ? neighborDepth < level : neighborDepth > level);
    });

    const reorderLayer = (level, direction) => {
      const nodes = selectedByLayer.get(level);
      if (!nodes || nodes.length < 2) return;
      const oldCenters = new Map(nodes.map(node => [node.id, centers.get(node.id)]));
      const slots = [...oldCenters.values()].sort((a, b) => a - b);
      const scores = new Map(nodes.map(node => {
        const values = neighboringIds(node, level, direction).map(centerFor).filter(Number.isFinite);
        return [node.id, values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : oldCenters.get(node.id)];
      }));
      nodes.sort((a, b) => scores.get(a.id) - scores.get(b.id) || oldCenters.get(a.id) - oldCenters.get(b.id));
      nodes.forEach((node, index) => centers.set(node.id, slots[index]));
    };

    const fitLayer = (level, direction) => {
      const nodes = selectedByLayer.get(level);
      if (!nodes?.length) return;
      const heights = nodes.map(cardHeight);
      const desired = nodes.map(node => {
        const values = neighboringIds(node, level, direction).map(centerFor).filter(Number.isFinite);
        return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : centerFor(node.id);
      });
      const prefix = [];
      let distance = 0;
      nodes.forEach((node, index) => {
        prefix[index] = distance;
        if (index < nodes.length - 1) distance += heights[index] / 2 + GRID_Y_GAP + heights[index + 1] / 2;
      });

      // Isotonic fitting keeps the layer ordered, avoids overlap, and shares
      // the displacement evenly when sibling nodes need more vertical room.
      const blocks = [];
      nodes.forEach((node, index) => {
        blocks.push({ start: index, end: index, sum: desired[index] - prefix[index], count: 1 });
        while (blocks.length > 1) {
          const last = blocks[blocks.length - 1];
          const previous = blocks[blocks.length - 2];
          if (previous.sum / previous.count <= last.sum / last.count) break;
          blocks.splice(blocks.length - 2, 2, {
            start: previous.start,
            end: last.end,
            sum: previous.sum + last.sum,
            count: previous.count + last.count
          });
        }
      });
      const fitted = new Array(nodes.length);
      blocks.forEach(block => {
        const base = block.sum / block.count;
        for (let index = block.start; index <= block.end; index++) fitted[index] = base + prefix[index];
      });
      const minShift = Math.max(...fitted.map((center, index) => 24 - (center - heights[index] / 2)));
      const columnX = layerX.get(level) || firstLayerX;
      const obstacles = state.nodes.filter(node => (isMajorNode(node) || !selectedIds.has(node.id)) && node.hasCard !== false);
      const forbidden = [];
      nodes.forEach((node, index) => {
        const width = nodeWidth(node);
        obstacles.forEach(obstacle => {
          const overlapsX = columnX < obstacle.x + nodeWidth(obstacle) && columnX + width > obstacle.x;
          if (!overlapsX) return;
          const obstacleTop = obstacle.y;
          const obstacleBottom = obstacle.y + cardHeight(obstacle);
          const nodeTop = fitted[index] - heights[index] / 2;
          const nodeBottom = fitted[index] + heights[index] / 2;
          const low = obstacleTop - GRID_Y_GAP - nodeBottom;
          const high = obstacleBottom + GRID_Y_GAP - nodeTop;
          if (low <= high) forbidden.push([low, high]);
        });
      });
      const candidates = [Math.max(0, minShift), minShift];
      forbidden.forEach(([low, high]) => {
        if (low - 1 >= minShift) candidates.push(low - 1);
        if (high + 1 >= minShift) candidates.push(high + 1);
      });
      const isClear = shift => shift >= minShift && !forbidden.some(([low, high]) => shift >= low && shift <= high);
      const clearCandidates = [...new Set(candidates)].filter(isClear);
      const shift = clearCandidates.length
        ? clearCandidates.sort((a, b) => Math.abs(a) - Math.abs(b))[0]
        : Math.max(minShift, ...forbidden.map(([, high]) => high + 1));
      nodes.forEach((node, index) => centers.set(node.id, fitted[index] + shift));
    };

    for (let sweep = 0; sweep < 4; sweep++) {
      for (let level = 1; level <= maxDepth; level++) {
        reorderLayer(level, 'parents');
        fitLayer(level, 'parents');
      }
      for (let level = maxDepth; level >= 1; level--) {
        reorderLayer(level, 'children');
        fitLayer(level, 'children');
      }
    }

    regularNodes.forEach(node => {
      const level = depth.get(node.id) || 1;
      node.x = layerX.get(level) || firstLayerX;
      node.y = centers.get(node.id) - cardHeight(node) / 2;
    });
    drawMap(); recordHistory(before); saveSoon();
  }
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = filename;
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function safeFilename(extension) {
    const base = (storyName.value.trim() || '写作地图').replace(/[\\/:*?"<>|]/g, '_').slice(0, 80);
    return `${base}.${extension}`;
  }

  function exportJson() {
    const payload = { version: 4, timelineLayoutVersion: TIMELINE_LAYOUT_VERSION, title: storyName.value.trim() || '未命名故事', nodes: state.nodes, edges: state.edges };
    downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' }), safeFilename('json'));
  }

  function importJsonFile(file) {
    if (!file) return;
    file.text().then(text => {
      const data = JSON.parse(text);
      if (!data || !Array.isArray(data.nodes) || !Array.isArray(data.edges)) throw new Error('JSON 需要包含 nodes 与 edges 数组。');
      const shiftX = data.timelineLayoutVersion === TIMELINE_LAYOUT_VERSION ? 0 : TIMELINE_LAYOUT_SHIFT;
      const previousFirstX = shiftX ? PREVIOUS_FIRST_X : FIRST_X;
      const normalizedNodes = data.nodes.map((node, index) => {
        if (!node || typeof node !== 'object') throw new Error('节点资料格式不正确。');
        const x = Number.isFinite(Number(node.x)) ? Number(node.x) : previousFirstX;
        const major = typeof node.major === 'boolean' ? node.major : x <= previousFirstX + 35;
        const hasSeparateMajorTitle = typeof node.majorTitle === 'string';
        return {
          id: String(node.id || makeId()),
          title: String(node.cardTitle ?? (major && !hasSeparateMajorTitle ? '' : node.title || '')),
          majorTitle: String(node.majorTitle ?? (major ? node.title || '' : '')),
          major, hasCard: node.hasCard !== false, body: String(node.body || ''), x: x + shiftX,
          y: Number.isFinite(Number(node.y)) ? Math.max(24, Number(node.y)) : FIRST_Y + index * 180,
          width: Number.isFinite(Number(node.width)) ? Math.max(CARD_WIDTH, Number(node.width)) : CARD_WIDTH,
          fillColor: validColor(node.fillColor) ? node.fillColor : ''
        };
      });
      normalizedNodes.forEach((node, index) => {
        const source = data.nodes[index] || {};
        node.hasResult = source.hasResult === true;
        node.result = String(source.result || '');
      });
      const validIds = new Set(normalizedNodes.map(node => node.id));
      const normalizedNodeById = new Map(normalizedNodes.map(node => [node.id, node]));
      const normalizeSide = (side, nodeId) => {
        if (side === 'right') return 'right';
        if (side === 'timeline' && isMajorNode(normalizedNodeById.get(nodeId))) return 'timeline';
        return 'left';
      };
      const normalizedEdges = migrateLegacyEdgeColors(data.edges.filter(edge => edge && edge.from && edge.to && !(edge.from.side === 'right' && edge.to.side === 'right') && validIds.has(String(edge.from.nodeId)) && validIds.has(String(edge.to.nodeId)))
        .map(edge => ({
          id: String(edge.id || makeId()),
          from: { nodeId: String(edge.from.nodeId), side: normalizeSide(edge.from.side, String(edge.from.nodeId)) },
          to: { nodeId: String(edge.to.nodeId), side: normalizeSide(edge.to.side, String(edge.to.nodeId)) },
          ...(validColor(edge.color) ? { color: edge.color } : {})
        })), data.nodes);
      const before = captureChangeStart();
      state.title = String(data.title || '未命名故事');
      state.nodes = normalizedNodes;
      state.edges = normalizedEdges;
      state.timelineLayoutVersion = TIMELINE_LAYOUT_VERSION;
      storyName.value = state.title;
      const active = maps.find(map => map.id === activeMapId);
      if (active) active.title = state.title;
      renderMapList();
      clearSelection();
      drawMap(); recordHistory(before); saveSoon();
      saveText.textContent = `已导入 ${normalizedNodes.length} 个节点`;
    }).catch(error => {
      saveIndicator.classList.remove('saving');
      saveText.textContent = error instanceof SyntaxError ? 'JSON 格式无法读取' : (error.message || '导入失败');
    }).finally(() => { jsonFileInput.value = ''; });
  }

  function exportPng() {
    const dark = document.documentElement.dataset.theme === 'dark';
    nodeColorCache = new Map();
    const margin = 36;
    const maxRight = Math.max(FIRST_X + CARD_WIDTH, ...state.nodes.filter(node => node.hasCard !== false).map(node => node.x + nodeWidth(node)));
    const maxBottom = Math.max(FIRST_Y + 100, ...state.nodes.map(node => node.y + (positions.get(node.id)?.height || 126)));
    const width = maxRight + margin, height = maxBottom + margin;
    const scale = Math.min(2, 12000 / width, 12000 / height, Math.sqrt(40000000 / (width * height)));
    const imageCanvas = document.createElement('canvas');
    imageCanvas.width = Math.ceil(width * scale); imageCanvas.height = Math.ceil(height * scale);
    const ctx = imageCanvas.getContext('2d');
    ctx.scale(scale, scale);
    const backgroundColor = cssColor('--paper', dark ? '#171c19' : '#f6f5f1');
    const dotColor = cssColor('--dot-color', dark ? '#39433b' : '#d7dbd2');
    ctx.fillStyle = backgroundColor; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = dotColor;
    for (let x = 11; x < width; x += 22) for (let y = 11; y < height; y += 22) {
      ctx.beginPath(); ctx.arc(x, y, .85, 0, Math.PI * 2); ctx.fill();
    }
    const rootNodes = state.nodes.filter(isMajorNode).sort((a, b) => a.y - b.y);
    const axisX = TIMELINE_X;
    ctx.strokeStyle = cssColor('--link-color', dark ? '#778b79' : '#acbba7'); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(axisX, 0); ctx.lineTo(axisX, height); ctx.stroke();
    rootNodes.forEach((node, index) => {
      const y = node.y + (positions.get(node.id)?.height || 126) / 2;
      const colors = nodeColors(node);
      ctx.strokeStyle = cssColor('--link-color', dark ? '#778b79' : '#acbba7'); ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(axisX + 4, y); ctx.lineTo(node.x, y); ctx.stroke();
      ctx.beginPath(); ctx.arc(axisX, y, preferences.autoNumber ? 10 : 4, 0, Math.PI * 2); ctx.fillStyle = colors.fill; ctx.fill(); ctx.strokeStyle = cssColor('--link-color', dark ? '#778b79' : '#acbba7'); ctx.stroke();
      if (preferences.autoNumber) { ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = contrastText(colors.fill); ctx.font = 'bold 9px "Segoe UI", sans-serif'; ctx.fillText(String(index + 1), axisX, y); }
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = dark ? '#aab6aa' : '#758071'; ctx.font = '10px "Segoe UI", sans-serif';
      ctx.fillText(node.majorTitle || '', 250, y, 226);
    });
    const nodeById = new Map(state.nodes.map(node => [node.id, node]));
    ctx.lineWidth = 1.7;
    state.edges.forEach(edge => {
      const from = nodeById.get(edge.from.nodeId), to = nodeById.get(edge.to.nodeId);
      if (!from || !to) return;
      ctx.strokeStyle = validColor(edge.color) ? edge.color : cssColor('--link-color', dark ? '#778b79' : '#acbba7');
      const a = pointFor(from, edge.from.side);
      const b = pointFor(to, edge.to.side);
      const bend = Math.max(44, Math.min(150, Math.abs(b.x - a.x) * .45));
      const dir = b.x < a.x ? -1 : 1;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.bezierCurveTo(a.x + bend * dir, a.y, b.x - bend * dir, b.y, b.x, b.y); ctx.stroke();
    });
    function drawWrapped(text, x, y, maxWidth, lineHeight) {
      let currentY = y;
      String(text || '').split('\n').forEach(paragraph => {
        if (!paragraph) { currentY += lineHeight; return; }
        let line = '';
        for (const char of paragraph) {
          const candidate = line + char;
          if (line && ctx.measureText(candidate).width > maxWidth) { ctx.fillText(line, x, currentY); currentY += lineHeight; line = char; }
          else line = candidate;
        }
        if (line) { ctx.fillText(line, x, currentY); currentY += lineHeight; }
      });
      return currentY;
    }
    state.nodes.forEach(node => {
      if (node.hasCard === false) return;
      const rect = positions.get(node.id), nodeHeight = rect?.height || 126, nodeW = nodeWidth(node);
      const colors = nodeColors(node);
      ctx.fillStyle = colors.fill; ctx.strokeStyle = cssColor('--line', dark ? '#39443b' : '#e4e7df'); ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(node.x, node.y, nodeW, nodeHeight, 14);
      else ctx.rect(node.x, node.y, nodeW, nodeHeight);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = colors.ink; ctx.font = '650 15px "Segoe UI", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      const titleLines = String(node.title || '').split('\n');
      let titleY = node.y + 18;
      titleLines.forEach(line => { ctx.fillText(line, node.x + 18, titleY); titleY += 21; });
      const dividerY = titleY + 2;
      ctx.strokeStyle = colors.divider; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(node.x + 18, dividerY); ctx.lineTo(node.x + nodeW - 18, dividerY); ctx.stroke();
      ctx.fillStyle = colors.muted; ctx.font = '12px "Segoe UI", sans-serif';
      const bodyBottom = drawWrapped(node.body, node.x + 18, dividerY + 9, nodeW - 36, 19);
      if (node.hasResult === true) {
        const resultY = bodyBottom + 18;
        ctx.strokeStyle = colors.divider; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(node.x + 18, resultY - 8); ctx.lineTo(node.x + nodeW - 18, resultY - 8); ctx.stroke();
        ctx.fillStyle = colors.ink; ctx.font = '700 11px "Segoe UI", sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('结果', node.x + 18, resultY);
        ctx.fillStyle = colors.muted; ctx.font = '12px "Segoe UI", sans-serif';
        drawWrapped(node.result || '', node.x + 58, resultY, nodeW - 76, 19);
      }
      ['left', 'right'].forEach(side => {
        const portX = node.x + (side === 'right' ? nodeW : 0), portY = node.y + nodeHeight / 2;
        ctx.beginPath(); ctx.arc(portX, portY, 4.5, 0, Math.PI * 2); ctx.fillStyle = colors.fill; ctx.fill(); ctx.strokeStyle = cssColor('--link-color', dark ? '#778b79' : '#acbba7'); ctx.lineWidth = 2; ctx.stroke();
      });
    });
    imageCanvas.toBlob(blob => { if (blob) downloadBlob(blob, safeFilename('png')); }, 'image/png');
  }

  function setTheme(theme, persist = true) {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    applyPreferences();
    darkModeToggle.checked = dark;
    if (!persist) return;
    try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (error) { /* The visual preference still applies for this session. */ }
  }

  addRootButton.addEventListener('click', () => {
    if (placementMode) cancelCardPlacement();
    const shouldOpen = addNodeMenu.hidden;
    addNodeMenu.hidden = !shouldOpen;
    addRootButton.setAttribute('aria-expanded', String(shouldOpen));
  });
  addTimelineNodeOption.addEventListener('click', () => { cancelCardPlacement(); closeAddNodeMenu(); createTimelineNode(); });
  addCardNodeOption.addEventListener('click', () => openNodePresetPicker('node'));
  addResultNodeOption.addEventListener('click', () => openNodePresetPicker('result'));
  document.getElementById('cancelNodePreset').addEventListener('click', () => nodePresetDialog.close());
  document.addEventListener('click', event => {
    if (!event.target.closest('.add-node-wrap')) closeAddNodeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    closeAddNodeMenu();
    if (placementMode) cancelCardPlacement();
  });
  viewport.addEventListener('pointermove', event => {
    if (placementMode) updatePlacementGhost(event.clientX, event.clientY);
  });
  viewport.addEventListener('pointerdown', event => {
    if (placementMode && event.button === 0) event.stopImmediatePropagation();
  }, true);
  viewport.addEventListener('click', event => {
    if (!placementMode) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    placeCardAt(event.clientX, event.clientY);
  }, true);
  document.getElementById('emptyAdd').addEventListener('click', createTimelineNode);
  toggleSidebarButton.addEventListener('click', () => {
    const open = workspace.classList.toggle('is-sidebar-open');
    mapSidebar.setAttribute('aria-hidden', String(!open));
    toggleSidebarButton.setAttribute('aria-expanded', String(open));
    toggleSidebarButton.title = open ? '收起地图与文件栏' : '展开地图与文件栏';
    toggleSidebarButton.setAttribute('aria-label', toggleSidebarButton.title);
  });
  workspace.addEventListener('pointerdown', event => {
    if (!workspace.classList.contains('is-node-tools-open')) return;
    if (event.target.closest('#nodeToolsSidebar, .node-settings')) return;
    closeRightNodeSettings();
  }, true);
  createMapButton.addEventListener('click', createMap);
  mapList.addEventListener('click', (event) => {
    const remove = event.target.closest('[data-delete-map-id]');
    if (remove) { deleteMap(remove.dataset.deleteMapId); return; }
    const item = event.target.closest('[data-map-id]');
    if (item) switchMap(item.dataset.mapId);
  });
  selectedNodeType.addEventListener('change', () => {
    const node = selectedCardNode();
    if (!node) return;
    if (!pendingNodeEdit || pendingNodeEdit.nodeId !== node.id) beginPendingNodeEdit(node);
    pendingNodeEdit.hasResult = selectedNodeType.value === 'result';
    updateSelectedNodePreview();
  });
  document.addEventListener('input', event => {
    if (event.target !== selectedNodeColor) return;
    event.stopImmediatePropagation();
    const node = selectedCardNode();
    if (!node) return;
    if (!pendingNodeEdit || pendingNodeEdit.nodeId !== node.id) beginPendingNodeEdit(node);
    pendingNodeEdit.fillColor = selectedNodeColor.value;
    updateSelectedNodePreview();
  }, true);
  document.addEventListener('click', event => {
    if (!event.target.closest('#resetNodeColor')) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const node = selectedCardNode();
    if (!node) return;
    if (!pendingNodeEdit || pendingNodeEdit.nodeId !== node.id) beginPendingNodeEdit(node);
    pendingNodeEdit.fillColor = '';
    updateSelectedNodePreview();
  }, true);
  function applyPendingNodeSettings() {
    let node = state.nodes.find(item => item.id === pendingNodeEdit?.nodeId && item.hasCard !== false);
    if (!node) node = selectedCardNode();
    if (!node) return;
    if (!pendingNodeEdit || pendingNodeEdit.nodeId !== node.id) beginPendingNodeEdit(node);
    const before = captureChangeStart();
    node.fillColor = pendingNodeEdit.fillColor;
    node.hasResult = pendingNodeEdit.hasResult;
    pendingNodeEdit = null;
    drawMap(); recordHistory(before); saveSoon();
    closeRightNodeSettings();
  }
  function discardPendingNodeSettings() {
    pendingNodeEdit = null;
    drawMap();
    closeRightNodeSettings();
  }
  document.addEventListener('click', event => {
    if (event.target.closest('#applyNodeSettings')) {
      event.preventDefault(); event.stopImmediatePropagation();
      applyPendingNodeSettings();
    } else if (event.target.closest('#cancelNodeSettings')) {
      event.preventDefault(); event.stopImmediatePropagation();
      discardPendingNodeSettings();
    }
  }, true);
  toggleAddNodePanel.addEventListener('click', () => {
    addNodePanelOpen = !addNodePanelOpen;
    nodeToolPanel.hidden = !addNodePanelOpen;
    toggleAddNodePanel.textContent = addNodePanelOpen ? '收起新增节点' : '新增节点';
    toggleAddNodePanel.setAttribute('aria-expanded', String(addNodePanelOpen));
    if (addNodePanelOpen) {
      pendingNodeEdit = null;
      selectionProperties.hidden = true;
    } else {
      renderSelectionProperties();
      syncSelectedNodeType();
    }
  });
  templateNodeType.addEventListener('change', () => {
    templateResultRow.hidden = templateNodeType.value !== 'result';
    saveTemplatePresetButton.disabled = templateNodeType.value === 'major';
    if (templateNodeType.value === 'major') templatePresetStatus.textContent = '时间轴大节点不需要放置方案';
    else if (templatePresetStatus.textContent === '时间轴大节点不需要放置方案') templatePresetStatus.textContent = '';
  });
  saveTemplatePresetButton.addEventListener('click', saveCurrentNodePreset);
  templatePresetName.addEventListener('input', () => { if (templatePresetName.value.trim()) templatePresetStatus.textContent = ''; });
  arrangeButton.addEventListener('click', organizeSelected);
  document.getElementById('exportJson').addEventListener('click', exportJson);
  document.getElementById('exportPng').addEventListener('click', exportPng);
  document.getElementById('importJson').addEventListener('click', () => jsonFileInput.click());
  jsonFileInput.addEventListener('change', () => importJsonFile(jsonFileInput.files?.[0]));
  undoButton.addEventListener('click', undo);
  redoButton.addEventListener('click', redo);
  selectAllButton.addEventListener('click', selectAllItems);
  deleteButton.addEventListener('click', deleteSelection);
  copyButton.addEventListener('click', copySelectedNodes);
  pasteButton.addEventListener('click', pasteCopiedNodes);
  majorTitleForm.addEventListener('submit', saveMajorTitle);
  settingsButton.addEventListener('click', openSettings);
  settingsForm.addEventListener('submit', saveSettings);
  document.getElementById('cancelSettings').addEventListener('click', () => settingsDialog.close());
  document.getElementById('palettePreset').addEventListener('change', event => {
    const palette = event.target.value
      ? [...BUILTIN_PALETTES, ...preferences.customPalettes].find(item => item.id === event.target.value)
      : settingsPaletteAtOpen;
    applyPaletteToSettings(palette);
  });
  document.getElementById('savePalettePreset').addEventListener('click', addCurrentPalette);
  document.getElementById('deletePropertySelection').addEventListener('click', deleteSelection);
  selectedEdgeColor.addEventListener('change', () => applySelectedEdgeColor(selectedEdgeColor.value));
  resetEdgeColorButton.addEventListener('click', () => applySelectedEdgeColor(''));
  cancelMajorTitle.addEventListener('click', () => { editingMajorId = null; majorTitleDialog.close(); });
  majorTitleDialog.addEventListener('close', () => { editingMajorId = null; });
  darkModeToggle.addEventListener('change', () => {
    setTheme(darkModeToggle.checked ? 'dark' : 'light');
    updateTemplatePreview();
    drawMap();
  });
  try { setTheme(localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light', false); } catch (error) { setTheme('light', false); }
  if (preferences.template) {
    templateNodeType.value = preferences.template.type;
    templateTitle.value = preferences.template.title;
    templateBody.value = preferences.template.body;
  }
  templateFill.value = preferences.template?.fillColor || cssColor('--card', '#fffefa');
  installColorPickers();
  updateTemplatePreview();
  [templateTitle, templateBody, templateNodeType, templateFill].forEach(input => input.addEventListener('input', () => {
    if (input === templateFill) templateFillCustom = true;
    updateTemplatePreview();
    saveTemplatePreferences();
  }));
  document.getElementById('resetTemplateColors').addEventListener('click', resetTemplateColors);
  templateCard.addEventListener('dragstart', (event) => {
    event.dataTransfer.effectAllowed = 'copy';
    event.dataTransfer.setData('application/x-writing-map-node', JSON.stringify({
      type: templateNodeType.value, title: templateTitle.value, body: templateBody.value,
      fillColor: templateFillCustom ? templateFill.value : ''
    }));
  });
  viewport.addEventListener('dragover', (event) => { event.preventDefault(); if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'; });
  viewport.addEventListener('drop', (event) => {
    event.preventDefault();
    let config;
    try { config = JSON.parse(event.dataTransfer.getData('application/x-writing-map-node')); } catch (error) { return; }
    if (!config || !['node', 'result', 'major'].includes(config.type)) return;
    const point = canvasPoint(event.clientX, event.clientY);
    if (config.type === 'major') createNode(FIRST_X, Math.max(FIRST_Y, point.y - 48), true, true, config);
    else {
      const position = findFreePosition(Math.max(FIRST_X, point.x - CARD_WIDTH / 2), Math.max(FIRST_Y, point.y - 48));
      createNode(position.x, position.y, true, false, { ...config, hasResult: config.type === 'result' });
    }
  });
  storyName.value = state.title;
  templateResultRow.hidden = templateNodeType.value !== 'result';
  saveTemplatePresetButton.disabled = templateNodeType.value === 'major';
  document.addEventListener('beforeinput', beginTextEdit, true);
  document.addEventListener('beforeinput', event => {
    if (event.target?.classList?.contains('node-result') && !textEditBase) textEditBase = captureChangeStart();
  }, true);
  nodeLayer.addEventListener('dblclick', event => {
    const input = event.target.closest('.node-result');
    if (!input) return;
    const card = input.closest('.story-node');
    if (!card) return;
    card.classList.add('is-editing');
    card.querySelectorAll('.node-title, .node-body, .node-result').forEach(field => { field.readOnly = false; });
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  });
  nodeLayer.addEventListener('click', event => {
    const button = event.target.closest('.node-settings');
    if (!button) return;
    event.preventDefault(); event.stopPropagation();
    const nodeId = button.closest('.story-node')?.dataset.nodeId;
    const node = state.nodes.find(item => item.id === nodeId && item.hasCard !== false);
    if (!node) return;
    addNodePanelOpen = false; nodeToolPanel.hidden = true;
    toggleAddNodePanel.textContent = '新增节点'; toggleAddNodePanel.setAttribute('aria-expanded', 'false');
    selectedNodeIds = new Set([nodeId]); selectedNodeId = nodeId;
    selectedMajorIds.clear(); selectedEdgeIds.clear(); selectedEdgeId = null; selectedPort = null;
    beginPendingNodeEdit(node);
    drawMap();
    openRightNodeSettings();
  }, true);
  nodeLayer.addEventListener('input', event => {
    const input = event.target;
    if (!input.matches('.node-result')) return;
    const node = state.nodes.find(item => item.id === input.closest('.story-node')?.dataset.nodeId);
    if (!node) return;
    node.result = input.value;
    autosizeResult(input);
    noteTextEdit();
    saveSoon();
    const caret = input.selectionStart;
    scheduleDraw();
    requestAnimationFrame(() => { if (document.activeElement === input) input.setSelectionRange(caret, caret); });
  });
  document.addEventListener('focusout', (event) => {
    const target = event.target;
    if (target?.classList?.contains('node-title') || target?.classList?.contains('node-body') || target?.classList?.contains('node-result')) {
      const card = target.closest('.story-node');
      queueMicrotask(() => {
        if (!card || card.contains(document.activeElement) && document.activeElement.matches('.node-title, .node-body, .node-result')) return;
        card.classList.remove('is-editing');
        card.querySelector('.node-title').readOnly = true;
        card.querySelector('.node-title').style.cursor = 'default';
        card.querySelector('.node-body').readOnly = true;
        card.querySelector('.node-result').readOnly = true;
      });
    }
    if (target === storyName || target?.classList?.contains('node-title') || target?.classList?.contains('node-body') || target?.classList?.contains('node-result')) flushTextEdit();
  }, true);
  storyName.addEventListener('input', () => {
    state.title = storyName.value.trim() || '未命名地图';
    const active = maps.find(map => map.id === activeMapId);
    if (active) active.title = state.title;
    renderMapList();
    saveSoon();
    noteTextEdit();
  });
  searchInput.addEventListener('input', () => applySearch(searchInput.value));
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    if (!query) return;
    const resultNodes = state.nodes.filter(node => `${node.title} ${node.body} ${node.majorTitle || ''} ${node.hasResult ? '结果' : ''} ${node.result || ''}`.toLocaleLowerCase().includes(query));
    searchList.replaceChildren();
    resultNodes.forEach(node => {
      const item = document.createElement('button'); item.type = 'button'; item.className = 'search-result'; item.dataset.resultId = node.id;
      const title = document.createElement('span'); title.className = 'result-title'; title.textContent = node.title || '结果方块';
      const preview = document.createElement('span'); preview.className = 'result-preview'; preview.textContent = node.hasResult === true ? `结果：${node.result || ''}${node.body ? ` · ${node.body}` : ''}` : (node.body || '');
      item.append(title, preview); searchList.append(item);
    });
    const matchingIds = new Set(resultNodes.map(node => node.id));
    nodeLayer.querySelectorAll('.story-node').forEach(card => {
      const matches = matchingIds.has(card.dataset.nodeId);
      card.classList.toggle('is-match', matches);
      card.classList.toggle('is-unmatched', !matches);
    });
    searchCount.textContent = `${resultNodes.length} 个匹配`;
    searchPopover.hidden = false;
  });
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { searchInput.value = ''; applySearch(''); searchInput.blur(); }
  });
  searchList.addEventListener('click', (event) => {
    const result = event.target.closest('[data-result-id]');
    if (result) locateNode(result.dataset.resultId);
  });
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLocaleLowerCase() === 'f') {
      event.preventDefault(); searchInput.focus(); searchInput.select();
      return;
    }
    const key = event.key.toLocaleLowerCase();
    const isTextField = event.target instanceof HTMLElement && (event.target.matches('input') || (event.target.matches('textarea') && !event.target.readOnly) || event.target.isContentEditable);
    const isNativeEditField = event.target === searchInput || event.target === majorTitleInput ||
      settingsDialog.contains(event.target) ||
      [templateTitle, templateBody, templateNodeType, templateFill].includes(event.target);
    if (!isTextField && !isNativeEditField && !nodePresetDialog.open && (event.ctrlKey || event.metaKey) && key === 'a') {
      event.preventDefault(); selectAllItems(); return;
    }
    if (!isTextField && !isNativeEditField && (event.ctrlKey || event.metaKey) && key === 'c') {
      if (selectedNodeIds.size || selectedMajorIds.size) { event.preventDefault(); copySelectedNodes(); }
      return;
    }
    if (!isTextField && !isNativeEditField && (event.ctrlKey || event.metaKey) && key === 'v') {
      if (copiedNodeBundle?.nodes?.length) { event.preventDefault(); pasteCopiedNodes(); }
      return;
    }
    if (!isNativeEditField && (event.ctrlKey || event.metaKey) && key === 'z' && !event.shiftKey) {
      event.preventDefault(); undo(); return;
    }
    if (!isNativeEditField && (event.ctrlKey || event.metaKey) && (key === 'y' || (key === 'z' && event.shiftKey))) {
      event.preventDefault(); redo(); return;
    }
    if (!isTextField && (event.key === 'Delete' || event.key === 'Backspace') && (selectedNodeIds.size || selectedEdgeIds.size || selectedMajorIds.size || selectedPort)) {
      event.preventDefault(); deleteSelection(); return;
    }
    if (event.key === 'Escape' && linkDrag) {
      linkDrag = null; tempPath?.remove(); tempPath = null;
      clearSnapVisuals();
      clearPendingPort();
      nodeLayer.querySelectorAll('.story-node').forEach(card => card.classList.remove('linking'));
    }
    if (event.key === 'Escape' && pendingPort) clearPendingPort();
  });
  document.addEventListener('click', (event) => {
    if (pendingPort && !event.target.closest('.port')) clearPendingPort();
    if (!event.target.closest('.search-wrap') && !event.target.closest('.search-popover') && searchInput.value.trim()) searchPopover.hidden = true;
  });
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('.color-picker')) closeColorMenus();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeColorMenus(); });
  viewport.addEventListener('wheel', event => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1);
    zoomCanvasAt(event.clientX, event.clientY, delta);
  }, { passive: false });
  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || placementMode) return;
    if (event.target.closest('.story-node, .timeline-controls, [data-major-id], .map-link-hit, .empty-state')) return;
    moderatedPan = {
      pointerId: event.pointerId, clientX: event.clientX, clientY: event.clientY,
      scrollLeft: viewport.scrollLeft, scrollTop: viewport.scrollTop, moved: false
    };
  }, true);
  window.addEventListener('pointermove', event => {
    if (moderatedPan?.pointerId === event.pointerId && (event.buttons & 1)) {
      const deltaX = event.clientX - moderatedPan.clientX;
      const deltaY = event.clientY - moderatedPan.clientY;
      if (Math.abs(deltaX) > 2 || Math.abs(deltaY) > 2) {
        moderatedPan.moved = true;
        suppressNextCanvasClick = true;
      }
      const panFactor = .82;
      viewport.scrollLeft = moderatedPan.scrollLeft - deltaX * panFactor;
      viewport.scrollTop = moderatedPan.scrollTop - deltaY * panFactor;
    }
    if ((nodeDrag || timelineDrag) && autoScrollTimer) {
      const rect = viewport.getBoundingClientRect();
      const edge = 14;
      const atEdge = event.clientX <= rect.left + edge || event.clientX >= rect.right - edge ||
        event.clientY <= rect.top + edge || event.clientY >= rect.bottom - edge;
      if (!atEdge) {
        clearInterval(autoScrollTimer); clearTimeout(autoScrollTimer); autoScrollTimer = null;
      }
    }
  });
  window.addEventListener('pointerup', event => {
    if (moderatedPan?.pointerId === event.pointerId) moderatedPan = null;
    if (!nodeDrag && !timelineDrag && autoScrollTimer) {
      clearInterval(autoScrollTimer); clearTimeout(autoScrollTimer); autoScrollTimer = null;
    }
    if (workspace.classList.contains('is-sidebar-open') && workspace.contains(event.target) && !event.target.closest('#mapSidebar')) {
      workspace.classList.remove('is-sidebar-open');
      mapSidebar.setAttribute('aria-hidden', 'true');
      toggleSidebarButton.setAttribute('aria-expanded', 'false');
      toggleSidebarButton.title = '展开地图与文件栏';
      toggleSidebarButton.setAttribute('aria-label', toggleSidebarButton.title);
    }
  });
  window.addEventListener('pointercancel', event => {
    if (moderatedPan?.pointerId === event.pointerId) moderatedPan = null;
    if (autoScrollTimer) { clearInterval(autoScrollTimer); clearTimeout(autoScrollTimer); autoScrollTimer = null; }
  });
  window.addEventListener('resize', drawMap);
  viewport.addEventListener('scroll', () => {
    if (canvas.getBoundingClientRect().bottom - viewport.getBoundingClientRect().bottom < 500) scheduleDraw();
  }, { passive: true });

  drawMap();
  renderMapList();
  updateHistoryControls();
  persistMapsNow();
})();
