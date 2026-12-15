// 가짜 샘플 데이터 전용 Mock API (실제 회사/거래처 정보 없음)
(function () {
  const sampleOrders = [
    {
      id: 1,
      order_no: "SO-20261215-001",
      doc_type: "수주서",
      factory: "2공장",
      company_code: "10001",
      company_name: "테스트업체 A",
      doc_date: "2026-12-15",
      request_date: "2026-12-18",
      work_order_no: "",
      memo: "아노다이징, 도장",
      special_note: "LINE-01",
      status: "미확정",
      source_type: "ai",
      source_filename: "sample_order_A.pdf",
      item_count: 4,
      total_amount: 420000,
      items: [
        { seq: 1, request_date: "2026-12-18", part_no: "SMP-1001", part_name: "알루미늄 브라켓 상판", spec: "AL6061 / T3.0", process_name: "아노다이징(흑색)", material: "AL6061", qty: 10, unit_price: 12000, amount: 120000, remark: "LINE-01" },
        { seq: 2, request_date: "2026-12-18", part_no: "SMP-1002", part_name: "측면 커버 플레이트", spec: "AL5052 / T2.0", process_name: "도장", material: "AL5052", qty: 20, unit_price: 8500, amount: 170000, remark: "마스킹 포함" },
        { seq: 3, request_date: "2026-12-18", part_no: "SMP-1003", part_name: "고정용 샤프트 핀", spec: "SUS304 / Ø12", process_name: "부동태", material: "SUS304", qty: 50, unit_price: 1600, amount: 80000, remark: "LINE-01" },
        { seq: 4, request_date: "2026-12-18", part_no: "SMP-1004", part_name: "하우징 베이스", spec: "SS400 / 120x80", process_name: "인산염피막(소)", material: "SS400", qty: 10, unit_price: 5000, amount: 50000, remark: "" }
      ]
    },
    {
      id: 2,
      order_no: "SO-20261215-002",
      doc_type: "수주서",
      factory: "2공장",
      company_code: "10002",
      company_name: "테스트업체 B",
      doc_date: "2026-12-15",
      request_date: "2026-12-19",
      work_order_no: "20261215-012",
      memo: "크로메이트",
      special_note: "LINE-03",
      status: "확정",
      source_type: "manual",
      source_filename: "",
      item_count: 2,
      total_amount: 195000,
      items: [
        { seq: 1, request_date: "2026-12-19", part_no: "SMP-2001", part_name: "연결 플랜지", spec: "AL6061 / Ø45", process_name: "크로메이트", material: "AL6061", qty: 15, unit_price: 9000, amount: 135000, remark: "LINE-03" },
        { seq: 2, request_date: "2026-12-19", part_no: "SMP-2002", part_name: "보조 가이드", spec: "AL6061 / T5.0", process_name: "크로메이트", material: "AL6061", qty: 10, unit_price: 6000, amount: 60000, remark: "" }
      ]
    }
  ];

  const origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    if (!url.startsWith("/api/")) return origFetch(input, init);
    const jsonResp = (data, status = 200) =>
      new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });

    if (url.startsWith("/api/settings")) {
      return jsonResp({ configured: true, masked_key: "PREVIEW...MOCK", model: "gemini-3.5-flash-lite", available_models: ["gemini-3.5-flash-lite", "gemini-2.5-flash"] });
    }
    if (url.startsWith("/api/rules")) {
      return jsonResp({ content: "# 샘플 업무 매뉴얼 (미리보기 전용)" });
    }
    if (url.startsWith("/api/orders/")) {
      const m = url.match(/\/api\/orders\/(\d+)/);
      const id = m ? Number(m[1]) : 1;
      const found = sampleOrders.find((o) => o.id === id) || sampleOrders[0];
      return jsonResp(found);
    }
    if (url.startsWith("/api/orders")) {
      const sp = new URLSearchParams(url.split("?")[1] || "");
      const docType = sp.get("doc_type");
      const list = sampleOrders.filter((o) => !docType || o.doc_type === docType);
      return jsonResp(list);
    }
    return jsonResp({ ok: true });
  };
})();
