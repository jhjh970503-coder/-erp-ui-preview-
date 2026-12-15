const state = {
  activeModule: "수주서", // "수주서" (업체별 수주현황) | "견적서" (견적서관리)
  orders: [],
  selectedOrder: null,
  filterFactory: "",
  filterStatus: "",
  searchCompany: "",
  selectedFile: null,
  isParsing: false,
  dirty: false,
  hasApiKey: false,
  currentModel: "gemini-3.5-flash-lite",
};

const els = {
  // 상단 탭 & 설정
  tabOrderStatus: document.getElementById("tabOrderStatus"),
  tabQuoteManage: document.getElementById("tabQuoteManage"),
  btnToggleTheme: document.getElementById("btnToggleTheme"),
  activeModelSubtitle: document.getElementById("activeModelSubtitle"),
  apiStatusPill: document.getElementById("apiStatusPill"),
  apiStatusText: document.getElementById("apiStatusText"),
  btnOpenSettings: document.getElementById("btnOpenSettings"),
  settingsModal: document.getElementById("settingsModal"),
  btnCloseSettings: document.getElementById("btnCloseSettings"),
  btnCancelSettings: document.getElementById("btnCancelSettings"),
  settingsForm: document.getElementById("settingsForm"),
  settingsCurrentStatus: document.getElementById("settingsCurrentStatus"),
  inputGeminiModel: document.getElementById("inputGeminiModel"),
  inputGeminiApiKey: document.getElementById("inputGeminiApiKey"),

  // AI 업무 매뉴얼 모달
  btnOpenRules: document.getElementById("btnOpenRules"),
  rulesModal: document.getElementById("rulesModal"),
  btnCloseRules: document.getElementById("btnCloseRules"),
  btnCancelRules: document.getElementById("btnCancelRules"),
  btnReloadRules: document.getElementById("btnReloadRules"),
  rulesForm: document.getElementById("rulesForm"),
  rulesMetaInfo: document.getElementById("rulesMetaInfo"),
  inputRulesContent: document.getElementById("inputRulesContent"),

  // AI 발주서 업로드
  aiPanelTitle: document.getElementById("aiPanelTitle"),
  aiRuleHint: document.getElementById("aiRuleHint"),
  aiUploadForm: document.getElementById("aiUploadForm"),
  dropZone: document.getElementById("dropZone"),
  aiFileInput: document.getElementById("aiFileInput"),
  dropZoneEmpty: document.getElementById("dropZoneEmpty"),
  dropZoneSelected: document.getElementById("dropZoneSelected"),
  selectedFileName: document.getElementById("selectedFileName"),
  selectedFileSize: document.getElementById("selectedFileSize"),
  btnClearFile: document.getElementById("btnClearFile"),
  aiFactory: document.getElementById("aiFactory"),
  aiDocDate: document.getElementById("aiDocDate"),
  aiCompanyCode: document.getElementById("aiCompanyCode"),
  aiCompanyName: document.getElementById("aiCompanyName"),
  btnAiParse: document.getElementById("btnAiParse"),
  aiSubmitSpinner: document.getElementById("aiSubmitSpinner"),
  aiSubmitLabel: document.getElementById("aiSubmitLabel"),
  companySuggestions: document.getElementById("companySuggestions"),

  // 상단 마스터 그리드
  masterTitle: document.getElementById("masterTitle"),
  orderTotalCount: document.getElementById("orderTotalCount"),
  filterFactory: document.getElementById("filterFactory"),
  filterStatus: document.getElementById("filterStatus"),
  searchCompany: document.getElementById("searchCompany"),
  btnNewManual: document.getElementById("btnNewManual"),
  thMasterWorkOrder: document.getElementById("thMasterWorkOrder"),
  thMasterMemo: document.getElementById("thMasterMemo"),
  thMasterSpecialNote: document.getElementById("thMasterSpecialNote"),
  orderTableBody: document.getElementById("orderTableBody"),

  // 하단 상세 검수
  emptyDetailState: document.getElementById("emptyDetailState"),
  detailContent: document.getElementById("detailContent"),
  detailDocTypeBadge: document.getElementById("detailDocTypeBadge"),
  detailOrderNo: document.getElementById("detailOrderNo"),
  detailStatusBadge: document.getElementById("detailStatusBadge"),
  detailSourceBadge: document.getElementById("detailSourceBadge"),
  detailFileSourceText: document.getElementById("detailFileSourceText"),
  statusBanner: document.getElementById("statusBanner"),

  erpHeaderGrid: document.querySelector(".erp-header-grid"),
  editFactory: document.getElementById("editFactory"),
  editCompanyCode: document.getElementById("editCompanyCode"),
  editCompanyName: document.getElementById("editCompanyName"),
  editDocDate: document.getElementById("editDocDate"),
  editRequestDate: document.getElementById("editRequestDate"),
  fieldWorkOrderNo: document.getElementById("fieldWorkOrderNo"),
  editWorkOrderNo: document.getElementById("editWorkOrderNo"),
  labelEditMemo: document.getElementById("labelEditMemo"),
  editMemo: document.getElementById("editMemo"),
  fieldSpecialNote: document.getElementById("fieldSpecialNote"),
  editSpecialNote: document.getElementById("editSpecialNote"),

  btnSaveOrder: document.getElementById("btnSaveOrder"),
  btnConfirmOrder: document.getElementById("btnConfirmOrder"),
  btnUnconfirmOrder: document.getElementById("btnUnconfirmOrder"),
  btnWorkOrderCreate: document.getElementById("btnWorkOrderCreate"),
  btnPrintWorkOrder: document.getElementById("btnPrintWorkOrder"),
  btnExportExcel: document.getElementById("btnExportExcel"),
  btnDeleteOrder: document.getElementById("btnDeleteOrder"),
  btnAddRow: document.getElementById("btnAddRow"),

  itemsTableBody: document.getElementById("itemsTableBody"),
  summaryItemCount: document.getElementById("summaryItemCount"),
  summaryTotalQty: document.getElementById("summaryTotalQty"),
  summaryTotalAmount: document.getElementById("summaryTotalAmount"),

  // 수동 전표 모달
  manualModal: document.getElementById("manualModal"),
  btnCloseManual: document.getElementById("btnCloseManual"),
  btnCancelManual: document.getElementById("btnCancelManual"),
  manualForm: document.getElementById("manualForm"),
  manualDocType: document.getElementById("manualDocType"),
  manualFactory: document.getElementById("manualFactory"),
  manualCompanyName: document.getElementById("manualCompanyName"),
  manualDocDate: document.getElementById("manualDocDate"),
  manualRequestDate: document.getElementById("manualRequestDate"),
  manualMemo: document.getElementById("manualMemo"),
  manualSpecialNoteWrap: document.getElementById("manualSpecialNoteWrap"),
  manualSpecialNote: document.getElementById("manualSpecialNote"),

  // 작업지시서 인쇄 모달
  workOrderPrintModal: document.getElementById("workOrderPrintModal"),
  btnCloseWorkOrderPrint: document.getElementById("btnCloseWorkOrderPrint"),
  btnDoPrintWorkOrder: document.getElementById("btnDoPrintWorkOrder"),
  workOrderPrintSheet: document.getElementById("workOrderPrintSheet"),

  toastContainer: document.getElementById("toastContainer"),
};

function formatCurrency(val) {
  const num = Number(val || 0);
  return num.toLocaleString("ko-KR", { maximumFractionDigits: 2 });
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

async function apiFetch(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) {
    let msg = `요청 실패 (${res.status})`;
    try {
      const err = await res.json();
      if (err.detail) msg = err.detail;
    } catch (_) {}
    throw new Error(msg);
  }
  return res;
}

// ==================== 테마 ====================
function initTheme() {
  const saved = localStorage.getItem("djmt-theme") || "light";
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("djmt-theme", theme);
  els.btnToggleTheme.textContent = theme === "dark" ? "🌞 라이트" : "🌙 다크";
}

// ==================== 상단 업무 탭 전환 ====================
async function switchModule(moduleDocType) {
  if (state.dirty && state.selectedOrder) {
    if (!confirm("저장하지 않은 수정 내역이 있습니다. 다른 업무 탭으로 이동하시겠습니까?")) {
      return;
    }
  }
  state.activeModule = moduleDocType;
  state.selectedOrder = null;
  state.dirty = false;
  updateModuleUI();
  await loadOrders();
}

function updateModuleUI() {
  const isOrder = state.activeModule === "수주서";

  els.tabOrderStatus.classList.toggle("active", isOrder);
  els.tabOrderStatus.setAttribute("aria-selected", String(isOrder));
  els.tabQuoteManage.classList.toggle("active", !isOrder);
  els.tabQuoteManage.setAttribute("aria-selected", String(!isOrder));

  if (isOrder) {
    els.aiPanelTitle.textContent = "AI 수주 발주서 자동 등록 (업체별 수주현황)";
    els.aiRuleHint.textContent =
      "쉼표(,)·다중 공정 자동 분할(가나다순) · 전표 비고=공정명 / 특기사항=호기 · 작지번호 공란 · 무조건 미확정";
    els.masterTitle.textContent = "업체별 수주 전표 목록";
    els.thMasterWorkOrder.classList.remove("hidden");
    els.thMasterSpecialNote.classList.remove("hidden");
    els.thMasterMemo.textContent = "비고(공정명)";
  } else {
    els.aiPanelTitle.textContent = "AI 견적 의뢰서 자동 등록 (견적서관리)";
    els.aiRuleHint.textContent =
      "품번 끝 CO/PT→사양 이동 · 품명 '/' 뒤→사양 분리 · 처리공정/재질 분리(미정 공란) · KDS STD-0186/TT-C-490+도장/KDS STD-0029 규칙";
    els.masterTitle.textContent = "견적서 전표 목록";
    els.thMasterWorkOrder.classList.add("hidden");
    els.thMasterSpecialNote.classList.add("hidden");
    els.thMasterMemo.textContent = "비고";
  }
}

// ==================== 설정 (GEMINI_API_KEY / GEMINI_MODEL) ====================
async function loadSettings() {
  try {
    const res = await apiFetch("/api/settings");
    const data = await res.json();
    state.hasApiKey = Boolean(data.has_api_key);
    state.currentModel = data.model || "gemini-3.5-flash-lite";
    if (els.activeModelSubtitle) {
      els.activeModelSubtitle.textContent = state.currentModel;
    }
    if (els.inputGeminiModel && document.activeElement !== els.inputGeminiModel) {
      els.inputGeminiModel.value = state.currentModel;
    }
    if (data.has_api_key) {
      els.apiStatusPill.classList.remove("status-pill--warn");
      els.apiStatusPill.classList.add("status-pill--ok");
      els.apiStatusText.textContent = `Gemini 연결됨 (${data.masked_api_key} · ${state.currentModel})`;
      els.settingsCurrentStatus.textContent = `설정 완료: ${data.masked_api_key} (모델: ${state.currentModel})`;
      els.inputGeminiApiKey.placeholder = "변경 시에만 입력 (예: AIza...)";
    } else {
      els.apiStatusPill.classList.remove("status-pill--ok");
      els.apiStatusPill.classList.add("status-pill--warn");
      els.apiStatusText.textContent = `API 키 미설정 (${state.currentModel})`;
      els.settingsCurrentStatus.textContent = `미설정 — API 키를 입력해 주세요. (현재 모델: ${state.currentModel})`;
      els.inputGeminiApiKey.placeholder = "AIza...";
    }
  } catch (err) {
    els.apiStatusText.textContent = "설정 확인 오류";
  }
}

function openSettingsModal() {
  els.inputGeminiApiKey.value = "";
  els.inputGeminiModel.value = state.currentModel || "gemini-3.5-flash-lite";
  loadSettings();
  els.settingsModal.classList.remove("hidden");
}

function closeSettingsModal() {
  els.settingsModal.classList.add("hidden");
}

// ==================== AI 업무 매뉴얼 (dongjin_rules.md) ====================
async function loadRules() {
  els.rulesMetaInfo.textContent = "매뉴얼을 불러오는 중...";
  const res = await apiFetch("/api/rules");
  const data = await res.json();
  els.inputRulesContent.value = data.content || "";
  els.rulesMetaInfo.textContent = `파일: ${data.path} · 최근 수정: ${data.updated_at || "-"}`;
}

async function openRulesModal() {
  els.rulesModal.classList.remove("hidden");
  try {
    await loadRules();
  } catch (err) {
    els.rulesMetaInfo.textContent = "매뉴얼 로드 실패";
    showToast(err.message, "error");
  }
}

function closeRulesModal() {
  els.rulesModal.classList.add("hidden");
}

// ==================== 마스터 전표 목록 조회 ====================
async function loadOrders(selectOrderId = null) {
  const params = new URLSearchParams();
  params.set("doc_type", state.activeModule);
  if (state.filterFactory) {
    params.set("factory", state.filterFactory);
  }
  if (state.searchCompany.trim()) {
    params.set("company", state.searchCompany.trim());
  }
  if (state.filterStatus) {
    params.set("status", state.filterStatus);
  }

  const res = await apiFetch(`/api/orders?${params.toString()}`);
  state.orders = await res.json();
  renderOrderTable();
  updateCompanySuggestions();

  if (selectOrderId !== null) {
    await selectOrder(selectOrderId);
  } else {
    state.selectedOrder = null;
    showMasterView();
  }
}

function showMasterView() {
  const mp = document.getElementById("masterPane");
  const dp = document.getElementById("detailPane");
  const bd = document.getElementById("detailPopupBackdrop");
  if (mp) mp.classList.remove("hidden");
  if (dp) dp.classList.add("hidden");
  if (bd) bd.classList.add("hidden");
}

function showDetailView() {
  const mp = document.getElementById("masterPane");
  const dp = document.getElementById("detailPane");
  const bd = document.getElementById("detailPopupBackdrop");
  if (mp) mp.classList.remove("hidden");
  if (bd) bd.classList.remove("hidden");
  if (dp) dp.classList.remove("hidden");
}

function updateCompanySuggestions() {
  const defaults = ["에이엠에스 주식회사", "대한정밀공업(주)"];
  const set = new Set(defaults);
  state.orders.forEach((o) => set.add(o.company_name));
  els.companySuggestions.innerHTML = "";
  set.forEach((name) => {
    const opt = document.createElement("option");
    opt.value = name;
    els.companySuggestions.appendChild(opt);
  });
}

function renderOrderTable() {
  const isOrder = state.activeModule === "수주서";
  const colCount = isOrder ? 12 : 10;
  els.orderTotalCount.textContent = String(state.orders.length);
  els.orderTableBody.innerHTML = "";

  if (state.orders.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="${colCount}" style="text-align:center;padding:18px;color:var(--text-muted);">조건에 맞는 ${escapeHtml(state.activeModule)} 전표가 없습니다.</td>`;
    els.orderTableBody.appendChild(tr);
    return;
  }

  state.orders.forEach((order) => {
    const tr = document.createElement("tr");
    const isActive = state.selectedOrder && state.selectedOrder.id === order.id;
    if (isActive) tr.classList.add("active-row");

    const statusBadgeClass =
      order.status === "확정" ? "badge-confirmed" : "badge-unconfirmed";
    const aiBadge =
      order.source_type === "ai" ? ' <span class="badge badge-source">AI</span>' : "";

    tr.innerHTML = `
      <td>${escapeHtml(order.order_no)}${aiBadge}</td>
      <td class="cell-center">${escapeHtml(order.factory || "1공장")}</td>
      <td>${order.company_code ? `<span class="badge badge--code">${escapeHtml(order.company_code)}</span> ` : ""}${escapeHtml(order.company_name)}</td>
      <td class="cell-center">${escapeHtml(order.doc_date || "-")}</td>
      <td class="cell-center">${escapeHtml(order.request_date)}</td>
      ${isOrder ? `<td class="cell-center">${order.work_order_no ? `<button type="button" class="btn-wo-link" title="클릭 시 작업지시서전표 바로 열기">${escapeHtml(order.work_order_no)}</button>` : "-"}</td>` : ""}
      <td>${escapeHtml(order.memo || "-")}</td>
      ${isOrder ? `<td class="cell-center">${escapeHtml(order.special_note || "-")}</td>` : ""}
      <td class="cell-center">${order.item_count}건</td>
      <td class="cell-num">${formatCurrency(order.total_amount)}</td>
      <td class="cell-center"><span class="badge ${statusBadgeClass}">${escapeHtml(order.status)}</span></td>
      <td class="cell-center"><button type="button" class="btn btn-outline btn-xs btn-open-detail">상세보기</button></td>
    `;

    const woBtn = tr.querySelector(".btn-wo-link");
    if (woBtn) {
      woBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const res = await apiFetch(`/api/orders/${order.id}`);
        state.selectedOrder = await res.json();
        if (typeof openWorkOrderPrintModal === "function") {
          openWorkOrderPrintModal();
        }
      });
    }

    tr.addEventListener("click", () => {
      if (state.dirty && state.selectedOrder && state.selectedOrder.id !== order.id) {
        if (!confirm("저장하지 않은 수정 내역이 있습니다. 다른 전표로 이동하시겠습니까?")) {
          return;
        }
      }
      selectOrder(order.id);
    });

    els.orderTableBody.appendChild(tr);
  });
}

// ==================== 상세 조회 및 인라인 편집 ====================
async function selectOrder(orderId) {
  const res = await apiFetch(`/api/orders/${orderId}`);
  state.selectedOrder = await res.json();
  state.dirty = false;
  showDetailView();
  renderOrderTable();
  renderDetail();
}

function renderDetail() {
  const order = state.selectedOrder;
  if (!order) {
    els.emptyDetailState.classList.remove("hidden");
    els.detailContent.classList.add("hidden");
    return;
  }

  els.emptyDetailState.classList.add("hidden");
  els.detailContent.classList.remove("hidden");

  const isOrder = order.doc_type === "수주서";
  const isConfirmed = order.status === "확정";

  els.detailDocTypeBadge.textContent = order.doc_type;
  els.detailOrderNo.textContent = order.order_no;
  els.detailStatusBadge.textContent = order.status;
  els.detailStatusBadge.className = `badge ${
    isConfirmed ? "badge-confirmed" : "badge-unconfirmed"
  }`;

  els.detailSourceBadge.classList.toggle("hidden", order.source_type !== "ai");
  els.detailFileSourceText.textContent = order.source_filename
    ? `원본: ${order.source_filename}`
    : "";

  // 수주전용 vs 견적전용 헤더 및 버튼 표시 전환
  els.erpHeaderGrid.classList.toggle("quote-mode", !isOrder);
  els.fieldWorkOrderNo.classList.toggle("hidden", !isOrder);
  els.fieldSpecialNote.classList.toggle("hidden", !isOrder);
  els.btnWorkOrderCreate.classList.toggle("hidden", !isOrder);
  const hasWorkOrder = Boolean((order.work_order_no || "").trim());
  if (els.btnPrintWorkOrder) {
    els.btnPrintWorkOrder.classList.toggle("hidden", !isOrder || !hasWorkOrder);
  }
  if (els.btnWorkOrderCreate) {
    els.btnWorkOrderCreate.textContent = hasWorkOrder ? `작지: ${order.work_order_no}` : "📋 작업지시서 생성";
    els.btnWorkOrderCreate.title = hasWorkOrder ? "작업지시서 번호가 이미 발급되었습니다. 클릭 시 인쇄 미리보기가 열립니다." : "수주 확정 후 작업지시서 번호를 발급합니다.";
  }
  els.labelEditMemo.textContent = isOrder ? "비고(공정명)" : "비고";

  if (isConfirmed) {
    els.statusBanner.className = "info-banner info-banner--ok";
    els.statusBanner.innerHTML = `<strong>확정 완료 (${escapeHtml(order.confirmed_at || "-")}):</strong> 확정된 전표는 잠금 상태입니다. 내용을 수정하려면 <strong>[확정 취소]</strong>를 클릭하세요.`;
  } else {
    els.statusBanner.className = "info-banner info-banner--warn";
    els.statusBanner.innerHTML = isOrder
      ? "<strong>미확정 수주 전표 검수 중:</strong> 작지번호 공란 여부, 규격/사양·처리공정·재질·단가(0원 항목)를 검수하고 <strong>[저장]</strong> 후 <strong>[확정]</strong>하세요."
      : "<strong>미확정 견적 전표 검수 중:</strong> 품번 CO/PT 분리, 품명 '/' 분리, 규격/사양·처리공정·재질 분리 여부를 확인하고 <strong>[저장]</strong> 후 <strong>[확정]</strong>하세요.";
  }

  els.editFactory.value = order.factory || "1공장";
  els.editCompanyCode.value = order.company_code || "";
  els.editCompanyName.value = order.company_name;
  els.editDocDate.value = order.doc_date || todayStr();
  els.editRequestDate.value = order.request_date;
  els.editWorkOrderNo.value = order.work_order_no || "";
  els.editMemo.value = order.memo || "";
  els.editSpecialNote.value = order.special_note || "";

  els.editFactory.disabled = isConfirmed;
  els.editCompanyCode.disabled = isConfirmed;
  els.editCompanyName.disabled = isConfirmed;
  els.editDocDate.disabled = isConfirmed;
  els.editRequestDate.disabled = isConfirmed;
  els.editMemo.disabled = isConfirmed;
  els.editSpecialNote.disabled = isConfirmed;

  els.btnSaveOrder.disabled = isConfirmed;
  els.btnAddRow.disabled = isConfirmed;

  els.btnConfirmOrder.classList.toggle("hidden", isConfirmed);
  els.btnUnconfirmOrder.classList.toggle("hidden", !isConfirmed);

  renderItemsTable();
}

function renderItemsTable() {
  const order = state.selectedOrder;
  const isConfirmed = order.status === "확정";
  const reqDate = els.editRequestDate.value || order.request_date;

  els.itemsTableBody.innerHTML = "";
  order.items.forEach((item, idx) => {
    const tr = document.createElement("tr");
    const needsPrice =
      Number(item.unit_price || 0) === 0 ||
      (item.remark || "").includes("단가 확인 필요");
    if (needsPrice) {
      tr.classList.add("row-needs-price");
    }

    const amount = Number(item.qty || 0) * Number(item.unit_price || 0);
    item.amount = amount;

    tr.innerHTML = `
      <td class="cell-center">${idx + 1}</td>
      <td class="cell-center">${escapeHtml(reqDate)}</td>
      <td><input type="text" data-field="part_no" value="${escapeAttr(item.part_no)}" ${isConfirmed ? "disabled" : ""} /></td>
      <td><input type="text" data-field="part_name" value="${escapeAttr(item.part_name)}" ${isConfirmed ? "disabled" : ""} /></td>
      <td><input type="text" data-field="spec" value="${escapeAttr(item.spec)}" ${isConfirmed ? "disabled" : ""} /></td>
      <td><input type="text" data-field="process_name" value="${escapeAttr(item.process_name || "")}" ${isConfirmed ? "disabled" : ""} /></td>
      <td><input type="text" data-field="material" value="${escapeAttr(item.material || "")}" ${isConfirmed ? "disabled" : ""} /></td>
      <td class="cell-num"><input type="number" min="0" step="any" data-field="qty" value="${item.qty}" ${isConfirmed ? "disabled" : ""} /></td>
      <td class="cell-num"><input type="number" min="0" step="any" data-field="unit_price" value="${item.unit_price}" ${isConfirmed ? "disabled" : ""} /></td>
      <td class="cell-amount">${formatCurrency(amount)}</td>
      <td><input type="text" data-field="remark" value="${escapeAttr(item.remark)}" ${isConfirmed ? "disabled" : ""} /></td>
      <td class="cell-center">
        <button type="button" class="btn-icon-clear" data-action="delete-row" title="행 삭제" ${isConfirmed ? "disabled" : ""}>✕</button>
      </td>
    `;

    tr.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", (e) => {
        const field = e.target.getAttribute("data-field");
        if (field === "qty" || field === "unit_price") {
          item[field] = Number(e.target.value || 0);
          item.amount = Number(item.qty || 0) * Number(item.unit_price || 0);
          tr.querySelector(".cell-amount").textContent = formatCurrency(item.amount);
          const nowNeedsPrice =
            Number(item.unit_price || 0) === 0 ||
            (item.remark || "").includes("단가 확인 필요");
          tr.classList.toggle("row-needs-price", nowNeedsPrice);
          recalculateSummary();
        } else {
          item[field] = e.target.value;
          if (field === "remark") {
            const nowNeedsPrice =
              Number(item.unit_price || 0) === 0 ||
              (item.remark || "").includes("단가 확인 필요");
            tr.classList.toggle("row-needs-price", nowNeedsPrice);
          }
        }
        state.dirty = true;
      });
    });

    const delBtn = tr.querySelector('[data-action="delete-row"]');
    delBtn.addEventListener("click", () => {
      order.items.splice(idx, 1);
      state.dirty = true;
      renderItemsTable();
    });

    els.itemsTableBody.appendChild(tr);
  });

  recalculateSummary();
}

function recalculateSummary() {
  const items = state.selectedOrder ? state.selectedOrder.items : [];
  const totalQty = items.reduce((acc, it) => acc + Number(it.qty || 0), 0);
  const totalAmount = items.reduce(
    (acc, it) => acc + Number(it.qty || 0) * Number(it.unit_price || 0),
    0
  );
  els.summaryItemCount.textContent = String(items.length);
  els.summaryTotalQty.textContent = formatCurrency(totalQty);
  els.summaryTotalAmount.textContent = `${formatCurrency(totalAmount)} 원`;
}

async function saveCurrentOrder(silent = false) {
  const order = state.selectedOrder;
  if (!order) return null;
  if (order.status === "확정") {
    showToast("확정된 전표는 수정할 수 없습니다.", "warn");
    return order;
  }

  const payload = {
    doc_type: order.doc_type,
    factory: els.editFactory.value,
    company_code: els.editCompanyCode ? els.editCompanyCode.value.trim() : "",
    company_name: els.editCompanyName.value.trim(),
    doc_date: els.editDocDate.value,
    request_date: els.editRequestDate.value,
    work_order_no: els.editWorkOrderNo.value.trim(),
    memo: els.editMemo.value.trim(),
    special_note: els.editSpecialNote.value.trim(),
    items: order.items.map((it, idx) => ({
      seq: idx + 1,
      part_no: (it.part_no || "").trim(),
      part_name: (it.part_name || "").trim(),
      spec: (it.spec || "").trim(),
      process_name: (it.process_name || "").trim(),
      material: (it.material || "").trim(),
      qty: Number(it.qty || 0),
      unit_price: Number(it.unit_price || 0),
      remark: (it.remark || "").trim(),
    })),
  };

  if (!payload.company_name) {
    showToast("거래선(업체명)을 입력해 주세요.", "warn");
    return null;
  }

  const res = await apiFetch(`/api/orders/${order.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  state.selectedOrder = await res.json();
  state.dirty = false;
  await loadOrders(state.selectedOrder.id);
  if (!silent) {
    showToast("전표가 저장되었습니다.", "success");
  }
  return state.selectedOrder;
}

async function setConfirmation(confirmed) {
  const order = state.selectedOrder;
  if (!order) return;

  if (confirmed && state.dirty) {
    const saved = await saveCurrentOrder(true);
    if (!saved) return;
  }

  const res = await apiFetch(`/api/orders/${order.id}/confirm`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ confirmed }),
  });
  state.selectedOrder = await res.json();
  state.dirty = false;
  await loadOrders(state.selectedOrder.id);
  showToast(
    confirmed ? "전표가 확정되었습니다." : "전표 확정이 취소되어 수정 가능합니다.",
    "success"
  );
}

async function deleteCurrentOrder() {
  const order = state.selectedOrder;
  if (!order) return;
  if (!confirm(`[${order.order_no}] ${order.company_name} 전표를 삭제하시겠습니까?`)) {
    return;
  }
  await apiFetch(`/api/orders/${order.id}`, { method: "DELETE" });
  state.selectedOrder = null;
  state.dirty = false;
  showToast("전표가 삭제되었습니다.", "success");
  await loadOrders();
}

// ==================== AI 업로드 & 분석 ====================
function setSelectedFile(file) {
  state.selectedFile = file;
  if (file) {
    els.dropZoneEmpty.classList.add("hidden");
    els.dropZoneSelected.classList.remove("hidden");
    els.selectedFileName.textContent = file.name;
    els.selectedFileSize.textContent = formatBytes(file.size);
  } else {
    els.aiFileInput.value = "";
    els.dropZoneSelected.classList.add("hidden");
    els.dropZoneEmpty.classList.remove("hidden");
  }
}

async function handleAiParseSubmit(e) {
  e.preventDefault();
  if (state.isParsing) return;

  if (!state.selectedFile) {
    showToast("먼저 발주서 PDF, 이미지 또는 엑셀(.xlsx/.xls/.csv) 파일을 선택해 주세요.", "warn");
    return;
  }
  const company = els.aiCompanyName.value.trim();
  if (!company) {
    showToast("거래선(업체명)을 입력해 주세요.", "warn");
    els.aiCompanyName.focus();
    return;
  }

  state.isParsing = true;
  els.btnAiParse.disabled = true;
  els.aiSubmitSpinner.classList.remove("hidden");
  els.aiSubmitLabel.textContent = "Gemini AI 분석 중...";

  try {
    const formData = new FormData();
    formData.append("file", state.selectedFile);
    formData.append("doc_type", state.activeModule);
    formData.append("factory", els.aiFactory.value);
    formData.append("doc_date", els.aiDocDate.value || todayStr());
    formData.append("company_code", els.aiCompanyCode ? els.aiCompanyCode.value.trim() : "");
    formData.append("company_name", company);
    const splitEl = document.getElementById("aiSplitByProcess");
    formData.append("split_by_process", splitEl && splitEl.checked ? "true" : "false");

    const res = await apiFetch("/api/parse-order", {
      method: "POST",
      body: formData,
    });
    const result = await res.json();
    setSelectedFile(null);
    const aiModalEl = document.getElementById("aiModal");
    if (aiModalEl) aiModalEl.classList.add("hidden");

    const count = result.created_count || 1;
    if (count > 1) {
      showToast(
        `AI 분석 완료: 공정별 ${count}건의 미확정 수주 전표(가나다순)가 분할 생성되었습니다.`,
        "success"
      );
    } else {
      showToast(
        `AI 분석 완료: [${result.order_no}] 미확정 전표(${result.item_count}건)가 생성되었습니다.`,
        "success"
      );
    }

    state.filterFactory = "";
    state.filterStatus = "";
    state.searchCompany = "";
    els.filterFactory.value = "";
    els.filterStatus.value = "";
    els.searchCompany.value = "";
    await loadOrders(result.id);
  } catch (err) {
    showToast(err.message, "error");
    if (err.message.includes("GEMINI_API_KEY")) {
      openSettingsModal();
    }
  } finally {
    state.isParsing = false;
    els.btnAiParse.disabled = false;
    els.aiSubmitSpinner.classList.add("hidden");
    els.aiSubmitLabel.textContent = "✨ AI 분석 및 미확정 전표 생성";
  }
}

// ==================== 수동 전표 모달 ====================
function openManualModal() {
  els.manualDocType.value = state.activeModule;
  els.manualFactory.value = els.aiFactory.value || "1공장";
  els.manualCompanyName.value = "";
  els.manualDocDate.value = todayStr();
  els.manualRequestDate.value = todayStr();
  els.manualMemo.value = "";
  els.manualSpecialNote.value = "";
  els.manualSpecialNoteWrap.classList.toggle("hidden", state.activeModule !== "수주서");
  els.manualModal.classList.remove("hidden");
}

function closeManualModal() {
  els.manualModal.classList.add("hidden");
}

// ==================== 유틸 ====================
function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}

// ==================== 이벤트 바인딩 ====================
function bindEvents() {
  els.tabOrderStatus.addEventListener("click", () => switchModule("수주서"));
  els.tabQuoteManage.addEventListener("click", () => switchModule("견적서"));

  els.btnToggleTheme.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  const btnBackToList = document.getElementById("btnBackToList");
  if (btnBackToList) {
    btnBackToList.addEventListener("click", () => {
      if (state.dirty && !confirm("저장하지 않은 수정 내역이 있습니다. 목록으로 돌아가시겠습니까?")) {
        return;
      }
      state.dirty = false;
      state.selectedOrder = null;
      showMasterView();
    });
  }

  const btnOpenAiModal = document.getElementById("btnOpenAiModal");
  const btnCloseAiModal = document.getElementById("btnCloseAiModal");
  const aiModal = document.getElementById("aiModal");
  if (btnOpenAiModal && aiModal) {
    btnOpenAiModal.addEventListener("click", () => aiModal.classList.remove("hidden"));
  }
  if (btnCloseAiModal && aiModal) {
    btnCloseAiModal.addEventListener("click", () => aiModal.classList.add("hidden"));
  }
  if (aiModal) {
    aiModal.addEventListener("click", (e) => {
      if (e.target === aiModal) aiModal.classList.add("hidden");
    });
  }

  els.apiStatusPill.addEventListener("click", openSettingsModal);
  els.btnOpenSettings.addEventListener("click", openSettingsModal);
  els.btnCloseSettings.addEventListener("click", closeSettingsModal);
  els.btnCancelSettings.addEventListener("click", closeSettingsModal);

  els.btnOpenRules.addEventListener("click", openRulesModal);
  els.btnCloseRules.addEventListener("click", closeRulesModal);
  els.btnCancelRules.addEventListener("click", closeRulesModal);
  els.btnReloadRules.addEventListener("click", async () => {
    try {
      await loadRules();
      showToast("저장된 매뉴얼 내용을 다시 불러왔습니다.", "info");
    } catch (err) {
      showToast(err.message, "error");
    }
  });
  els.rulesForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const content = els.inputRulesContent.value;
    if (!content.trim()) {
      showToast("매뉴얼 내용이 비어 있습니다.", "warn");
      els.inputRulesContent.focus();
      return;
    }
    try {
      const res = await apiFetch("/api/rules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = await res.json();
      els.inputRulesContent.value = data.content;
      els.rulesMetaInfo.textContent = `파일: ${data.path} · 최근 수정: ${data.updated_at || "-"}`;
      closeRulesModal();
      showToast("dongjin_rules.md 업무 매뉴얼이 저장되었습니다. 다음 AI 분석부터 적용됩니다.", "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  els.settingsForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const apiKey = els.inputGeminiApiKey.value.trim();
    const model = els.inputGeminiModel.value.trim();
    if (!model) {
      showToast("Gemini 모델명을 입력해 주세요.", "warn");
      els.inputGeminiModel.focus();
      return;
    }
    if (!apiKey && !state.hasApiKey) {
      showToast("GEMINI_API_KEY를 입력해 주세요.", "warn");
      els.inputGeminiApiKey.focus();
      return;
    }
    try {
      const payload = { model };
      if (apiKey) {
        payload.gemini_api_key = apiKey;
      }
      await apiFetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      await loadSettings();
      closeSettingsModal();
      showToast(`설정이 저장되었습니다. (모델: ${state.currentModel})`, "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  // 드래그 앤 드롭
  els.dropZone.addEventListener("click", (e) => {
    if (e.target === els.btnClearFile) return;
    els.aiFileInput.click();
  });
  els.dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      els.aiFileInput.click();
    }
  });
  els.aiFileInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  });
  els.dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    els.dropZone.classList.add("drag-over");
  });
  els.dropZone.addEventListener("dragleave", () => {
    els.dropZone.classList.remove("drag-over");
  });
  els.dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    els.dropZone.classList.remove("drag-over");
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  });
  els.btnClearFile.addEventListener("click", (e) => {
    e.stopPropagation();
    setSelectedFile(null);
  });

  els.aiUploadForm.addEventListener("submit", handleAiParseSubmit);

  // 상단 마스터 필터
  els.filterFactory.addEventListener("change", () => {
    state.filterFactory = els.filterFactory.value;
    loadOrders();
  });
  els.filterStatus.addEventListener("change", () => {
    state.filterStatus = els.filterStatus.value;
    loadOrders();
  });
  let searchTimer = null;
  els.searchCompany.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.searchCompany = els.searchCompany.value;
      loadOrders();
    }, 200);
  });

  // 수동 전표 모달
  els.btnNewManual.addEventListener("click", openManualModal);
  els.btnCloseManual.addEventListener("click", closeManualModal);
  els.btnCancelManual.addEventListener("click", closeManualModal);
  els.manualDocType.addEventListener("change", () => {
    els.manualSpecialNoteWrap.classList.toggle("hidden", els.manualDocType.value !== "수주서");
  });
  els.manualForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const targetDocType = els.manualDocType.value;
      const res = await apiFetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doc_type: targetDocType,
          factory: els.manualFactory.value,
          company_name: els.manualCompanyName.value.trim(),
          doc_date: els.manualDocDate.value,
          request_date: els.manualRequestDate.value,
          work_order_no: "",
          memo: els.manualMemo.value.trim(),
          special_note: targetDocType === "수주서" ? els.manualSpecialNote.value.trim() : "",
          items: [
            {
              seq: 1,
              part_no: "",
              part_name: "",
              spec: "",
              process_name: "",
              material: "",
              qty: 1,
              unit_price: 0,
              remark: "단가 확인 필요",
            },
          ],
        }),
      });
      const created = await res.json();
      closeManualModal();
      showToast(`신규 미확정 전표 [${created.order_no}]가 생성되었습니다.`, "success");
      if (state.activeModule !== created.doc_type) {
        state.activeModule = created.doc_type;
        updateModuleUI();
      }
      await loadOrders(created.id);
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  // 거래선 코드 <-> 업체명 양방향 자동 연동
  const KNOWN_COMPANIES = [
    { code: "11865", name: "에이엠에스 주식회사", keywords: ["에이엠에스"], factory: "2공장" },
    { code: "12675", name: "(주)지성큐앤텍", keywords: ["지성큐앤텍", "지성큐엔텍"], factory: "2공장" },
    { code: "10640", name: "주식회사 금아하이드파워", keywords: ["금아"], factory: "2공장" },
    { code: "10956", name: "SMS테크", keywords: ["sms"], factory: "2공장" },
    { code: "10372", name: "(주)시공사", keywords: ["시공사"], factory: "2공장" },
    { code: "", name: "두산중공업 주식회사", keywords: ["두산"], factory: "1공장" },
    { code: "", name: "부라다워너 유한책임회사", keywords: ["부라다워너"], factory: "1공장" },
  ];
  function bindCompanyCodeSync(codeEl, nameEl, factoryEl) {
    if (!codeEl || !nameEl) return;
    codeEl.addEventListener("input", () => {
      const code = codeEl.value.trim();
      const found = KNOWN_COMPANIES.find((c) => c.code && c.code === code);
      if (found) {
        nameEl.value = found.name;
        if (factoryEl) factoryEl.value = found.factory;
      }
    });
    nameEl.addEventListener("input", () => {
      const val = nameEl.value.trim().toLowerCase();
      const found = KNOWN_COMPANIES.find((c) => c.keywords.some((k) => val.includes(k)));
      if (found) {
        if (found.code && !codeEl.value.trim()) codeEl.value = found.code;
        if (factoryEl) factoryEl.value = found.factory;
      }
    });
  }
  bindCompanyCodeSync(els.aiCompanyCode, els.aiCompanyName, els.aiFactory);
  bindCompanyCodeSync(els.editCompanyCode, els.editCompanyName, els.editFactory);

  // 상세 헤더 편집
  [
    els.editFactory,
    els.editCompanyCode,
    els.editCompanyName,
    els.editDocDate,
    els.editMemo,
    els.editSpecialNote,
  ].forEach((el) => {
    el.addEventListener("input", () => {
      state.dirty = true;
    });
  });
  els.editRequestDate.addEventListener("change", () => {
    state.dirty = true;
    renderItemsTable();
  });

  // 상세 버튼
  els.btnAddRow.addEventListener("click", () => {
    if (!state.selectedOrder || state.selectedOrder.status === "확정") return;
    state.selectedOrder.items.push({
      seq: state.selectedOrder.items.length + 1,
      request_date: els.editRequestDate.value || state.selectedOrder.request_date,
      part_no: "",
      part_name: "",
      spec: "",
      process_name: "",
      material: "",
      qty: 1,
      unit_price: 0,
      amount: 0,
      remark: "",
    });
    state.dirty = true;
    renderItemsTable();
  });

  els.btnSaveOrder.addEventListener("click", async () => {
    try {
      await saveCurrentOrder(false);
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  els.btnConfirmOrder.addEventListener("click", async () => {
    try {
      await setConfirmation(true);
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  els.btnUnconfirmOrder.addEventListener("click", async () => {
    try {
      await setConfirmation(false);
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  // [작업지시서 생성] 버튼 클릭: 확정된 수주 전표에 작지번호 발급 및 인쇄창 오픈
  els.btnWorkOrderCreate.addEventListener("click", async () => {
    if (!state.selectedOrder) return;
    const order = state.selectedOrder;
    if (order.doc_type !== "수주서") {
      showToast("작업지시서는 수주 전표에서만 생성할 수 있습니다.", "warn");
      return;
    }

    // 이미 작지번호가 발급된 경우 바로 인쇄 미리보기
    if ((order.work_order_no || "").trim()) {
      openWorkOrderPrintModal(order);
      return;
    }

    // 미확정 전표인 경우 확정 확인
    if (order.status !== "확정") {
      const ok = confirm("작업지시서 번호를 발급하려면 전표를 먼저 확정해야 합니다.\n지금 전표를 확정하고 작지번호를 발급하시겠습니까?");
      if (!ok) return;
      try {
        const cRes = await fetch(`/api/orders/${order.id}/confirm`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ confirmed: true }),
        });
        if (!cRes.ok) throw new Error("전표 확정 실패");
        state.selectedOrder = await cRes.json();
      } catch (err) {
        showToast(err.message, "error");
        return;
      }
    }

    try {
      const res = await fetch(`/api/orders/${state.selectedOrder.id}/work-order`, { method: "POST" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || "작업지시서 번호 발급에 실패했습니다.");
      }
      const updated = await res.json();
      state.selectedOrder = updated;
      const idx = state.orders.findIndex((o) => o.id === updated.id);
      if (idx !== -1) state.orders[idx] = updated;
      renderOrderTable();
      renderDetail();
      showToast(`작업지시서 번호 [${updated.work_order_no}] 발급 완료!`, "success");
      openWorkOrderPrintModal(updated);
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  // [작지 인쇄 (바코드)] 버튼 클릭
  if (els.btnPrintWorkOrder) {
    els.btnPrintWorkOrder.addEventListener("click", () => {
      if (!state.selectedOrder) return;
      openWorkOrderPrintModal(state.selectedOrder);
    });
  }

  if (els.btnCloseWorkOrderPrint) {
    els.btnCloseWorkOrderPrint.addEventListener("click", () => {
      els.workOrderPrintModal.classList.add("hidden");
    });
  }

  if (els.btnDoPrintWorkOrder) {
    els.btnDoPrintWorkOrder.addEventListener("click", () => {
      const sheetHtml = els.workOrderPrintSheet ? els.workOrderPrintSheet.innerHTML : "";
      if (!sheetHtml) return;
      const printWin = window.open("", "_blank", "width=900,height=1100");
      if (!printWin) {
        window.print();
        return;
      }
      printWin.document.write(`<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8" />
<title>작업지시서전표 인쇄</title>
<style>
  @page { size: A4 portrait; margin: 10mm 12mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    background: #fff;
    color: #000;
    font-family: "Gulim", "굴림", "Malgun Gothic", "맑은 고딕", sans-serif;
    font-size: 11px;
    line-height: 1.35;
  }
  .wo-page { display: flex; flex-direction: column; min-height: 270mm; }
  .wo-header-row { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 12px; }
  .wo-company-name { font-size: 13px; font-weight: bold; width: 140px; }
  .wo-title-box { flex: 1; text-align: center; }
  .wo-main-title { display: inline-block; font-size: 25px; font-weight: 900; letter-spacing: 4px; margin: 0; border-bottom: 2px solid #000; padding-bottom: 2px; }
  .wo-barcode-box { width: 210px; text-align: right; display: flex; flex-direction: column; align-items: flex-end; }
  .wo-barcode-box svg { display: block; }
  .wo-meta-row { display: flex; justify-content: space-between; gap: 14px; margin-bottom: 8px; }
  .wo-meta-table { border-collapse: collapse; font-size: 11px; }
  .wo-meta-left { width: 245px; }
  .wo-meta-right { flex: 1; }
  .wo-meta-table th, .wo-meta-table td { border: 1px solid #000; padding: 4px 6px; height: 24px; white-space: nowrap; }
  .wo-meta-table th { background: #f0f0f0; font-weight: bold; text-align: center; width: 68px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .wo-grid-table { width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 11px; table-layout: fixed; }
  .wo-grid-table th, .wo-grid-table td { border: 1px solid #000; padding: 4px 5px; vertical-align: middle; }
  .wo-grid-table th { background: #f0f0f0; font-weight: bold; text-align: center; height: 26px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .wo-grid-table td { height: 32px; word-break: keep-all; overflow-wrap: break-word; }
  .wo-grid-table td.text-center { text-align: center; }
  .wo-grid-table td.text-right { text-align: right; }
  .wo-sign-row { display: flex; justify-content: space-around; border-top: 1px solid #000; padding-top: 14px; margin-top: auto; margin-bottom: 10px; }
  .wo-sign-box { display: flex; align-items: center; gap: 30px; font-size: 12px; font-weight: bold; }
  .wo-footer-row { display: flex; justify-content: space-between; font-size: 10px; color: #333; padding-top: 4px; }
</style>
</head>
<body>
${sheetHtml}
<script>
  window.onload = function() {
    setTimeout(function() { window.print(); }, 150);
  };
<\/script>
</body>
</html>`);
      printWin.document.close();
    });
  }

  els.btnExportExcel.addEventListener("click", () => {
    if (!state.selectedOrder) return;
    if (state.dirty) {
      showToast("저장하지 않은 변경사항이 있습니다. 먼저 [저장] 후 다운로드해 주세요.", "warn");
      return;
    }
    window.location.href = `/api/orders/${state.selectedOrder.id}/export`;
  });

  els.btnDeleteOrder.addEventListener("click", async () => {
    try {
      await deleteCurrentOrder();
    } catch (err) {
      showToast(err.message, "error");
    }
  });
}

// ==================== 작업지시서 Code 39 바코드 및 A4 인쇄 ====================
const CODE39_PATTERNS = {
  "0": "bwbwbwBwb", "1": "BwbwbWbwb", "2": "bwBwbWbwb", "3": "BwBwbWbwb",
  "4": "bwbwBWbwb", "5": "BwbwBWbwb", "6": "bwBwBWbwb", "7": "bwbwbWBwb",
  "8": "BwbwbWBwb", "9": "bwBwbWBwb", "A": "BwbwbwbWB", "B": "bwBwbwbWB",
  "C": "BwBwbwbWB", "D": "bwbwBwbWB", "E": "BwbwBwbWB", "F": "bwBwBwbWB",
  "G": "bwbwbwBWB", "H": "BwbwbwBWB", "I": "bwBwbwBWB", "J": "bwbwBwBWB",
  "K": "BwbwbwbwB", "L": "bwBwbwbwB", "M": "BwBwbwbwB", "N": "bwbwBwbwB",
  "O": "BwbwBwbwB", "P": "bwBwBwbwB", "Q": "bwbwbwBwB", "R": "BwbwbwBwB",
  "S": "bwBwbwBwB", "T": "bwbwBwBwB", "U": "BWbwbwbwb", "V": "bWBwbwbwb",
  "W": "BWBwbwbwb", "X": "bWbwBwbwb", "Y": "BWbwBwbwb", "Z": "bWBwBwbwb",
  "-": "bWbwbwBwb", ".": "BWbwbwBwb", " ": "bWBwbwBwb", "$": "bWbWbWbwb",
  "/": "bWbWbwbWb", "+": "bWbwbWbWb", "%": "bwbWbWbWb", "*": "bWbwBwBwb"
};

function generateCode39Svg(text, height = 46) {
  const clean = String(text || "").trim().toUpperCase();
  const raw = `*${clean}*`;
  const narrow = 1.6;
  const wide = 3.8;
  let x = 6;
  const rects = [];

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    const pattern = CODE39_PATTERNS[ch] || CODE39_PATTERNS["-"];
    let isBar = true;
    for (let p = 0; p < pattern.length; p++) {
      const w = (pattern[p] === "B" || pattern[p] === "W") ? wide : narrow;
      if (isBar) {
        rects.push(`<rect x="${x.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="${height}" fill="#000" />`);
      }
      x += w;
      isBar = !isBar;
    }
    x += narrow; // 문자 간 갭
  }

  const totalW = Math.ceil(x + 6);
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${height + 15}" width="${totalW}" height="${height + 15}">
      ${rects.join("")}
      <text x="${(totalW / 2).toFixed(1)}" y="${height + 12}" text-anchor="middle" font-family="'Courier New', monospace" font-size="11" font-weight="bold" fill="#000">*${escapeHtml(clean)}*</text>
    </svg>
  `;
}

function openWorkOrderPrintModal(order) {
  if (!order || !els.workOrderPrintModal || !els.workOrderPrintSheet) return;

  const woNo = (order.work_order_no || "").trim() || order.order_no;
  const barcodeSvg = generateCode39Svg(woNo, 46);
  const now = new Date();
  const printTimestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${now.getHours() < 12 ? "오전" : "오후"} ${String(now.getHours() % 12 || 12).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

  const items = order.items || [];
  const minRows = Math.max(10, items.length);
  const rowsHtml = [];

  for (let i = 0; i < minRows; i++) {
    if (i < items.length) {
      const it = items[i];
      const partDisplay = it.part_no ? `${it.part_name || ""}/${it.part_no}` : (it.part_name || "");
      const certDisplay = it.remark && (it.remark.includes("성적서 요청") || it.remark.includes("성적서:유")) ? "유" : "무";
      const cleanRemark = (it.remark || "")
        .split("/")
        .map((s) => s.trim())
        .filter((s) => s && s !== "단가 확인 필요")
        .join(", ");
      rowsHtml.push(`
        <tr>
          <td class="text-center">${i + 1}</td>
          <td class="text-center">${escapeHtml(it.process_name || order.memo || "")}</td>
          <td>${escapeHtml(it.spec || "")}</td>
          <td>${escapeHtml(partDisplay)}</td>
          <td class="text-center"></td>
          <td class="text-right">${formatCurrency(it.qty)}</td>
          <td class="text-center">${escapeHtml(it.material || "")}</td>
          <td class="text-center">${certDisplay}</td>
          <td>${escapeHtml(cleanRemark || order.special_note || "")}</td>
        </tr>
      `);
    } else {
      rowsHtml.push(`
        <tr class="empty-row">
          <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
        </tr>
      `);
    }
  }

  els.workOrderPrintSheet.innerHTML = `
    <div class="wo-page">
      <div class="wo-header-row">
        <div class="wo-company-name">(주)동진금속</div>
        <div class="wo-title-box">
          <h1 class="wo-main-title">작업지시서전표</h1>
        </div>
        <div class="wo-barcode-box">
          ${barcodeSvg}
        </div>
      </div>

      <div class="wo-meta-row">
        <table class="wo-meta-table wo-meta-left">
          <tbody>
            <tr>
              <th>수주번호</th>
              <td><strong>${escapeHtml(order.order_no)}</strong></td>
            </tr>
            <tr>
              <th>담당자</th>
              <td>이진표 (${escapeHtml(order.factory || "2공장")})</td>
            </tr>
          </tbody>
        </table>

        <table class="wo-meta-table wo-meta-right">
          <tbody>
            <tr>
              <th>납품처</th>
              <td colspan="3"><strong>${order.company_code ? `[${escapeHtml(order.company_code)}] ` : ""}${escapeHtml(order.company_name)}</strong></td>
            </tr>
            <tr>
              <th>납기일</th>
              <td><strong>${escapeHtml(order.request_date)}</strong></td>
              <th>생산의뢰일</th>
              <td>${escapeHtml(order.doc_date || todayStr())}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <table class="wo-grid-table">
        <thead>
          <tr>
            <th style="width: 34px;">순번</th>
            <th style="width: 72px;">공정</th>
            <th style="width: 165px;">규격명</th>
            <th style="width: 165px;">품목명</th>
            <th style="width: 36px;">지그</th>
            <th style="width: 44px;">수량</th>
            <th style="width: 52px;">재질</th>
            <th style="width: 46px;">성적서<br/>유/무</th>
            <th style="width: 115px;">특기사항</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml.join("")}
        </tbody>
      </table>

      <div class="wo-sign-row">
        <div class="wo-sign-box">
          <span>[생산담당자]:</span>
          <span class="wo-sign-circle">(인)</span>
        </div>
        <div class="wo-sign-box">
          <span>[수입검사]:</span>
          <span class="wo-sign-circle">(인)</span>
        </div>
        <div class="wo-sign-box">
          <span>[출하검사]:</span>
          <span class="wo-sign-circle">(인)</span>
        </div>
      </div>

      <div class="wo-footer-row">
        <span class="wo-print-time">일자 : ${escapeHtml(printTimestamp)}</span>
        <span class="wo-page-num">page : 1 / 1</span>
      </div>
    </div>
  `;

  els.workOrderPrintModal.classList.remove("hidden");
}

// ==================== 초기화 ====================
(async function init() {
  initTheme();
  els.aiDocDate.value = todayStr();
  bindEvents();
  updateModuleUI();
  await loadSettings();
  await loadOrders();
})();

// ==================== 피클 v10 X-ERP 셸(사이드바 · MDI 탭 · 메인 포털) ====================
(function initXerpShell() {
  const portalView = document.getElementById("portalView");
  const erpMain = document.getElementById("erpWorkspaceMain");
  const mdiPortal = document.getElementById("mdiTabPortal");
  const mdiOrder = document.getElementById("mdiTabOrder");
  const mdiQuote = document.getElementById("mdiTabQuote");
  const sidePortal = document.getElementById("sideMenuPortal");
  const sideOrder = document.getElementById("sideMenuOrder");
  const sideQuote = document.getElementById("sideMenuQuote");

  function syncPortalKpi() {
    const oc = document.getElementById("portalOrderCount");
    const uc = document.getElementById("portalUnconfirmedCount");
    const wc = document.getElementById("portalWoCount");
    if (!oc || !Array.isArray(state.orders)) return;
    oc.textContent = state.orders.length;
    uc.textContent = state.orders.filter((o) => o.status !== "확정").length;
    wc.textContent = state.orders.filter((o) => !!o.work_order_no).length;
  }

  function setShellView(mode) {
    [mdiPortal, mdiOrder, mdiQuote].forEach((b) => b && b.classList.remove("active"));
    [sidePortal, sideOrder, sideQuote].forEach((b) => b && b.classList.remove("active"));
    if (mode === "portal") {
      syncPortalKpi();
      portalView && portalView.classList.remove("hidden");
      erpMain && erpMain.classList.add("hidden");
      mdiPortal && mdiPortal.classList.add("active");
      sidePortal && sidePortal.classList.add("active");
    } else {
      portalView && portalView.classList.add("hidden");
      erpMain && erpMain.classList.remove("hidden");
      if (mode === "quote") {
        mdiQuote && mdiQuote.classList.add("active");
        sideQuote && sideQuote.classList.add("active");
        document.getElementById("tabQuoteManage")?.click();
      } else {
        mdiOrder && mdiOrder.classList.add("active");
        sideOrder && sideOrder.classList.add("active");
        document.getElementById("tabOrderStatus")?.click();
      }
    }
  }

  mdiPortal?.addEventListener("click", () => setShellView("portal"));
  sidePortal?.addEventListener("click", () => setShellView("portal"));
  mdiOrder?.addEventListener("click", () => setShellView("order"));
  sideOrder?.addEventListener("click", () => setShellView("order"));
  mdiQuote?.addEventListener("click", () => setShellView("quote"));
  sideQuote?.addEventListener("click", () => setShellView("quote"));

  document.querySelectorAll(".xerp-side-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".xerp-side-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  const origRender = window.renderOrderTable;
  if (typeof origRender === "function") {
    window.renderOrderTable = function () {
      origRender.apply(this, arguments);
      syncPortalKpi();
    };
  }
})();
