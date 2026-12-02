// 原始数据按试验分组：青岛八月湖泊试验回放 / 汕尾马宫港试验
const experiments = [
  {
    id: "qd",
    name: "青岛八月湖泊试验回放",
    meta: "2026.08.03 · 湖区定速与自主巡航",
    desc: "八月青岛湖区试验的船载回放与影像截帧，视频与截帧来自同一次回放，用于说明航速、航迹与异常定位的原始依据。",
  },
  {
    id: "sw",
    name: "汕尾马宫港试验",
    meta: "岸段重建素材",
    desc: "汕尾马宫港岸段的 SFM 抽样点云与已有巡检报告，作为三维重建与固定报告的原始素材；点云场景与实际拍摄位置的对应关系仍待核对。",
  },
];

const files = [
  {
    exp: "qd",
    name: "船载试验回放",
    ext: "MP4",
    type: "video",
    size: "约 24 秒",
    source: "2026.08.03 · 青岛湖区试验回放",
    url: "assets/trial-replay.mp4",
    thumb: "assets/trial-frame.jpg",
    icon: "play",
  },
  {
    exp: "qd",
    name: "船载影像截帧",
    ext: "JPG",
    type: "image",
    size: "960 × 600",
    source: "从上述试验回放截取",
    url: "assets/trial-frame.jpg",
    thumb: "assets/trial-frame.jpg",
    icon: "camera",
  },
  {
    exp: "sw",
    name: "SFM 抽样点云素材",
    ext: "PLY",
    type: "cloud",
    size: "约 3.1 MB",
    source: "汕尾马宫港岸段 · 场景待核对",
    url: "assets/shoreline-sfm-web.ply",
    icon: "model",
  },
  {
    exp: "sw",
    name: "已有巡检报告素材",
    ext: "PDF",
    type: "document",
    size: "原工程文档",
    source: "汕尾马宫港试验 · 独立素材，与示例报告分开",
    url: "assets/existing-report.pdf",
    icon: "report",
  },
];

function fileCard(f) {
  return `<article class="panel file-card"><div class="file-thumb">${
    f.thumb
      ? `<img src="${f.thumb}" alt="${f.name}缩略图">`
      : icon(f.icon)
  }<span class="file-type">${f.ext}</span></div><div class="file-detail"><h3>${f.name}</h3><p>${f.source}<br>${f.size}</p><div class="file-actions"><button class="button small" data-preview="${f.i}">${icon("eye")}查看</button><a class="button small" href="${f.url}" download>${icon("download")}下载</a></div></div></article>`;
}

function data() {
  return (
    heading(
      "DATA ARCHIVE / 04",
      "原始数据",
      "两次试验的原始材料，按试验分别归档。",
      "",
    ) +
    `<div class="file-filters"><div class="tabs" aria-label="文件类型筛选">${[
      ["all", "全部素材"],
      ["video", "视频"],
      ["image", "图片"],
      ["cloud", "点云"],
      ["document", "文档"],
    ]
      .map(
        ([id, text]) =>
          `<button class="tab ${id === filter ? "active" : ""}" data-filter="${id}">${text}</button>`,
      )
      .join(
        "",
      )}</div><label class="search">${icon("search")}<input id="fileSearch" type="search" placeholder="搜索素材名称…" aria-label="搜索素材名称" value=""></label></div><div id="fileGrid"></div>`
  );
}

function renderFiles() {
  const all = files.map((f, i) => ({ ...f, i }));
  const match = (f) =>
    (filter === "all" || f.type === filter) &&
    f.name.toLowerCase().includes(query.toLowerCase());
  const groups = experiments
    .map((e) => ({ ...e, items: all.filter((f) => f.exp === e.id && match(f)) }))
    .filter((e) => e.items.length);
  $("#fileGrid").innerHTML = groups.length
    ? groups
        .map(
          (e) =>
            `<section class="archive-group"><div class="archive-group-head"><h2>${e.name}</h2><span class="pill muted">${e.meta} · ${e.items.length} 份素材</span></div><p class="archive-desc">${e.desc}</p><div class="file-grid">${e.items.map(fileCard).join("")}</div></section>`,
        )
        .join("")
    : '<div class="empty">没有找到匹配的素材，试试其他名称或分类。</div>';
  $$("[data-preview]").forEach(
    (b) => (b.onclick = () => previewFile(Number(b.dataset.preview))),
  );
}

function dialog(title, content) {
  $("#dialogTitle").textContent = title;
  $("#dialogBody").innerHTML = content;
  $("#previewDialog").showModal();
}

function previewFile(i) {
  const f = files[i];
  if (f.type === "cloud") {
    pendingCloudMode = "raw";
    navigate("model");
    return;
  }
  dialog(
    f.name,
    f.type === "video"
      ? `<video src="${f.url}" controls autoplay muted playsinline></video>`
      : f.type === "image"
        ? `<img src="${f.url}" alt="${f.name}">`
        : `<iframe title="已有报告 PDF" src="${f.url}"></iframe>`,
  );
}

$("#closeDialog").onclick = () => $("#previewDialog").close();
$("#previewDialog").addEventListener("close", () =>
  $("#dialogBody").replaceChildren(),
);
$("#previewDialog").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    e.currentTarget.close();
});
