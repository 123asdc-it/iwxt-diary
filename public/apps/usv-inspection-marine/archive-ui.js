// 原始数据按试验分组：青岛八月湖泊试验回放 / 汕尾马宫港试验
const experiments = [
  { id: "qd", name: "青岛八月湖泊试验回放" },
  { id: "sw", name: "汕尾马宫港试验" },
];

const files = [
  {
    exp: "qd",
    name: "船载试验回放",
    ext: "MP4",
    type: "video",
    size: "5.6 MB",
    url: "assets/trial-replay.mp4",
    thumb: "assets/trial-frame.jpg",
    icon: "play",
  },
  {
    exp: "qd",
    name: "船载影像截帧",
    ext: "JPG",
    type: "image",
    size: "39 KB",
    url: "assets/trial-frame.jpg",
    thumb: "assets/trial-frame.jpg",
    icon: "camera",
  },
  {
    exp: "sw",
    name: "SFM 抽样点云素材",
    ext: "PLY",
    type: "cloud",
    size: "3.1 MB",
    url: "assets/shoreline-sfm-web.ply",
    icon: "model",
  },
  {
    exp: "sw",
    name: "已有巡检报告素材",
    ext: "PDF",
    type: "document",
    size: "159 KB",
    url: "assets/existing-report.pdf",
    icon: "report",
  },
];

function fileCard(f) {
  return `<article class="panel file-card"><div class="file-thumb">${
    f.thumb
      ? `<img src="${f.thumb}" alt="${f.name}缩略图">`
      : icon(f.icon)
  }<span class="file-type">${f.ext}</span></div><div class="file-detail"><h3>${f.name}</h3><p>${f.size}</p><div class="file-actions"><button class="button small" data-preview="${f.i}">${icon("eye")}查看</button><a class="button small" href="${f.url}" download>${icon("download")}下载</a></div></div></article>`;
}

function data() {
  return (
    heading("", "原始数据", "") +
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
            `<section class="archive-group"><h2>${e.name}</h2><div class="file-grid">${e.items.map(fileCard).join("")}</div></section>`,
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
