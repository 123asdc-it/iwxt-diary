// The book IDs and zero-based question indices are the same as in the original reader.
// One letter per question, in printed order. The source books are never reordered.
;(() => {
  'use strict'
  if (typeof questions !== 'function') return
  const labels = {"S": "选择题", "M": "多选题", "F": "填空题", "J": "判断题", "B": "辨析题", "A": "简答题", "H": "符号化题", "C": "计算题", "X": "作图题", "P": "证明题", "D": "算法设计题", "G": "综合应用题", "L": "论述题", "R": "材料分析题"}
  const types = {
  "v0628a5f3e78f7d5a": "SSSSSFFFFFCCCCCC",
  "v8efb1fcba260b699": "FFFFFSSSSSCCCCCC",
  "v611c2f262d145dc8": "SSSSSSFFFFFFCCCCCC",
  "v852070c113b46d7a": "SSSSSFFFFFCCCCCCC",
  "vdb8d4bca93a8d196": "SSJMMASAMJSAMSJSSJCCCCCCCCCCCCC",
  "v806e9872a82d9276": "SSSSSSFFFFFFCCCCCCCP",
  "veb247776f0e7c3fc": "FFFFFSSSSSCCCCCCCC",
  "v2832a484cf6d263d": "SSSSSSSSSSCCGCCGG",
  "vbae2164c17078088": "SSSSSSSSSSSSSSSFFFFFFFFFFFFACCGG",
  "v921f094dcd1708be": "SSSSSSSSSSSSSSSSSSSSSSFFFFFFFFFAAAACCCGG",
  "v8f53de4eefce0b69": "FFFFFFSSSSSSSSSSCCCAAAGG",
  "v0fc8666d99fc3d21": "CCAAAAXXG",
  "v71822cdf763ff395": "SSSSSSSSSSSSMSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFCCCXCCCGCCCCCC",
  "vf0e9df0462d962f3": "SMSMSFFFFFCAAAXD",
  "vcf0ea77d0a14ff80": "XXXCDDDD",
  "vab9af8a569e2a6b0": "SSSSSSSSSSSSSSSSSSSSGXXXGGDDD",
  "v6209d5b059a5c4cf": "JJJJJJJJJJJJJJJJJJGGGGGGGGG",
  "v7368154ba7189796": "SSSSSSSSSSFFFFFFFFFFFFGXGXAAFD",
  "v5af20793c39c48db": "SSSSSSSSFFFFFFFFGGGGGGDD",
  "v6286e7d04b445776": "SSSSSSSSSSFFFFFFFFFFFFFFXGGDD",
  "ve6b714a8472a58e4": "SSSSSSSSSSFFFFFFFFFFFFFFXGXDDD",
  "vc8eebacff84a3ce1": "SSSSSSSSSSFFFFFFFFFFGGGGDD",
  "va5ba7537bf454c88": "SSSSSSSSSSSSSSSJJJJJJJJJJFFFFFFFFFFDDD",
  "v525d450b57ec4f49": "SSSSSSSSSSJJJJJJJJJJFFFFFFFFFFDDD",
  "v08dc2830f65f185a": "SSSSSSSSSSJJJJJJJJJJFFFFFFFFFFDD",
  "vc8492c6bdf3b65fa": "SSSSSSSSSSSSSSSFFFFFFFFFFJJJJJJJJJJDDD",
  "v383ff1bf0938d04b": "SSSSSSSSSSSSFFFFFFFFFFFFFFDDD",
  "v1e65b0485337e276": "FFFFFFFFFFSSSSSSSSSSCCCPPP",
  "vb52e5730e78f2828": "FFFFFFFFFFSSSSSSSSSSPCXPPP",
  "v45b9a9fcf2fd3be2": "SSSSSSSSSSSSSSSFFFFFFFFFFCPXPCP",
  "v05e2bbb36cf540ed": "SSSSSSSSSSSSSSSFFFFFFFFGCCCPCCG",
  "vacab27f8f77b11b1": "SSSSSSSSSSSSSSSFFFFFFFFFFXCCCCCPPPGG",
  "vaa0f2be0bd69ca7c": "SSSSSSSSSSSSSSSFFFFFFFFFFCXCXPPPPG",
  "v4b29b876f6dbc117": "SSSSSSSSSSSSSSSFFFFFFFFFFCCCXCXXPPP",
  "v139dbfa3673fadb9": "SSSSSSSSSSSSFFFFFFFFFFCCXCXPPPPG",
  "vf18cac1cf937e6e9": "FFFFFSMSMSSMMMSJJJCCHH",
  "ve1d8666dee873d33": "SSSSSSSSSSSSSSSFFFFFFFFFFCCCCCCPPPHG",
  "vcd49e43ac58f4e1e": "CCCCCCCJPP",
  "v7602e7cbec6d6478": "SSSSSSSSSSFFFFFFFFPXXGPX",
  "vda746feec5247abf": "CCXCCPPPP",
  "v4f985b84cc0dcaa9": "SSSSSSSSSSFFFFFFFFCCCHHPP",
  "vd7aa348a1276c7f4": "SSSSSSFFFFJJJJJJCPCCC",
  "v847b428ef8294108": "AAAAAFFFFFJJJJJSSSSSCCCC",
  "v6c5fe4f6f263072e": "SSSSSSSSSSJJJJJJJJJJFFFFFFFCCCC",
  "va51060b38e87c0df": "SSSSSSSSSSSSSSSFFFFFFCCC",
  "vea510ca4299c07de": "AAAAAFFFFFJJJJJSSSSSCCCC",
  "vb9257ba2b6e90f9a": "SSSSSFFFFFAAACCCG",
  "v836fcb9d1dfd3f09": "FFFFFFFFFFFFCCCC",
  "v40c1a3fa5c9f612a": "SSSSSSSSSSJJJJJJJJJJFFFFFFFFFCCCC",
  "vc4f1f612985bb7c6": "FFFFFFFFFFFFFFFCCCCCC",
  "vce06f5581fb6852f": "SSSSSSSSSSFFFFFFFFFFCCCC",
  "v4e210876258ed8fb": "FFFFFFFFFFFFFFFFCCCCCC",
  "v3054357f9acb907c": "SSSSSMMMMMFFFFFCCCC",
  "v63d0d36800b281ba": "SSSSSSSSSSJJJJJJJJJJJFFFFFFCCCC",
  "v1d45bd4bf3e7a889": "FFFFFFFFFFFFFFFFCCCCCC",
  "v08d9cf658090f097": "SSSSSSSSSSSSSSSFFFFFGCCC",
  "v77134f761dfe51d6": "CC",
  "va9189d4b313af158": "SSSSSSSSFFFFFFFFPCCC",
  "vcbf508d8a2a62be7": "SSSSSFFFFFFFCC",
  "vd4c37ced7f847215": "JJJJJJJJJJSSSSSSSSSSSSSSSFFFFFCCCP",
  "v842da5d8c65447bd": "JJJJJSSSSSSSSSSSSSSSFFFFFCCCP",
  "v75c2c9f826c1dc6f": "JJJJJSSSSSSSSSSSSSSSFFFFFCCC",
  "ve5d8b941bf10b0c7": "SSSSSFFFFFFCCCC",
  "v3d8a5f7ad9b4cc66": "JJJJJSSSSSSSSSSSSSSSFFFFFFFCCC",
  "v4709c2f8449709d7": "SSSSSFFFFFJJJJJJJJJJAACCCCCG",
  "vd328177b83d90bbf": "JJJJJJSSSSSSFFFFFFAAAAACCCC",
  "vad02f9872fe47123": "SSSSSSSSSSFFFFFFFFFFCCCCC",
  "v16f487ea3491cb47": "SSSSSFFFFFFFFFFACCCC",
  "v214bc49e00a29189": "SSSSSFFFFFFFFFFACCCC",
  "vbd2039d3c9ea9c1a": "SSSSSSSSSSFFFFFCCCP",
  "v38dbcd24d21d68ff": "SSSSSSSSSSFFFFFFFFCCCC",
  "v1525b3ac475aa23b": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSMMMMMMMMMMBBAAL",
  "v45af5c5672905ecf": "SSSSSSSSSSSSSSSAAAAARRR",
  "v3f35166c6d8e6c4d": "SSSSSSSSSSSSSSSSSSSSMMMMAAAAALR",
  "ve112500a1ac9a224": "SSSSSSSSSSFFFFFFFFFFLL",
  "v17fd7b88f306f816": "AAAAABBBBLL",
  "vde151245670b6e2d": "SSSSSSSSSSSSSSSSSSSSMMMMMMMMMMAAALR",
  "v7c5609ce7855f79b": "AAAAABBBBLL",
  "v09ae0c4d52421418": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSMMMMMMMMMMAAAAALLR",
  "v07a65c59fa76e69a": "SSSSSMMMMMAALR",
  "v795b0caec2c09312": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSMMMMMMMMMMMMMMMAAAAAALL",
  "v949bacb7b9704ffc": "SSSSSSSSSSSSSSSMMMMMAAAALR",
  "v3f687a88cdb6c071": "SSSSSSSSSSSSSSSSSSSMMMMMMMMMMMMMAAAALL",
  "dm1": "JHHHHHHHCCHHHHCCJAJCCCCJJJPCPC",
  "dm2": "CCJPCCCCCCCCCCJJCCCCPCPPCCGGGGCPCCCP",
  "dm3": "AAAAAJAAPPPPPPPPPPP",
  "dm4": "HHHHHHCACCJCCP",
  "dm5": "CCCPCAAHHCACHPPPPPPPPPPPP",
  "dm6": "HCCHJJCCCCCCCCXHCCJCCCCCCCPCJPPPPPPPPPPPPPPPPCCCCC",
  "dm7": "CCPPPCCCCCCCCCCCCPPPCXCPCCPPPPCJXJCPCPPPPPXCCXCPPG",
  "dm8": "CCCJJJCACJJPCCCCCCJJJCCCPPCPPPPPPPAACCP",
  "dm9": "CCCJJCCJJCCCAJCCJPP",
  "dm10": "CJPPPPCCCCCPPPPPPPPJPPXPJPPCCPCPPJCPPP",
  "dm11": "JJXPPPCPCAPJCPCCPCP",
  "dm12": "CCCCCCCCCCCCCCCPCCPCPPCCCCCCC",
  "dm13": "PCPPCCCCGPGCGCGCCCPCCCCGCCPCCCPCCG",
  "dm14": "XCCCCPCCXPPCCJJXXPPCCCCPXXCCPPCCPPPCCCPCPPJCCCXCCPPG",
  "dm15": "JJXXCPPCPPCPGPPCPPCCCGG",
  "dm16": "XCXCCCPPPAAAJCCPPPXXCPPCCPPPPPCXXCXPXJCAXC",
  "dm17": "PCCCCPPPCPPPPPPPPCXCCPPPPPC",
  "dm18": "CCCCCCCACAAPPPPPGGGCCPPPCCCXCCPGGGG",
  "dm19": "JCCPCJDPPPCJCCPPCJCCPPPPJCCCCPPCPPCCCJCCCPPPCCPPCCCCC",
  "q": "FHCFJPCCPPCPFCCFCGFCPPAPPPPCJPFHJHACPPJFCPFJJFCPFCPFJPFCCFCPFAPFJJFJPFJPFPCFCCFAPFAPFCCFCCFCCFCCFCCFJAFCAFJJFCCFPCFJCFPCFACFACFCPFJCFCCJPAFPCFPPFAPFPCFFCFFCFFCFFPFFAFFCFFCFFCFFCFFPFFCFFCFFCFFAFFCFFCFFAFFCFFCFFCFFCFFCFFCFFAFFCFFCFFCFFCFFCFFCFFCFFAFFCFFAFFCFFCFFCFFAFFCFFCFFAFFCFFCFFCFFCFFAFFCFFCFFAFFCFFCFFCFFCFFXFFCFFCFFAFFAFFAABABAAAAAAABRABBAABARBAABARABRBAFFBRFACFBCFBRBARABABAAFFCFFDFFDFFDFFDFFGFFGFFDFFCFFDFFDFFAFFGFFDFFDFFCFFDFFAFFDFFGFFGFFGFFGFFAFFGFFGFFDFCGAAAFCAFFGFCGFFGFFGFFGFFGFFAFFGFFGFFGFFGFFGFFGFFAFFGFFGFFGFAGFFGFAGFFGFFFAGFFFAGFFFAGFFAFGFFFAGFFFCGFFFCGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFCGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFAAGFFFAGFFAAGFAFFGFFFAGFFFAGFFFAGFFCAGFFFAGFCFAGFFFAGFFFAGFFJCPHFJHHFFAAGFFFJPFFFAGFFFJGFFFAGFFFAGFFJPGFFFJGFJFAGFFJJGFFFAGFFFAGFFAADFFFAGFFAADFFAADFFAADFFFAGFFFCGFFFAGFFFAGFFFADFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFFFAGFBAARFFAARFFAARFFAARFFAARFFRARFFAARFAAARFFFACFFFACFFAACFCCFFFFCCCCCAFAAFFCFCCCFFCCAACCCDGFDFFFFCCCPCFPPAFFCFCFAFFFCAAAAABAAAABASSSSSSSSSSCCCCCCCCC"
}
  const selected = new Map()
  const style = document.createElement('style')
  style.textContent = [
    '.topics .practice > summary { font-size:1.04em; line-height:1.55; font-weight:500; padding:16px 0 }',
    '.practice > summary .topic-count { display:inline-flex; gap:12px; align-items:center; font:400 17px/1.6 var(--sans); font-variant-numeric:tabular-nums; white-space:nowrap; color:var(--muted) }',
    '.topics .practice[open] > summary { color:var(--accent); font-weight:600 }',
    '.practice > summary .icon { transition:transform .16s ease-out }',
    '.topics .practice > div { padding:0; animation:none }',
    '.topics .practice > div > .exercise:last-child, .topics .ref408 > div:last-child { border-bottom:none; margin-bottom:0 }',
    '.problem .practice-tabs a { display:inline-flex; align-items:center; text-wrap:nowrap }',
    '.practice-tabs .source-count { margin-left:5px }',
    '@media(max-width:620px){.problem .practice-tabs { gap:16px } .practice-tabs .source-count { display:none } .practice > summary .topic-count { gap:6px } }',
    '@media(max-width:365px){.problem .practice-tabs { gap:9px }}',
    '@media(hover:hover){.topics .practice > summary:hover { color:var(--accent); background:var(--tint) }}',
    '@media(prefers-reduced-motion:reduce){.practice > summary .icon { transition:none }}',
    '.problem .by-type { display:flow-root }',
    '.problem .type-section { margin:0; padding:0 }',
    '.problem .type-section[hidden] { display:none }',
    '.problem .type-section>h2 { font-size:22px; margin:26px 0 6px; line-height:36px }',
    '.problem .type-picker { float:right; display:flex; position:relative; align-items:center; margin:22px 0 0; color:var(--accent) }',
    '.type-picker span { font:500 17px/44px var(--sans); padding:0 24px 0 6px }',
    '.type-picker select { position:absolute; inset:0; width:100%; height:100%; opacity:0; font-size:17px; cursor:pointer }',
    '.type-picker:focus-within { outline:2px solid currentColor; outline-offset:2px }',
    '.type-picker:hover span { text-decoration:underline; text-underline-offset:4px }',
    '.type-picker .icon { position:absolute; right:1px; pointer-events:none }',
    '.by-type .exercise { clear:both }',
    '.by-type .ref408 { clear:both }'
  ].join('\n')
  document.head.append(style)

  function typeFor(key) {
    const [id, index] = key[0] === 'q' ? ['q', key.slice(1)] : key.split('_')
    return types[id]?.[index]
  }

  function exam408([title]) {
    const parts = title.match(/(\d{4}).*第\s*(\d+)\s*题/)
    if (!parts) return
    const [, year, number] = parts
    if (+number <= 40) return 'S'
    if (+number === (+year <= 2012 ? 42 : 41) || (+year === 2016 && +number === 43)) return 'D'
    return 'G'
  }

  // Group the already-rendered exercises so that figures, solutions and links stay together.
  function group(root, codes, id, is408) {
    const parent = is408 ? root.querySelector('.ref408') : root
    const rows = [...parent.children].filter(el => is408 || el.matches('.exercise'))
    if (!rows.length || rows.length !== codes.length || codes.some(c => !labels[c])) return
    const buckets = new Map()
    let origin = ''
    rows.forEach((row, i) => {
      if (!is408) {
        const before = row.previousElementSibling
        if (before?.matches('h2')) origin = before.textContent
        const source = row.querySelector('h3')
        if (origin) source.prepend(origin + ' · ')
      }
      if (!buckets.has(codes[i])) buckets.set(codes[i], [])
      buckets.get(codes[i]).push(row)
    })
    const list = document.createElement('div')
    list.className = 'by-type'
    list.dataset.collection = id
    const current = selected.get(id) || ''
    const picker = document.createElement('select')
    picker.setAttribute('aria-label', '按题型筛选')
    picker.append(new Option('全部题型', ''))
    for (const [code, name] of Object.entries(labels)) {
      const items = buckets.get(code)
      if (!items) continue
      const title = code === 'S' && buckets.has('M') ? '单选题' : name
      const section = document.createElement('section')
      section.className = 'type-section'
      section.dataset.type = code
      section.hidden = !!current && current !== code
      const heading = document.createElement('h2')
      heading.textContent = title + '（' + items.length + '）'
      const body = document.createElement('div')
      if (is408) body.className = 'ref408'
      body.append(...items)
      section.append(heading, body)
      list.append(section)
      picker.append(new Option(title, code, current === code, current === code))
    }
    if (buckets.size > 1) {
      const control = document.createElement('label')
      control.className = 'type-picker'
      control.innerHTML = '<span aria-hidden="true">' + (current ? '切换题型' : '全部题型') + '</span>' + I('down', 17)
      control.prepend(picker)
      list.prepend(control)
    }
    root.querySelectorAll(':scope > h2, :scope > .ref408').forEach(node => node.remove())
    root.append(list)
  }

  // Each exercise appears once in this index. The keys refer to the existing banks;
  // a key such as r9_5_0 points to a chapter's 408 reference rather than an exercise.
  const topics = {
    "10/2": {
      "求函数个数": "v1e65b0485337e276_20 v05e2bbb36cf540ed_22 q57 q734 q735 q736 q1008 dm8_8",
      "画哈斯图": "vb52e5730e78f2828_22 vaa0f2be0bd69ca7c_28 v4b29b876f6dbc117_31 v139dbfa3673fadb9_26 v7602e7cbec6d6478_20 dm7_42 dm7_45",
      "读哈斯图与数覆盖边": "q54 q731 dm7_43 dm7_44",
      "求极大元、极小元与上下确界": "v1e65b0485337e276_5 v05e2bbb36cf540ed_16 v4f985b84cc0dcaa9_20 v05e2bbb36cf540ed_30 q55 q56 q729 q730 q732 q733 q1009 dm7_46",
      "判断偏序关系": "vb52e5730e78f2828_19 ve1d8666dee873d33_33 dm7_47 dm7_48 dm7_49",
      "判断函数、单射、满射与双射": "v45b9a9fcf2fd3be2_7 v05e2bbb36cf540ed_7 vacab27f8f77b11b1_7 ve1d8666dee873d33_6 v4f985b84cc0dcaa9_5 q737 dm8_3 dm8_4 dm8_5 dm8_9 dm8_10 dm8_20 dm8_24",
      "列举或构造函数": "dm8_1 dm8_6 dm8_7 dm8_23",
      "求复合函数与反函数": "v05e2bbb36cf540ed_28 vaa0f2be0bd69ca7c_19 v4b29b876f6dbc117_24 v139dbfa3673fadb9_16 q738 q739 dm8_16 dm8_17 dm8_18 dm8_19",
      "判断复合函数的单射性与满射性": "v05e2bbb36cf540ed_9 vaa0f2be0bd69ca7c_9 v139dbfa3673fadb9_7 q59 q741 q742 dm8_25",
      "求像与原像": "v05e2bbb36cf540ed_21 v7602e7cbec6d6478_6 q58 q740 q743 dm7_18 dm8_0 dm8_2 dm8_11 dm8_12",
      "比较函数增长阶": "dm8_26 dm8_27",
      "判断等势与可数性": "v1e65b0485337e276_14 vb52e5730e78f2828_14 v05e2bbb36cf540ed_10 v4b29b876f6dbc117_10 v7602e7cbec6d6478_5 q60 q61 q62 dm8_28 dm8_29 dm8_30 dm8_31 dm8_32 dm8_33 dm8_34 dm8_35 dm8_36 dm8_37 dm8_38",
      "求自反、对称与传递闭包": "vb52e5730e78f2828_3 v45b9a9fcf2fd3be2_27 vacab27f8f77b11b1_30 v4b29b876f6dbc117_27 v7602e7cbec6d6478_19 vda746feec5247abf_2 q1013 dm7_24 dm7_25",
      "求传递闭包与有序对个数": "v1e65b0485337e276_3 ve1d8666dee873d33_27 q48 q49 q724 q725 q728 q1014",
      "判断与证明闭包的性质": "v05e2bbb36cf540ed_1 vaa0f2be0bd69ca7c_12 v139dbfa3673fadb9_9 q50 dm7_26 dm7_27 dm7_28 dm7_29",
      "列关系、画关系图与写矩阵": "vaa0f2be0bd69ca7c_26 v139dbfa3673fadb9_24 dm7_7 dm7_8 dm7_9 dm7_11 dm7_21 dm7_22",
      "求逆关系与关系复合": "v45b9a9fcf2fd3be2_8 v05e2bbb36cf540ed_11 vacab27f8f77b11b1_8 vacab27f8f77b11b1_26 vaa0f2be0bd69ca7c_16 v4b29b876f6dbc117_19 v139dbfa3673fadb9_12 ve1d8666dee873d33_21 vda746feec5247abf_4 v4f985b84cc0dcaa9_1 v4f985b84cc0dcaa9_10 q45 q46 q47 dm7_12 dm7_13 dm7_14 dm7_15 dm7_17 dm7_19",
      "求关系的定义域与值域": "vaa0f2be0bd69ca7c_17 v139dbfa3673fadb9_21 dm7_10",
      "列举二元关系与计数": "q42 dm7_5 dm7_6",
      "判断关系的性质": "vb52e5730e78f2828_5 vacab27f8f77b11b1_34 v4b29b876f6dbc117_1 v4b29b876f6dbc117_12 ve1d8666dee873d33_7 ve1d8666dee873d33_8 q43 q44 q726 q727 dm7_16 dm7_20 dm7_23",
      "判断等价关系": "v1e65b0485337e276_23 vb52e5730e78f2828_23 v45b9a9fcf2fd3be2_5 vacab27f8f77b11b1_5 vaa0f2be0bd69ca7c_30 v139dbfa3673fadb9_28 v7602e7cbec6d6478_3 v4f985b84cc0dcaa9_2 q53 q723 dm7_35 dm7_37 dm7_38 dm7_39 dm7_41",
      "求等价关系的个数": "v05e2bbb36cf540ed_18 v7602e7cbec6d6478_12 q1007",
      "求等价类与集合划分": "v1e65b0485337e276_19 v45b9a9fcf2fd3be2_19 v45b9a9fcf2fd3be2_20 vacab27f8f77b11b1_20 v4b29b876f6dbc117_16 q52 q719 q722 dm7_31 dm7_33 dm7_34 dm7_36 dm7_40 dm8_15 dm8_21 dm8_22",
      "由划分写出等价关系": "v1e65b0485337e276_4 ve1d8666dee873d33_20 dm7_30 dm7_32",
      "求划分对应的有序对个数": "q51 q720 q721",
      "由集合表示求元素": "dm6_0 dm6_1 dm6_2 dm6_3",
      "判断属于和包含": "vaa0f2be0bd69ca7c_4 vaa0f2be0bd69ca7c_6 v4b29b876f6dbc117_5 v139dbfa3673fadb9_4 dm6_4 dm6_5 dm6_6 dm6_18 dm6_29 dm6_49",
      "求幂集与子集个数": "v45b9a9fcf2fd3be2_6 vacab27f8f77b11b1_6 v7602e7cbec6d6478_15 v4f985b84cc0dcaa9_12 q39 q716 dm6_7",
      "求集合的交、并、差": "v1e65b0485337e276_2 v45b9a9fcf2fd3be2_18 vacab27f8f77b11b1_18 vaa0f2be0bd69ca7c_22 v139dbfa3673fadb9_15 ve1d8666dee873d33_19 v4f985b84cc0dcaa9_0 q40 q714 dm6_8 dm6_9 dm6_10 dm6_11 dm6_12 dm6_13 dm6_16 dm6_17 dm6_48",
      "画文氏图与读阴影区域": "dm6_14 dm6_15",
      "证明集合恒等式": "v05e2bbb36cf540ed_6 vda746feec5247abf_6 vda746feec5247abf_8 q717 dm6_27 dm6_30 dm6_31 dm6_32 dm6_36 dm6_42 dm6_45 dm6_46",
      "求笛卡尔积": "vb52e5730e78f2828_4 v05e2bbb36cf540ed_27 q715 q1012 dm7_0 dm7_1 dm7_2 dm7_3 dm7_4",
      "证明集合包含与相等": "vaa0f2be0bd69ca7c_5 q41 dm6_28 dm6_33 dm6_34 dm6_37 dm6_38 dm6_39 dm6_40 dm6_41",
      "用幂集证明包含关系": "v139dbfa3673fadb9_22 q718 dm6_35 dm6_43 dm6_44",
      "容斥与分类计数": "dm6_19 dm6_20 dm6_21 dm6_22 dm6_23 dm6_24 dm6_25",
      "求特征函数": "dm6_47 dm8_13 dm8_14"
    },
    "10/0": {
      "判断命题与合式公式": "v1e65b0485337e276_10 v45b9a9fcf2fd3be2_1 v45b9a9fcf2fd3be2_15 v05e2bbb36cf540ed_4 vacab27f8f77b11b1_1 vacab27f8f77b11b1_15 vf18cac1cf937e6e9_5 v7602e7cbec6d6478_0 dm1_0",
      "将自然语言符号化": "v05e2bbb36cf540ed_0 v05e2bbb36cf540ed_15 vaa0f2be0bd69ca7c_0 vaa0f2be0bd69ca7c_3 v4b29b876f6dbc117_0 v139dbfa3673fadb9_0 v139dbfa3673fadb9_3 vf18cac1cf937e6e9_18 v7602e7cbec6d6478_17 v4f985b84cc0dcaa9_21 q1 dm1_1 dm1_3 dm1_4 dm1_5 dm1_6 dm1_7 dm1_8 dm1_9 dm1_10 dm1_11 dm1_12 dm1_13",
      "写命题的否定": "v45b9a9fcf2fd3be2_16 v05e2bbb36cf540ed_19 v4b29b876f6dbc117_15 dm1_2",
      "求真值与列真值表": "vb52e5730e78f2828_10 v05e2bbb36cf540ed_24 vaa0f2be0bd69ca7c_15 vaa0f2be0bd69ca7c_25 vaa0f2be0bd69ca7c_32 v4b29b876f6dbc117_25 v139dbfa3673fadb9_13 v139dbfa3673fadb9_23 vf18cac1cf937e6e9_7 ve1d8666dee873d33_25 q0 q2 q3 q18 q133 q694 q695 q696 q698 q700 dm1_14 dm1_15 dm1_16 dm1_17 dm2_0 dm2_1",
      "求成真、成假赋值": "vaa0f2be0bd69ca7c_27 v7602e7cbec6d6478_11 dm1_19 dm1_20 dm1_21 dm1_22",
      "判断永真、矛盾与可满足性": "v05e2bbb36cf540ed_3 vaa0f2be0bd69ca7c_1 v4b29b876f6dbc117_4 v139dbfa3673fadb9_1 vf18cac1cf937e6e9_12 ve1d8666dee873d33_2 q4 q5 q699 dm1_18 dm1_23 dm1_24 dm1_25 dm1_26 dm1_27 dm1_28 dm1_29",
      "等值演算与公式化简": "vf18cac1cf937e6e9_8 ve1d8666dee873d33_15 q6 q7 q8 q9 q10 q11 q697 q702 q1010 dm2_2 dm2_3 dm2_22 dm2_23 dm2_24 dm2_25",
      "求主析取范式与主合取范式": "v45b9a9fcf2fd3be2_25 v05e2bbb36cf540ed_26 vacab27f8f77b11b1_28 v4b29b876f6dbc117_26 v139dbfa3673fadb9_25 ve1d8666dee873d33_26 vda746feec5247abf_0 v4f985b84cc0dcaa9_18 q12 q13 q14 q17 q132 q134 q1011 dm2_4 dm2_5 dm2_6 dm2_7 dm2_8 dm2_9 dm2_10",
      "判断极小项与极大项": "v1e65b0485337e276_12 vb52e5730e78f2828_12 v05e2bbb36cf540ed_5 ve1d8666dee873d33_16 q15",
      "给定赋值写主范式": "v1e65b0485337e276_1 vb52e5730e78f2828_1 q16 dm2_11 dm2_12 dm2_13",
      "用范式判断公式等价": "vf18cac1cf937e6e9_16 vda746feec5247abf_3 dm2_14 dm2_15",
      "判断联结词完备性": "v1e65b0485337e276_11 vb52e5730e78f2828_11 vacab27f8f77b11b1_16 ve1d8666dee873d33_18 q19 q20 dm2_16 dm2_17 dm2_18 dm2_19 dm2_20 dm2_21",
      "构造推理与写出推理规则": "dm3_0 dm3_1 dm3_2 dm3_3 dm3_4 dm3_6 dm3_7",
      "判断推理有效性": "v45b9a9fcf2fd3be2_0 vacab27f8f77b11b1_0 vf18cac1cf937e6e9_0 vf18cac1cf937e6e9_15 vf18cac1cf937e6e9_17 v7602e7cbec6d6478_1 q22 q135 q137 q701 dm3_5 dm3_8 dm3_9",
      "自然推理与形式证明": "vb52e5730e78f2828_20 v139dbfa3673fadb9_30 ve1d8666dee873d33_31 v7602e7cbec6d6478_18 vda746feec5247abf_5 vda746feec5247abf_7 q21 q23 q136 q703 dm3_10 dm3_12 dm3_13",
      "用归谬法与附加前提法证明": "v4b29b876f6dbc117_33 vf18cac1cf937e6e9_9 v4f985b84cc0dcaa9_23 q24 q25 q26 dm3_11 dm3_14 dm3_15 dm3_18",
      "子句归结与消解": "q27 q28 q29 dm2_30 dm2_31 dm2_32 dm2_33 dm2_34 dm2_35",
      "逻辑电路与推理应用": "v05e2bbb36cf540ed_23 vf18cac1cf937e6e9_4 dm2_26 dm2_27 dm2_28 dm2_29 dm3_16 dm3_17"
    },
    "10/1": {
      "判断自由变元与量词辖域": "v1e65b0485337e276_0 v45b9a9fcf2fd3be2_3 v05e2bbb36cf540ed_8 vacab27f8f77b11b1_3 vaa0f2be0bd69ca7c_20 v4b29b876f6dbc117_11 v139dbfa3673fadb9_14 vf18cac1cf937e6e9_1 vf18cac1cf937e6e9_2 vf18cac1cf937e6e9_3 vf18cac1cf937e6e9_11 ve1d8666dee873d33_4 v7602e7cbec6d6478_2 q30 q705 dm4_7 dm4_8 dm4_9",
      "谓词符号化": "vb52e5730e78f2828_0 vf18cac1cf937e6e9_10 vf18cac1cf937e6e9_21 ve1d8666dee873d33_34 v7602e7cbec6d6478_10 vda746feec5247abf_1 v4f985b84cc0dcaa9_22 q31 q704 q708 dm4_0 dm4_1 dm4_2 dm4_3 dm4_4 dm4_5 dm4_6 dm5_7 dm5_12",
      "判断量词顺序与公式真值": "v1e65b0485337e276_13 vb52e5730e78f2828_2 vb52e5730e78f2828_13 v45b9a9fcf2fd3be2_2 v05e2bbb36cf540ed_2 vacab27f8f77b11b1_2 v4b29b876f6dbc117_17 vf18cac1cf937e6e9_14 ve1d8666dee873d33_5 q32 q706 dm4_10",
      "在有限论域消去量词": "v1e65b0485337e276_21 v45b9a9fcf2fd3be2_4 v45b9a9fcf2fd3be2_14 vacab27f8f77b11b1_4 vf18cac1cf937e6e9_13 q709 q710 q713 dm5_0 dm5_1 dm5_3",
      "量词否定与等值变换": "vaa0f2be0bd69ca7c_2 v4b29b876f6dbc117_8 v139dbfa3673fadb9_2 q33 q38 q707 q711 dm5_5 dm5_6 dm5_8",
      "求前束范式": "v4b29b876f6dbc117_20 v7602e7cbec6d6478_4 v4f985b84cc0dcaa9_19 q35 dm5_9 dm5_10 dm5_11",
      "构造解释与反例": "v45b9a9fcf2fd3be2_17 vacab27f8f77b11b1_17 vf18cac1cf937e6e9_19 ve1d8666dee873d33_3 q34 dm4_11 dm4_12 dm4_13 dm5_2 dm5_4 dm5_15",
      "谓词推理与证明": "v45b9a9fcf2fd3be2_30 vf18cac1cf937e6e9_20 ve1d8666dee873d33_17 v4f985b84cc0dcaa9_24 q36 q37 q712 dm5_13 dm5_14 dm5_16 dm5_17 dm5_18 dm5_19 dm5_20 dm5_21 dm5_22 dm5_23 dm5_24",
      "判断合式公式与命题": "vf18cac1cf937e6e9_6 ve1d8666dee873d33_0 ve1d8666dee873d33_1"
    },
    "10/3": {
      "判断运算封闭性与运算律": "v45b9a9fcf2fd3be2_10 ve1d8666dee873d33_11 vacab27f8f77b11b1_10 vaa0f2be0bd69ca7c_7 v139dbfa3673fadb9_6 v4f985b84cc0dcaa9_6 v4f985b84cc0dcaa9_7 q65 dm9_3 dm9_4 dm9_6 dm9_7 dm9_8 dm9_9 dm9_10 dm9_11",
      "求单位元、零元与逆元": "v45b9a9fcf2fd3be2_9 v45b9a9fcf2fd3be2_21 v45b9a9fcf2fd3be2_22 vacab27f8f77b11b1_9 vacab27f8f77b11b1_21 vacab27f8f77b11b1_22 vaa0f2be0bd69ca7c_14 vaa0f2be0bd69ca7c_18 v4b29b876f6dbc117_22 v139dbfa3673fadb9_11 v139dbfa3673fadb9_17 ve1d8666dee873d33_10 v4f985b84cc0dcaa9_11 v4f985b84cc0dcaa9_14 q63 q64 q744 q745 q748 dm9_5 dm9_12",
      "判断半群、独异点和群": "v45b9a9fcf2fd3be2_11 v45b9a9fcf2fd3be2_28 vacab27f8f77b11b1_11 v4b29b876f6dbc117_32 ve1d8666dee873d33_9 v4f985b84cc0dcaa9_15 q70 q747 dm10_1 dm10_2 dm10_3 dm10_6 dm10_7 dm10_8 dm10_11",
      "群中的运算与等式证明": "vaa0f2be0bd69ca7c_8 vaa0f2be0bd69ca7c_29 v139dbfa3673fadb9_5 v139dbfa3673fadb9_27 q71 dm10_4 dm10_5 dm10_12 dm10_13 dm10_14 dm10_15 dm10_16 dm10_17 dm10_18",
      "求元素的阶与生成元": "vaa0f2be0bd69ca7c_23 v139dbfa3673fadb9_18 ve1d8666dee873d33_29 q75 q76 q746 dm10_26 dm10_27",
      "判断子群与计算陪集": "ve1d8666dee873d33_32 q72 q73 q74 q749 q750 q752 dm10_19 dm10_20 dm10_21 dm10_22 dm10_23",
      "判断同态与同构": "q66 q67 q68 dm9_16 dm9_17 dm9_18 dm10_24 dm10_25 dm11_18",
      "置换复合与染色计数": "q77 dm10_28 dm10_29 dm10_30",
      "判断环、整环与域": "vacab27f8f77b11b1_35 ve1d8666dee873d33_22 v4f985b84cc0dcaa9_4 q69 q78 q79 q80 dm10_31 dm10_32 dm10_33 dm10_34 dm10_35 dm10_36 dm10_37",
      "判断是否为格与求交并": "v45b9a9fcf2fd3be2_23 vacab27f8f77b11b1_23 vacab27f8f77b11b1_27 v4b29b876f6dbc117_7 v4b29b876f6dbc117_14 q82 q148 q149 q751 q753 dm11_0 dm11_1 dm11_2 dm11_3 dm11_4 dm11_5 dm11_14",
      "求补元与判断分配格": "v45b9a9fcf2fd3be2_26 vacab27f8f77b11b1_31 vaa0f2be0bd69ca7c_21 v4b29b876f6dbc117_3 v139dbfa3673fadb9_20 q81 q83 q147 q1015 dm11_8 dm11_9 dm11_10",
      "求子格与判断子代数": "ve1d8666dee873d33_28 dm9_13 dm9_14 dm9_15 dm11_6 dm11_7 dm11_11",
      "布尔代数化简与证明": "dm11_12 dm11_13 dm11_15 dm11_16 dm11_17",
      "列运算表": "vacab27f8f77b11b1_32 dm9_0 dm9_1 dm9_2 dm10_0 dm10_9 dm10_10"
    },
    "10/4": {
      "用握手定理求度数与边数": "v1e65b0485337e276_6 v45b9a9fcf2fd3be2_12 v05e2bbb36cf540ed_12 vacab27f8f77b11b1_12 vaa0f2be0bd69ca7c_10 v4f985b84cc0dcaa9_9 q99 q102 q757 q1005 dm14_2 dm14_3 dm14_4 dm14_5 dm14_6 dm14_7 dm14_9 dm14_12 dm14_27 dm14_45",
      "判断度数列能否构图": "vb52e5730e78f2828_16 v1e65b0485337e276_16 v05e2bbb36cf540ed_14 v7602e7cbec6d6478_7 q100 dm14_13 dm14_14 dm16_12",
      "判断同构与画非同构图": "vb52e5730e78f2828_6 vb52e5730e78f2828_15 vaa0f2be0bd69ca7c_11 v4b29b876f6dbc117_6 v4b29b876f6dbc117_13 ve1d8666dee873d33_13 q101 dm14_8 dm14_15 dm14_16 dm14_23 dm14_24 dm14_25 dm14_26 dm16_0",
      "完全图、正则图与补图": "v05e2bbb36cf540ed_20 vaa0f2be0bd69ca7c_24 v4b29b876f6dbc117_21 v139dbfa3673fadb9_19 vcd49e43ac58f4e1e_4 v4f985b84cc0dcaa9_17 q754 dm14_11 dm14_17 dm14_18 dm14_19 dm14_30 dm14_37",
      "判断连通性与找割点、桥": "v139dbfa3673fadb9_8 v7602e7cbec6d6478_9 v4f985b84cc0dcaa9_16 q144 q145 q146 dm14_20 dm14_21 dm14_22 dm14_29 dm14_31 dm14_32 dm14_39 dm16_13 dm16_17",
      "由度数判断连通性": "vaa0f2be0bd69ca7c_31 v4b29b876f6dbc117_34 v139dbfa3673fadb9_29 dm14_28 dm14_38",
      "写邻接矩阵与关联矩阵": "vacab27f8f77b11b1_25 ve1d8666dee873d33_12 ve1d8666dee873d33_35 q763 dm14_0 dm14_1 dm14_46",
      "用邻接矩阵求通路数": "v1e65b0485337e276_22 v05e2bbb36cf540ed_29 v4b29b876f6dbc117_29 ve1d8666dee873d33_30 q103 q104 q759 q760 dm14_43 dm14_44",
      "判断通路、回路与连通性": "v45b9a9fcf2fd3be2_24 vacab27f8f77b11b1_24 vcd49e43ac58f4e1e_8 v4f985b84cc0dcaa9_8 dm14_35 dm14_36 dm14_40 dm14_41 dm14_42 dm14_47 dm14_48",
      "求最短路径": "q108 q109 q110 dm14_51 dm15_20 dm15_21 dm15_22",
      "判断欧拉通路与回路": "v1e65b0485337e276_8 v1e65b0485337e276_17 vaa0f2be0bd69ca7c_13 v4b29b876f6dbc117_2 v139dbfa3673fadb9_10 v7602e7cbec6d6478_8 v7602e7cbec6d6478_21 q105 q106 q107 q756 dm15_0 dm15_1 dm15_2 dm15_3 dm15_4 dm15_5 dm15_6 dm15_7 dm15_8 dm15_10 dm16_9",
      "判断哈密顿通路与回路": "vb52e5730e78f2828_17 vacab27f8f77b11b1_13 v139dbfa3673fadb9_31 ve1d8666dee873d33_23 v7602e7cbec6d6478_22 dm15_9 dm15_11 dm15_12 dm15_13 dm15_15 dm15_16 dm15_17 dm15_18 dm15_19 dm16_10 dm16_11",
      "求树的叶子数与结点数": "v1e65b0485337e276_7 v45b9a9fcf2fd3be2_29 vacab27f8f77b11b1_33 vaa0f2be0bd69ca7c_33 v4b29b876f6dbc117_23 ve1d8666dee873d33_14 v7602e7cbec6d6478_14 v7602e7cbec6d6478_23 q111 q114 q758 dm16_1 dm16_2 dm16_3 dm16_4 dm16_5 dm16_35",
      "树与森林的性质": "v1e65b0485337e276_18 v1e65b0485337e276_24 vb52e5730e78f2828_8 vb52e5730e78f2828_18 v45b9a9fcf2fd3be2_13 v05e2bbb36cf540ed_13 vacab27f8f77b11b1_14 v4f985b84cc0dcaa9_13 q112 q1006 q1016 dm14_33 dm14_49 dm16_6 dm16_7 dm16_14 dm16_21 dm16_22 dm16_25",
      "求生成树与最小生成树": "vb52e5730e78f2828_7 vb52e5730e78f2828_21 v4b29b876f6dbc117_28 q113 dm16_15 dm16_16 dm16_18 dm16_19 dm16_20 dm16_23 dm16_24 dm16_26 dm16_27 dm16_28 dm16_29",
      "画根树、二叉树与表达式树": "vacab27f8f77b11b1_29 v4b29b876f6dbc117_30 v4f985b84cc0dcaa9_3 dm16_30 dm16_31 dm16_32 dm16_33 dm16_34 dm16_41",
      "哈夫曼编码与带权路径长度": "q115 q116 dm16_36 dm16_37 dm16_38 dm16_39 dm16_40",
      "判断平面图与用欧拉公式": "v4b29b876f6dbc117_18 ve1d8666dee873d33_24 q117 q118 dm14_10 dm17_0 dm17_1 dm17_2 dm17_3 dm17_4 dm17_5 dm17_6 dm17_7 dm17_8 dm17_9 dm17_10 dm17_11 dm17_12 dm17_13 dm17_14 dm17_15 dm17_16 dm17_17 dm17_18",
      "画对偶图与判断自对偶": "v7602e7cbec6d6478_13 q119 dm17_19 dm17_20 dm17_21 dm17_22 dm17_23 dm17_24 dm17_25 dm17_26",
      "求匹配与做配对": "vb52e5730e78f2828_24 vcd49e43ac58f4e1e_3 q121 dm15_14 dm18_5 dm18_6 dm18_7 dm18_10 dm18_11 dm18_12 dm18_15 dm18_16 dm18_17 dm18_18",
      "求独立集、支配集与覆盖集": "q120 q122 dm14_34 dm18_0 dm18_1 dm18_2 dm18_3 dm18_4 dm18_8 dm18_9 dm18_13 dm18_14",
      "判断二部图": "v1e65b0485337e276_15 v4b29b876f6dbc117_9 q755 q762 dm16_8",
      "求点色数与点着色": "q123 q125 q761 dm18_19 dm18_20 dm18_21 dm18_22 dm18_23 dm18_31 dm18_32 dm18_33 dm18_34",
      "面着色与边着色": "q124 dm14_50 dm18_24 dm18_25 dm18_26 dm18_27 dm18_28 dm18_29 dm18_30"
    },
    "10/5": {
      "隔板法求分配方案": "v1e65b0485337e276_9 vb52e5730e78f2828_9 q89 q93",
      "排列组合与分类计数": "vcd49e43ac58f4e1e_2 q84 q85 q87 q96 dm12_0 dm12_1 dm12_2 dm12_5 dm12_6 dm12_7 dm12_10 dm12_11 dm12_14 dm12_16 dm12_27 dm12_28",
      "排列中的重复、邻座与限制条件": "dm12_3 dm12_4 dm12_8 dm12_9 dm12_12 dm12_13 dm12_24 dm12_25 dm12_26",
      "容斥原理求个数": "v05e2bbb36cf540ed_17 v05e2bbb36cf540ed_25 v7602e7cbec6d6478_16 q86 dm13_29",
      "鸽巢原理求最少数量": "q138 q139 q140 q1057",
      "求二项式、多项式系数": "q88 dm12_17 dm12_18 dm12_19",
      "组合恒等式与求和": "v1e65b0485337e276_25 vb52e5730e78f2828_25 dm6_26 dm12_15 dm12_20 dm12_21 dm12_22 dm12_23",
      "集合划分与第二类斯特林数": "q97 q98 dm13_30 dm13_31",
      "数学归纳法": "q141 q142 q143",
      "建立递推关系": "vcd49e43ac58f4e1e_6 q90 dm13_7 dm13_8 dm13_10 dm13_11 dm13_12 dm13_13 dm13_14",
      "解递推方程": "q91 q92 dm13_5 dm13_6",
      "递推数列与斐波那契恒等式": "dm13_0 dm13_1 dm13_2 dm13_3 dm13_4 dm13_9",
      "用生成函数计数": "q94 q95 dm13_15 dm13_16 dm13_17 dm13_18 dm13_19 dm13_20 dm13_21 dm13_22 dm13_23 dm13_24 dm13_25 dm13_26 dm13_27 dm13_28",
      "求算法的比较次数": "vcd49e43ac58f4e1e_9 dm13_32 dm13_33"
    },
    "10/6": {
      "整除与带余除法": "dm19_0 dm19_1 dm19_2 dm19_3 dm19_7",
      "素数判断与质因数分解": "dm19_4 dm19_5 dm19_6 dm19_8 dm19_9",
      "求最大公因数与最小公倍数": "q126 q127 q128 q1058 dm19_12 dm19_13 dm19_14 dm19_15 dm19_19 dm19_20",
      "判断互素与辗转相除": "dm19_16 dm19_17 dm19_18 dm19_21",
      "同余判断与求余数": "vacab27f8f77b11b1_19 q129 q131 q1059 dm19_23 dm19_24 dm19_25 dm19_26 dm19_27 dm19_28 dm19_29 dm19_30 dm19_31 dm19_32 dm19_33 dm19_40 dm19_41 dm19_42 dm19_43 dm19_44 dm19_45 dm19_46 dm19_47",
      "解同余方程与求逆元": "q130 dm19_34 dm19_35 dm19_36 dm19_38 dm19_39",
      "整数解判定": "dm19_10 dm19_11 dm19_22 dm19_37",
      "模运算应用": "dm19_48 dm19_49 dm19_50 dm19_51 dm19_52"
    },
    "10/rest": {
      "概率与期望": "vcd49e43ac58f4e1e_0 vcd49e43ac58f4e1e_1 vcd49e43ac58f4e1e_5",
      "比较渐近增长阶": "vcd49e43ac58f4e1e_7"
    },
    "9/0": {
      "区分逻辑结构和存储结构": "vf0e9df0462d962f3_0 vab9af8a569e2a6b0_0 v7368154ba7189796_2 v6286e7d04b445776_10 ve6b714a8472a58e4_0 vc8eebacff84a3ce1_0 v383ff1bf0938d04b_18",
      "判断算法特性": "vab9af8a569e2a6b0_4 v6209d5b059a5c4cf_0 v7368154ba7189796_10",
      "比较渐近增长阶": "vf0e9df0462d962f3_5 v7368154ba7189796_11",
      "求循环时间复杂度": "v6286e7d04b445776_1 va5ba7537bf454c88_25 v525d450b57ec4f49_5 vc8492c6bdf3b65fa_0 q381 r9_0_0 r9_0_2",
      "求递归时间复杂度": "vf0e9df0462d962f3_10 q775 q776 q777 q1000 r9_0_1 r9_0_3",
      "统计基本操作次数": "v383ff1bf0938d04b_0 q382 q402",
      "递归调用与栈深度": "q403",
      "汉诺塔递归": "q774 q778",
      "回溯枚举与剪枝": "q779 q780 q781 q782 q783"
    },
    "9/1": {
      "顺序表插删与移动次数": "vf0e9df0462d962f3_1 v5af20793c39c48db_0 ve6b714a8472a58e4_17 vc8492c6bdf3b65fa_1 q994",
      "比较顺序表和链表": "vab9af8a569e2a6b0_1 vab9af8a569e2a6b0_13 vc8eebacff84a3ce1_4 va5ba7537bf454c88_22 v08dc2830f65f185a_13 v08dc2830f65f185a_17",
      "链表的头结点与判空": "va5ba7537bf454c88_2 v525d450b57ec4f49_6 v525d450b57ec4f49_18 v383ff1bf0938d04b_25 q814",
      "单链表插入与指针更新": "vab9af8a569e2a6b0_18 vab9af8a569e2a6b0_26 v6286e7d04b445776_2 va5ba7537bf454c88_26 vc8492c6bdf3b65fa_15 v383ff1bf0938d04b_2 q384",
      "单链表删除与去重": "v6286e7d04b445776_27 v383ff1bf0938d04b_17 q815 q816 q817 q818 r9_1_4",
      "双向链表的插入与删除": "v5af20793c39c48db_17 ve6b714a8472a58e4_11 v525d450b57ec4f49_20 v08dc2830f65f185a_22 vc8492c6bdf3b65fa_4 q388",
      "循环链表的首尾操作": "v7368154ba7189796_26 v08dc2830f65f185a_16 v08dc2830f65f185a_23 v383ff1bf0938d04b_1 q387 q389",
      "交换结点与链表重排": "vf0e9df0462d962f3_11 q1001 r9_1_2",
      "静态链表的下标与指针": "vcf0ea77d0a14ff80_7 v7368154ba7189796_22 q385 q386",
      "有序表合并与集合运算": "vab9af8a569e2a6b0_7 v5af20793c39c48db_23 vc8eebacff84a3ce1_25 q390 q391 q392 q769 q770 q771",
      "链表遍历与条件判断": "v7368154ba7189796_29 v08dc2830f65f185a_1 vc8492c6bdf3b65fa_26 vc8492c6bdf3b65fa_37",
      "快慢指针与公共后缀": "q772 q773 r9_1_6 r9_1_9",
      "数组查找与原地调整": "r9_1_0 r9_1_1 r9_1_3 r9_1_5 r9_1_7 r9_1_8",
      "按条件拆分链表": "v7368154ba7189796_18 ve6b714a8472a58e4_27"
    },
    "9/2": {
      "判断出栈顺序与栈深度": "vab9af8a569e2a6b0_10 v6286e7d04b445776_12 vc8eebacff84a3ce1_8 vc8492c6bdf3b65fa_6 v383ff1bf0938d04b_3 q397",
      "栈的入栈和出栈操作": "v5af20793c39c48db_9 ve6b714a8472a58e4_6 vc8eebacff84a3ce1_10 v525d450b57ec4f49_9",
      "计算循环队列长度与判满": "vab9af8a569e2a6b0_6 v5af20793c39c48db_2 ve6b714a8472a58e4_16 va5ba7537bf454c88_30 vc8492c6bdf3b65fa_17 q393 q394",
      "链队列的入队与出队": "v7368154ba7189796_1 va5ba7537bf454c88_10 q395 r9_2_0",
      "栈与队列的结构和应用": "vab9af8a569e2a6b0_5 vab9af8a569e2a6b0_14 v7368154ba7189796_0 v6286e7d04b445776_18 vc8eebacff84a3ce1_13 v525d450b57ec4f49_10 v08dc2830f65f185a_9 vc8492c6bdf3b65fa_32",
      "表达式转换与后缀求值": "v7368154ba7189796_13 q396 q398"
    },
    "9/3": {
      "求 next、nextval 与前缀表": "vf0e9df0462d962f3_12 q401 q1002 r9_3_0",
      "KMP 失配回退与比较次数": "vc8eebacff84a3ce1_3 v525d450b57ec4f49_31 q399 q400 r9_3_1 r9_3_2",
      "串长与子串定位": "v08dc2830f65f185a_0 v08dc2830f65f185a_2 vc8492c6bdf3b65fa_27 q993"
    },
    "9/4": {
      "由遍历序列还原二叉树": "vf0e9df0462d962f3_14 vab9af8a569e2a6b0_23 v5af20793c39c48db_3 v6286e7d04b445776_24 ve6b714a8472a58e4_22 vc8eebacff84a3ce1_20 v525d450b57ec4f49_28 v08dc2830f65f185a_24 vc8492c6bdf3b65fa_21 q415 q416",
      "写出遍历顺序与线索化": "v7368154ba7189796_12 v7368154ba7189796_27 v6286e7d04b445776_0 vc8eebacff84a3ce1_14 va5ba7537bf454c88_19 vc8492c6bdf3b65fa_28",
      "计算树高与每层结点数": "vf0e9df0462d962f3_2 vf0e9df0462d962f3_8 vcf0ea77d0a14ff80_3 vab9af8a569e2a6b0_11 v7368154ba7189796_4 v7368154ba7189796_5 v5af20793c39c48db_5 v6286e7d04b445776_11 ve6b714a8472a58e4_1 ve6b714a8472a58e4_13 vc8eebacff84a3ce1_15 va5ba7537bf454c88_6 va5ba7537bf454c88_9 va5ba7537bf454c88_18 v525d450b57ec4f49_7 v525d450b57ec4f49_13 v525d450b57ec4f49_24 v525d450b57ec4f49_25 v08dc2830f65f185a_6 v08dc2830f65f185a_25 q418 q998",
      "用度数求叶子数或结点数": "v5af20793c39c48db_12 ve6b714a8472a58e4_8 vc8eebacff84a3ce1_5 va5ba7537bf454c88_29 v08dc2830f65f185a_7 v08dc2830f65f185a_30 vc8492c6bdf3b65fa_8 v383ff1bf0938d04b_5 v383ff1bf0938d04b_9 r9_4_3",
      "完全二叉树的下标关系": "v6286e7d04b445776_19 v525d450b57ec4f49_4 v525d450b57ec4f49_22 vc8492c6bdf3b65fa_16 q417 r9_4_0",
      "森林与二叉树的转换": "vab9af8a569e2a6b0_20 v5af20793c39c48db_19 ve6b714a8472a58e4_25 va5ba7537bf454c88_21 v525d450b57ec4f49_17 vc8492c6bdf3b65fa_2 v383ff1bf0938d04b_24 q419",
      "哈夫曼树与带权路径长度": "vab9af8a569e2a6b0_2 v5af20793c39c48db_1 v6286e7d04b445776_14 ve6b714a8472a58e4_15 va5ba7537bf454c88_0 va5ba7537bf454c88_12 v525d450b57ec4f49_14 vc8492c6bdf3b65fa_22 v383ff1bf0938d04b_7 q411 q412 r9_4_4",
      "前缀编码与解码": "vcf0ea77d0a14ff80_5 q413 r9_4_1",
      "递归遍历与二叉树算法": "vab9af8a569e2a6b0_28 v6286e7d04b445776_28 ve6b714a8472a58e4_28 vc8eebacff84a3ce1_24 va5ba7537bf454c88_4 va5ba7537bf454c88_31 vc8492c6bdf3b65fa_35 q404 r9_4_2",
      "计算空指针域数": "v7368154ba7189796_14 v383ff1bf0938d04b_16 q414"
    },
    "9/5": {
      "计算顶点度数与边数": "vf0e9df0462d962f3_3 vab9af8a569e2a6b0_15 vab9af8a569e2a6b0_17 v7368154ba7189796_9 v7368154ba7189796_17 v5af20793c39c48db_4 v5af20793c39c48db_6 v5af20793c39c48db_13 v6286e7d04b445776_7 v6286e7d04b445776_15 ve6b714a8472a58e4_2 va5ba7537bf454c88_28 v525d450b57ec4f49_21 vc8492c6bdf3b65fa_9 q420 q995 r9_5_6",
      "写邻接表与邻接矩阵": "vcf0ea77d0a14ff80_6 vab9af8a569e2a6b0_24 v7368154ba7189796_23 v6286e7d04b445776_13 ve6b714a8472a58e4_20 ve6b714a8472a58e4_21 vc8eebacff84a3ce1_16 va5ba7537bf454c88_14 v525d450b57ec4f49_0 v08dc2830f65f185a_15 v08dc2830f65f185a_26 v08dc2830f65f185a_31 r9_5_2 r9_5_7",
      "计算图的存储空间": "vab9af8a569e2a6b0_8 v7368154ba7189796_15 v6286e7d04b445776_6 ve6b714a8472a58e4_4 vc8eebacff84a3ce1_11 va5ba7537bf454c88_11 vc8492c6bdf3b65fa_25 vc8492c6bdf3b65fa_30 q421",
      "深度和广度优先遍历": "vf0e9df0462d962f3_15 vcf0ea77d0a14ff80_2 v6209d5b059a5c4cf_7 v6209d5b059a5c4cf_8 v6209d5b059a5c4cf_9 v6209d5b059a5c4cf_22 v5af20793c39c48db_15 vc8eebacff84a3ce1_7 v08dc2830f65f185a_8 v383ff1bf0938d04b_19 q423 q1003 q1004",
      "判断连通性与求连通分量": "va5ba7537bf454c88_15 q422",
      "拓扑排序与判环": "v7368154ba7189796_16 v6286e7d04b445776_21 va5ba7537bf454c88_27 v08dc2830f65f185a_18 vc8492c6bdf3b65fa_13 v383ff1bf0938d04b_23 q424 q425 r9_5_1",
      "求关键路径与工期": "vab9af8a569e2a6b0_3 q426 q427 q428 r9_5_0",
      "求最小生成树": "vab9af8a569e2a6b0_21 v7368154ba7189796_24 v5af20793c39c48db_20 vc8eebacff84a3ce1_21 v525d450b57ec4f49_1 v525d450b57ec4f49_15 v525d450b57ec4f49_19 v08dc2830f65f185a_28 vc8492c6bdf3b65fa_24 q429 q430 r9_5_4 r9_5_5",
      "Dijkstra 与最短路径": "vf0e9df0462d962f3_9 q432 q433 q434 q999 r9_5_8",
      "并查集与路径压缩": "q431",
      "判断欧拉路径": "r9_5_3"
    },
    "9/6": {
      "折半查找的区间与比较次数": "vab9af8a569e2a6b0_27 v7368154ba7189796_6 v5af20793c39c48db_18 v6286e7d04b445776_17 ve6b714a8472a58e4_9 vc8eebacff84a3ce1_6 vc8eebacff84a3ce1_19 vc8eebacff84a3ce1_22 va5ba7537bf454c88_35 v525d450b57ec4f49_8 v08dc2830f65f185a_5 vc8492c6bdf3b65fa_11 v383ff1bf0938d04b_15 v383ff1bf0938d04b_27 q435 q436 q437",
      "顺序查找与分块查找": "vab9af8a569e2a6b0_9 va5ba7537bf454c88_7 va5ba7537bf454c88_16 v08dc2830f65f185a_12 vc8492c6bdf3b65fa_10 vc8492c6bdf3b65fa_12 vc8492c6bdf3b65fa_33 q383",
      "构造二叉排序树与插删": "vcf0ea77d0a14ff80_4 vab9af8a569e2a6b0_22 v6209d5b059a5c4cf_5 v7368154ba7189796_28 v5af20793c39c48db_21 v6286e7d04b445776_23 ve6b714a8472a58e4_12 ve6b714a8472a58e4_29 v525d450b57ec4f49_32 v08dc2830f65f185a_14 v08dc2830f65f185a_21 vc8492c6bdf3b65fa_14 q442 q443",
      "判断二叉排序树与中序遍历": "v5af20793c39c48db_10 v6286e7d04b445776_16 va5ba7537bf454c88_23 va5ba7537bf454c88_36 v525d450b57ec4f49_3 v525d450b57ec4f49_16 vc8492c6bdf3b65fa_31 v383ff1bf0938d04b_6",
      "求查找长度与比较次数": "v6209d5b059a5c4cf_4 v6286e7d04b445776_5 ve6b714a8472a58e4_3 va5ba7537bf454c88_13 v525d450b57ec4f49_11 v08dc2830f65f185a_4 vc8492c6bdf3b65fa_20 v383ff1bf0938d04b_14 q441 r9_6_2",
      "AVL 平衡因子与旋转": "q444 q446",
      "B 树分裂与关键字数": "v7368154ba7189796_19 q445",
      "散列地址与冲突处理": "vcf0ea77d0a14ff80_1 v7368154ba7189796_8 v5af20793c39c48db_8 v6286e7d04b445776_22 v6286e7d04b445776_25 ve6b714a8472a58e4_23 ve6b714a8472a58e4_26 vc8eebacff84a3ce1_23 va5ba7537bf454c88_34 v525d450b57ec4f49_23 v08dc2830f65f185a_3 v08dc2830f65f185a_10 vc8492c6bdf3b65fa_7 r9_6_0 r9_6_3",
      "计算装填因子和散列查找长度": "v6209d5b059a5c4cf_20 v383ff1bf0938d04b_8 v383ff1bf0938d04b_20 q438 q439 q440",
      "选择查找结构": "vf0e9df0462d962f3_4 vf0e9df0462d962f3_13 v6209d5b059a5c4cf_6 v6209d5b059a5c4cf_19 q996 r9_6_1",
      "斐波那契查找": "vf0e9df0462d962f3_6 q997"
    },
    "9/7": {
      "快速排序的划分结果": "vab9af8a569e2a6b0_16 v5af20793c39c48db_7 v6286e7d04b445776_20 v6286e7d04b445776_26 ve6b714a8472a58e4_18 vc8eebacff84a3ce1_9 va5ba7537bf454c88_1 v525d450b57ec4f49_2 v525d450b57ec4f49_29 vc8492c6bdf3b65fa_36 q450 r9_7_2",
      "计算快排复杂度": "v7368154ba7189796_7 v5af20793c39c48db_11 ve6b714a8472a58e4_7 v08dc2830f65f185a_11 vc8492c6bdf3b65fa_19 v383ff1bf0938d04b_13 q452",
      "建大根堆与小根堆": "vc8492c6bdf3b65fa_34 vcf0ea77d0a14ff80_0 vab9af8a569e2a6b0_19 vab9af8a569e2a6b0_25 v5af20793c39c48db_14 v6286e7d04b445776_8 ve6b714a8472a58e4_14 ve6b714a8472a58e4_19 vc8eebacff84a3ce1_17 va5ba7537bf454c88_20 v08dc2830f65f185a_29 vc8492c6bdf3b65fa_23 q447",
      "堆插入与删除堆顶": "v7368154ba7189796_25 v6286e7d04b445776_4 v383ff1bf0938d04b_28 q448 q449",
      "插入排序的每趟结果": "v5af20793c39c48db_22 ve6b714a8472a58e4_10 vc8eebacff84a3ce1_18 va5ba7537bf454c88_37 v525d450b57ec4f49_26 vc8492c6bdf3b65fa_3 v383ff1bf0938d04b_10 v383ff1bf0938d04b_12 q454",
      "选择排序与比较次数": "v5af20793c39c48db_16 va5ba7537bf454c88_32 v525d450b57ec4f49_27 v08dc2830f65f185a_27 v383ff1bf0938d04b_22",
      "冒泡排序与逆序对": "va5ba7537bf454c88_17 v525d450b57ec4f49_30 vc8492c6bdf3b65fa_5 vc8492c6bdf3b65fa_18 v383ff1bf0938d04b_11 v383ff1bf0938d04b_21 q451",
      "希尔排序的分组与增量": "vc8eebacff84a3ce1_1 va5ba7537bf454c88_5 v08dc2830f65f185a_20 vc8492c6bdf3b65fa_29",
      "归并排序与归并趟数": "vf0e9df0462d962f3_7 v7368154ba7189796_21 v6286e7d04b445776_9 vc8eebacff84a3ce1_2 va5ba7537bf454c88_8 v383ff1bf0938d04b_26 q453 r9_7_3",
      "基数排序与计数排序": "v6209d5b059a5c4cf_1 ve6b714a8472a58e4_5 q455 r9_7_1",
      "比较时间和空间复杂度": "v6209d5b059a5c4cf_2 v6209d5b059a5c4cf_3 v7368154ba7189796_20 v6286e7d04b445776_3 va5ba7537bf454c88_3 va5ba7537bf454c88_33 v525d450b57ec4f49_12",
      "判断稳定性与选择排序方法": "v6209d5b059a5c4cf_18 v6209d5b059a5c4cf_26 va5ba7537bf454c88_24",
      "外部排序与归并树": "r9_7_0"
    },
    "9/rest": {
      "动态规划的状态与转移": "v6209d5b059a5c4cf_10 v6209d5b059a5c4cf_11 v6209d5b059a5c4cf_12 v6209d5b059a5c4cf_13 v6209d5b059a5c4cf_23 v6209d5b059a5c4cf_24 v6209d5b059a5c4cf_25 v7368154ba7189796_3",
      "复杂度类别与归约": "v6209d5b059a5c4cf_14 v6209d5b059a5c4cf_15 v6209d5b059a5c4cf_16 v6209d5b059a5c4cf_17",
      "数值迭代": "v6209d5b059a5c4cf_21",
      "推导数组下标与存储地址": "vc8eebacff84a3ce1_12 v383ff1bf0938d04b_4",
      "稀疏矩阵与快速转置": "vab9af8a569e2a6b0_12 v08dc2830f65f185a_19",
      "计算广义表的长度与深度": "ve6b714a8472a58e4_24"
    },
    "9/extra": {
      "特殊矩阵的压缩存储": "q405 q406 q407 q408",
      "稀疏矩阵与快速转置": "q410",
      "计算广义表的长度与深度": "q409 q819 q820 q821",
      "用 Head 和 Tail 取元素": "q822 q823",
      "外部排序与归并趟数": "q456 q457 q458",
      "C++ 容器的插删和遍历": "q459 q460 q461 q784 q785 q786 q787 q788",
      "迭代器与泛型算法": "q789 q790 q791 q792 q793"
    },
    "8/0": {
      "冯·诺依曼结构与取指": "vbae2164c17078088_0 v921f094dcd1708be_3 v921f094dcd1708be_13 v71822cdf763ff395_2 v71822cdf763ff395_62 q1041 q1042 q1043",
      "区分硬件、软件与系统层次": "v921f094dcd1708be_15 v71822cdf763ff395_0 v71822cdf763ff395_65 v71822cdf763ff395_66 v71822cdf763ff395_69 q465 q466",
      "程序翻译与执行": "v2832a484cf6d263d_0 q467 q981",
      "机器字长、编址与容量": "v71822cdf763ff395_71 v71822cdf763ff395_76 v71822cdf763ff395_89 v71822cdf763ff395_100 q463 q1047",
      "主频与时钟周期换算": "v71822cdf763ff395_68 q462 q1044",
      "用 CPI 算执行时间与加速比": "v921f094dcd1708be_35 q464 q1045 q1046 q1048 q1049 q1050 q1051 q1052 r8_0_0",
      "外设与数据传输": "v71822cdf763ff395_34 v71822cdf763ff395_106"
    },
    "8/1": {
      "进制转换与比较大小": "v2832a484cf6d263d_2 v71822cdf763ff395_4 v71822cdf763ff395_5 v71822cdf763ff395_6 q495 q982",
      "求原码、反码、补码与移码": "v2832a484cf6d263d_3 vbae2164c17078088_6 vbae2164c17078088_15 vbae2164c17078088_31 v921f094dcd1708be_21 v921f094dcd1708be_23 v8f53de4eefce0b69_0 v8f53de4eefce0b69_19 v0fc8666d99fc3d21_0 v71822cdf763ff395_7 v71822cdf763ff395_10 q496 q497 q983",
      "求定点数的表示范围": "v71822cdf763ff395_8 v71822cdf763ff395_12 v71822cdf763ff395_110",
      "补码加减法与溢出判断": "v2832a484cf6d263d_4 v2832a484cf6d263d_11 vbae2164c17078088_2 vbae2164c17078088_5 v71822cdf763ff395_9 v71822cdf763ff395_14 v71822cdf763ff395_15 v71822cdf763ff395_16 v71822cdf763ff395_17 q498 q500 r8_1_2 r8_1_3",
      "移位与符号扩展": "q499 q804",
      "乘法器与 Booth 编码": "v2832a484cf6d263d_5 v921f094dcd1708be_24 v921f094dcd1708be_36 q501 q502 q503 q805 q806 q807 q808 q985 r8_1_1",
      "补码除法": "q504 q505 q506 r8_1_0",
      "解析浮点数与 IEEE 754": "v921f094dcd1708be_26 v8f53de4eefce0b69_16 v0fc8666d99fc3d21_1 v71822cdf763ff395_11 v71822cdf763ff395_18 q507 q508 q809 q810 q811 q812",
      "浮点对阶、规格化与舍入": "v71822cdf763ff395_122 v71822cdf763ff395_123 q509 q813 q984",
      "全加器与进位计算": "v921f094dcd1708be_16 q510 q511 q512",
      "CRC 校验": "v71822cdf763ff395_74"
    },
    "8/2": {
      "Cache 映射与地址划分": "v2832a484cf6d263d_6 v2832a484cf6d263d_13 vbae2164c17078088_23 vbae2164c17078088_25 v921f094dcd1708be_30 v921f094dcd1708be_37 q483 q800 q987",
      "判断 Cache 命中与替换": "vbae2164c17078088_10 vbae2164c17078088_13 v0fc8666d99fc3d21_3 q485 q801 q803 r8_2_0 r8_2_4 r8_2_12",
      "计算平均访存时间": "v921f094dcd1708be_20 v8f53de4eefce0b69_17 q484 r8_2_10",
      "Cache 写回与直写": "q799 q802",
      "芯片扩展、译码与接线": "v2832a484cf6d263d_12 vbae2164c17078088_30 v8f53de4eefce0b69_22 v0fc8666d99fc3d21_7 v71822cdf763ff395_111 v71822cdf763ff395_113 q474 q475 q476",
      "交叉存储的编址与带宽": "v2832a484cf6d263d_7 vbae2164c17078088_17 v71822cdf763ff395_112 q478 q479 q986 r8_2_9",
      "DRAM 刷新与地址复用": "vbae2164c17078088_4 v921f094dcd1708be_6 v71822cdf763ff395_79 q477",
      "计算存储容量与地址线数": "v71822cdf763ff395_19 vbae2164c17078088_12 vbae2164c17078088_16 v921f094dcd1708be_5 v921f094dcd1708be_39 v8f53de4eefce0b69_12 v71822cdf763ff395_21 v71822cdf763ff395_22 v71822cdf763ff395_23 v71822cdf763ff395_72",
      "页表与 TLB 地址转换": "vbae2164c17078088_3 v8f53de4eefce0b69_2 q794 q795 q796 q797 q798 r8_2_1 r8_2_3 r8_2_5 r8_2_6 r8_2_7 r8_2_8 r8_2_11",
      "计算磁盘容量与访问时间": "vbae2164c17078088_26 vbae2164c17078088_29 v8f53de4eefce0b69_14 v71822cdf763ff395_59 v71822cdf763ff395_119 v71822cdf763ff395_120 v71822cdf763ff395_121 q486 q487 q488 r8_2_2",
      "区分存储介质与层次": "vbae2164c17078088_27 v921f094dcd1708be_17 v921f094dcd1708be_25 v921f094dcd1708be_33 v8f53de4eefce0b69_1 v8f53de4eefce0b69_13 v71822cdf763ff395_1 v71822cdf763ff395_20 v71822cdf763ff395_24 v71822cdf763ff395_25 v71822cdf763ff395_78 v71822cdf763ff395_80 v71822cdf763ff395_81 v71822cdf763ff395_82 v71822cdf763ff395_83 v71822cdf763ff395_84 v71822cdf763ff395_109",
      "存储器读写与控制信号": "vbae2164c17078088_20 v921f094dcd1708be_4 v921f094dcd1708be_14 v71822cdf763ff395_45 v71822cdf763ff395_77",
      "海明码的编码与纠错": "v71822cdf763ff395_73 q480 q481 q482"
    },
    "8/3": {
      "判断寻址方式与访存次数": "vbae2164c17078088_7 v921f094dcd1708be_10 v921f094dcd1708be_12 v0fc8666d99fc3d21_6 v71822cdf763ff395_26 v71822cdf763ff395_28 v71822cdf763ff395_29 v71822cdf763ff395_30 v71822cdf763ff395_31 v71822cdf763ff395_87",
      "求有效地址与操作数": "vbae2164c17078088_19 v71822cdf763ff395_32 q517 q518 q990 q991",
      "计算指令长度与操作码位数": "v2832a484cf6d263d_14 v921f094dcd1708be_31 v0fc8666d99fc3d21_8 v71822cdf763ff395_85 v71822cdf763ff395_114 v71822cdf763ff395_115 q513 r8_3_2 r8_3_6 r8_3_8",
      "扩展操作码分配": "v921f094dcd1708be_38 v71822cdf763ff395_27 v71822cdf763ff395_86 q514 q515",
      "取指与程序计数器变化": "vbae2164c17078088_1 v921f094dcd1708be_8 v921f094dcd1708be_9 v921f094dcd1708be_27 v8f53de4eefce0b69_3 v71822cdf763ff395_95 q516",
      "RISC 与指令系统": "v921f094dcd1708be_2 v8f53de4eefce0b69_8",
      "阅读机器代码与函数调用": "r8_3_0 r8_3_1 r8_3_3 r8_3_4 r8_3_5 r8_3_7"
    },
    "8/4": {
      "判断寄存器功能与位数": "v2832a484cf6d263d_8 vbae2164c17078088_21 v921f094dcd1708be_7 v71822cdf763ff395_38 v71822cdf763ff395_75 v71822cdf763ff395_91 q525 q767 q988",
      "区分指令周期、机器周期与时钟周期": "v921f094dcd1708be_11 v8f53de4eefce0b69_20 v71822cdf763ff395_35 v71822cdf763ff395_37 v71822cdf763ff395_40 v71822cdf763ff395_41 v71822cdf763ff395_94 v71822cdf763ff395_99",
      "写取指和执行的微操作": "v2832a484cf6d263d_16 vbae2164c17078088_18 v71822cdf763ff395_90 v71822cdf763ff395_92 v71822cdf763ff395_96 q526 q527",
      "数据通路与总线控制": "v921f094dcd1708be_32 v8f53de4eefce0b69_11 v71822cdf763ff395_64 q528 q529 q530 r8_4_0 r8_4_1 r8_4_2 r8_4_3 r8_4_4",
      "微指令编码与控制存储器容量": "vbae2164c17078088_9 vbae2164c17078088_28 v8f53de4eefce0b69_23 v71822cdf763ff395_36 v71822cdf763ff395_43 v71822cdf763ff395_97 q531 q532 q533 q766 q992",
      "微地址形成与转移": "v2832a484cf6d263d_15 v921f094dcd1708be_18 v71822cdf763ff395_42 v71822cdf763ff395_44 q764 q765 q768",
      "计算流水线吞吐率与加速比": "v921f094dcd1708be_28 vbae2164c17078088_8 vbae2164c17078088_14 v8f53de4eefce0b69_15 v8f53de4eefce0b69_18 v71822cdf763ff395_116 v71822cdf763ff395_117 q519 q520",
      "判断流水线冲突与停顿": "vbae2164c17078088_24 v8f53de4eefce0b69_4 q521",
      "CPU 部件与控制方式": "v2832a484cf6d263d_1 v921f094dcd1708be_0 v921f094dcd1708be_19 v921f094dcd1708be_22 v921f094dcd1708be_29 v8f53de4eefce0b69_6 v8f53de4eefce0b69_7 v8f53de4eefce0b69_10 v0fc8666d99fc3d21_2 v71822cdf763ff395_3 v71822cdf763ff395_13 v71822cdf763ff395_39 v71822cdf763ff395_63 v71822cdf763ff395_67 v71822cdf763ff395_70 v71822cdf763ff395_93"
    },
    "8/5": {
      "中断响应与向量地址": "v71822cdf763ff395_49 v2832a484cf6d263d_9 v8f53de4eefce0b69_9 v0fc8666d99fc3d21_4 v71822cdf763ff395_33 v71822cdf763ff395_50 v71822cdf763ff395_88",
      "判断中断优先级与写屏蔽字": "v2832a484cf6d263d_10 v71822cdf763ff395_51 v71822cdf763ff395_52 v71822cdf763ff395_53 v71822cdf763ff395_55 q522 q523 q524 q989",
      "DMA 传送与周期挪用": "v71822cdf763ff395_56 vbae2164c17078088_11 v8f53de4eefce0b69_21 v71822cdf763ff395_57 q492 q494",
      "查询和中断的 CPU 开销": "v71822cdf763ff395_105 q489 q490 q491 q493 r8_5_2",
      "比较外设控制方式": "vbae2164c17078088_22 v8f53de4eefce0b69_5 v71822cdf763ff395_58 v71822cdf763ff395_104",
      "总线仲裁与请求线数": "v0fc8666d99fc3d21_5 v71822cdf763ff395_107 q468 q469",
      "同步、异步与半同步通信": "v921f094dcd1708be_34 q470 r8_5_1",
      "计算总线带宽与传输时间": "v71822cdf763ff395_46 v71822cdf763ff395_118 q471 q472 q473 r8_5_0",
      "接口功能与端口编址": "v921f094dcd1708be_1 v71822cdf763ff395_47 v71822cdf763ff395_48 v71822cdf763ff395_54 v71822cdf763ff395_60 v71822cdf763ff395_61 v71822cdf763ff395_98 v71822cdf763ff395_101 v71822cdf763ff395_102 v71822cdf763ff395_103 v71822cdf763ff395_108"
    },
    "7/0": {
      "排列分组与古典概型": "v852070c113b46d7a_5 q155 q534 q535 q536 q537 q538",
      "无放回抽样": "v0628a5f3e78f7d5a_6 v852070c113b46d7a_10 q153",
      "事件的并、交、差与容斥": "v852070c113b46d7a_0 v852070c113b46d7a_6 vdb8d4bca93a8d196_1 veb247776f0e7c3fc_5 q150 q151 q152 q539 q540 q541 q543",
      "条件概率": "v611c2f262d145dc8_7 q154 q550 q552",
      "全概率公式": "v0628a5f3e78f7d5a_3 q156 q547",
      "贝叶斯公式求后验概率": "v611c2f262d145dc8_12 v806e9872a82d9276_12 veb247776f0e7c3fc_17 q157 q158 q544 q545 q546 q548 q975",
      "判断互斥与独立": "v0628a5f3e78f7d5a_5 v8efb1fcba260b699_1 v611c2f262d145dc8_6 q159 q542 q549 q551 q969",
      "两两独立与相互独立": "v611c2f262d145dc8_0 v806e9872a82d9276_0 q160 q161 q553",
      "串并联系统可靠性": "v8efb1fcba260b699_6",
      "独立重复试验": "v806e9872a82d9276_7"
    },
    "7/1": {
      "分布函数与跳跃点": "v0628a5f3e78f7d5a_4 v8efb1fcba260b699_2 v611c2f262d145dc8_1 v806e9872a82d9276_1 q162 q163 q164 q554 q555 q556 q557 q558",
      "密度归一化与区间概率": "v611c2f262d145dc8_13 v852070c113b46d7a_1 veb247776f0e7c3fc_1 veb247776f0e7c3fc_7 veb247776f0e7c3fc_15 q559 q560 q561 q976",
      "求变量变换后的分布": "v0628a5f3e78f7d5a_7 v611c2f262d145dc8_16 v806e9872a82d9276_8 veb247776f0e7c3fc_13 q165 q166 q167 q562 q563",
      "求离散分布律": "vdb8d4bca93a8d196_0 veb247776f0e7c3fc_6 q569",
      "二项分布与几何分布": "v8efb1fcba260b699_5 vdb8d4bca93a8d196_18 q168 q169 q570",
      "泊松分布的概率计算": "v852070c113b46d7a_7 q170 q571",
      "均匀分布": "q171 q566",
      "指数分布与无记忆性": "q173 q564 q565 q567 q568",
      "正态分布标准化": "v0628a5f3e78f7d5a_0 v0628a5f3e78f7d5a_2 v8efb1fcba260b699_0 v8efb1fcba260b699_12 q172 q573",
      "求期望、方差和二阶矩": "v852070c113b46d7a_2 q572 q970"
    },
    "7/2": {
      "补全联合分布表": "q179 q574 q575 q576 q977",
      "求边缘分布": "v0628a5f3e78f7d5a_10 v8efb1fcba260b699_11 v806e9872a82d9276_13 q580",
      "求条件分布": "q175 q178 q581",
      "判断两个变量是否独立": "vdb8d4bca93a8d196_2 v806e9872a82d9276_19 veb247776f0e7c3fc_0 q176 q577 q578 q582",
      "求协方差与相关性": "v0628a5f3e78f7d5a_11 v8efb1fcba260b699_10 v611c2f262d145dc8_14 v852070c113b46d7a_3 v852070c113b46d7a_13 v806e9872a82d9276_14",
      "由区域求联合密度和概率": "veb247776f0e7c3fc_12 q174 q180 q181 q579 q583 q589 q593",
      "求随机变量和的分布": "v611c2f262d145dc8_2 v611c2f262d145dc8_8 v852070c113b46d7a_15 v806e9872a82d9276_10 v806e9872a82d9276_15 veb247776f0e7c3fc_3 q182 q590 q591 q592",
      "最大值与最小值的分布": "q584 q585 q586 q587 q588",
      "多项分布与计数": "q177"
    },
    "7/3": {
      "利用期望线性性求均值": "vdb8d4bca93a8d196_5 q185 q601",
      "指示变量法求期望": "v852070c113b46d7a_8 veb247776f0e7c3fc_16 q594 q595 q596 q598",
      "求二阶矩与方差": "v806e9872a82d9276_9 v0628a5f3e78f7d5a_1 vdb8d4bca93a8d196_19 q973 q183 q184 q187 q599 q600 q603",
      "求线性组合的方差": "vdb8d4bca93a8d196_20 q186 q190 q604 q605 q607",
      "求协方差": "v0628a5f3e78f7d5a_9 v8efb1fcba260b699_4 v806e9872a82d9276_6 q188 q606 q608",
      "求相关系数": "vdb8d4bca93a8d196_16 veb247776f0e7c3fc_2 q189 q191 q609 q610",
      "判断独立与不相关": "v806e9872a82d9276_2 q597 q602 q611 q612 q613 q972 q978 q980",
      "拟合回归直线": "q237 q238 q239",
      "条件概率与分布计算": "vdb8d4bca93a8d196_21"
    },
    "7/4": {
      "切比雪夫不等式估算概率": "v611c2f262d145dc8_4 v611c2f262d145dc8_9 q193 q614 q615 q616 q617 q618 q974",
      "均值上界与马尔可夫不等式": "q192",
      "判断依概率收敛": "q194 q621 q623",
      "大数定律的应用": "v806e9872a82d9276_4 q619 q622",
      "总和与均值的正态近似": "v8efb1fcba260b699_13 v0628a5f3e78f7d5a_12 v852070c113b46d7a_12 v806e9872a82d9276_18 q195 q197 q624 q626 q627",
      "二项分布的连续性修正": "q196 q628 q629 q630 q632 q633",
      "计算标准误与样本量": "q620 q625 q631"
    },
    "7/5": {
      "判断是否为统计量": "v8efb1fcba260b699_9 v611c2f262d145dc8_5 q641",
      "计算样本均值与样本方差": "v8efb1fcba260b699_7 v852070c113b46d7a_16 q201 q202 q634 q635 q636 q637 q638 q642",
      "读直方图与箱线图": "q198 q199 q200",
      "求次序统计量的分布": "q203 q639 q640 q643",
      "构造卡方分布与自由度": "v852070c113b46d7a_9 veb247776f0e7c3fc_10 q205 q206 q208 q644 q645 q646 q647 q648",
      "构造 t 分布与自由度": "v8efb1fcba260b699_3 v852070c113b46d7a_4 q209 q649 q971",
      "构造 F 分布与自由度": "veb247776f0e7c3fc_8 q207 q650 q651 q652 q653",
      "正态样本均值的分布": "v611c2f262d145dc8_10 vdb8d4bca93a8d196_10 q204"
    },
    "7/6": {
      "求矩估计量": "v0628a5f3e78f7d5a_8 veb247776f0e7c3fc_4 veb247776f0e7c3fc_9 q210 q654 q655 q656 q657",
      "求最大似然估计": "v0628a5f3e78f7d5a_13 v852070c113b46d7a_14 vdb8d4bca93a8d196_22 veb247776f0e7c3fc_11 q211 q213 q659 q660",
      "同时求矩估计与最大似然估计": "v8efb1fcba260b699_14 v611c2f262d145dc8_15 q212 q658",
      "判断无偏性与计算均方误差": "v611c2f262d145dc8_17 v806e9872a82d9276_3 v806e9872a82d9276_16 q214 q215 q661 q662 q663",
      "均值的置信区间": "v0628a5f3e78f7d5a_14 veb247776f0e7c3fc_14 q216 q218 q664 q667 q668 q672",
      "方差与标准差的置信区间": "v806e9872a82d9276_11 q217 q669 q670 q671",
      "比例的置信区间": "q219 q220",
      "区间宽度与样本量": "q221 q665 q666 q673",
      "后验估计与重抽样": "vdb8d4bca93a8d196_13 vdb8d4bca93a8d196_14 vdb8d4bca93a8d196_24 vdb8d4bca93a8d196_30",
      "检验假设与估计条件": "vdb8d4bca93a8d196_7 vdb8d4bca93a8d196_29"
    },
    "7/7": {
      "判断原假设与拒绝域": "vdb8d4bca93a8d196_6 vdb8d4bca93a8d196_12 vdb8d4bca93a8d196_15 vdb8d4bca93a8d196_28 q224 q683",
      "用 p 值作判断": "v8efb1fcba260b699_8 vdb8d4bca93a8d196_8 vdb8d4bca93a8d196_9 q676 q677 q679 q680 q681 q682",
      "两类错误与检验功效": "v611c2f262d145dc8_3 vdb8d4bca93a8d196_11 v806e9872a82d9276_5 q222 q223 q674 q675 q678",
      "单总体均值的 Z 检验": "v0628a5f3e78f7d5a_15 v611c2f262d145dc8_11 q684 q685 q686 q687",
      "单总体均值的 t 检验": "v8efb1fcba260b699_15 v852070c113b46d7a_11 vdb8d4bca93a8d196_3 v806e9872a82d9276_17 q228 q688 q689 q979",
      "双样本均值与配对检验": "vdb8d4bca93a8d196_26 q229 q230 q690 q691 q692 q693",
      "方差检验与方差比": "q231 q232 q233",
      "卡方拟合优度检验": "vdb8d4bca93a8d196_25 q225 q226 q227",
      "单因素方差分析": "q234 q235 q236",
      "先验赔率与后验概率": "vdb8d4bca93a8d196_4 vdb8d4bca93a8d196_23",
      "比例检验": "vdb8d4bca93a8d196_27"
    },
    "7/rest": {
      "判断回归模型是否线性": "vdb8d4bca93a8d196_17"
    },
    "12/0": {
      "马克思主义的形成与理论来源": "v45af5c5672905ecf_1 v3f35166c6d8e6c4d_1 v949bacb7b9704ffc_0 v3f687a88cdb6c071_30 q327 q328 q1030",
      "马克思主义的内涵与特征": "v1525b3ac475aa23b_42 v7c5609ce7855f79b_5 v09ae0c4d52421418_30 v07a65c59fa76e69a_1 v795b0caec2c09312_35 v3f687a88cdb6c071_1",
      "哲学基本问题与可知论": "v1525b3ac475aa23b_0 v45af5c5672905ecf_0 v7c5609ce7855f79b_3 v09ae0c4d52421418_4 v795b0caec2c09312_2 q331 q1029",
      "辨别唯物主义与唯心主义": "v09ae0c4d52421418_1 v09ae0c4d52421418_31 v795b0caec2c09312_6 v795b0caec2c09312_7 v795b0caec2c09312_36 v949bacb7b9704ffc_7 vde151245670b6e2d_8 v07a65c59fa76e69a_3 v795b0caec2c09312_1 v795b0caec2c09312_12 v949bacb7b9704ffc_1",
      "物质范畴与客观实在性": "v45af5c5672905ecf_15 v17fd7b88f306f816_6 v09ae0c4d52421418_40 v07a65c59fa76e69a_2 v795b0caec2c09312_3 v795b0caec2c09312_37 v795b0caec2c09312_50 v3f687a88cdb6c071_3",
      "运动、静止与时空": "v1525b3ac475aa23b_1 v3f35166c6d8e6c4d_3 v3f35166c6d8e6c4d_4 v795b0caec2c09312_5 v795b0caec2c09312_38",
      "意识的起源与作用": "v3f35166c6d8e6c4d_7 vde151245670b6e2d_2 vde151245670b6e2d_3 v09ae0c4d52421418_3 v949bacb7b9704ffc_20 v3f687a88cdb6c071_2 q330",
      "客观规律与主观能动性": "v09ae0c4d52421418_2 v09ae0c4d52421418_45 v795b0caec2c09312_4 v3f687a88cdb6c071_19 q332 q1031",
      "人的本质与历史观": "v1525b3ac475aa23b_6 ve112500a1ac9a224_16 v795b0caec2c09312_26 v795b0caec2c09312_28",
      "实践和理论的关系": "q329"
    },
    "12/1": {
      "联系的条件与系统整体": "v1525b3ac475aa23b_2 v7c5609ce7855f79b_10 v09ae0c4d52421418_5 v07a65c59fa76e69a_4 v795b0caec2c09312_8 q335 q338 q915 q916 q917 q918",
      "量变、质变与度": "v1525b3ac475aa23b_3 v1525b3ac475aa23b_32 v45af5c5672905ecf_4 v795b0caec2c09312_44 v795b0caec2c09312_51 v3f687a88cdb6c071_21 v795b0caec2c09312_52 q339 q341 q914 q924 q926 q928",
      "辩证否定与扬弃": "v45af5c5672905ecf_5 v3f687a88cdb6c071_5 q340 q925 q927 q1032",
      "矛盾的同一性与斗争性": "v1525b3ac475aa23b_40 v45af5c5672905ecf_2 v3f35166c6d8e6c4d_5 v3f35166c6d8e6c4d_24 vde151245670b6e2d_17 v07a65c59fa76e69a_5 v795b0caec2c09312_11 v3f687a88cdb6c071_20 q336",
      "矛盾的普遍性与特殊性": "vde151245670b6e2d_4 vde151245670b6e2d_5 vde151245670b6e2d_6 vde151245670b6e2d_21 vde151245670b6e2d_31 v09ae0c4d52421418_6 v949bacb7b9704ffc_24 v3f687a88cdb6c071_33 q337 q920 q923",
      "主要矛盾与矛盾的主要方面": "v7c5609ce7855f79b_7 v09ae0c4d52421418_7 q919 q921 q922",
      "规律与主观能动性": "v45af5c5672905ecf_3 v45af5c5672905ecf_20 v17fd7b88f306f816_7 vde151245670b6e2d_19 v09ae0c4d52421418_32 v795b0caec2c09312_39 v3f687a88cdb6c071_31",
      "发展与新旧事物": "v795b0caec2c09312_10 v949bacb7b9704ffc_2 v949bacb7b9704ffc_3 v3f687a88cdb6c071_4",
      "原因与结果、内容与形式": "v795b0caec2c09312_9 q333 q334"
    },
    "12/2": {
      "区分实践的形式与特征": "v1525b3ac475aa23b_10 v1525b3ac475aa23b_31 v3f35166c6d8e6c4d_29",
      "实践是认识的基础": "v3f35166c6d8e6c4d_22 v17fd7b88f306f816_0 vde151245670b6e2d_7 v09ae0c4d52421418_10 v07a65c59fa76e69a_6 v795b0caec2c09312_14 v949bacb7b9704ffc_4 v795b0caec2c09312_56 q342 q343 q931",
      "区分感性认识和理性认识": "v1525b3ac475aa23b_13 vde151245670b6e2d_9 v09ae0c4d52421418_11 v949bacb7b9704ffc_16 q929",
      "认识的两次飞跃与反复性": "v45af5c5672905ecf_16 v795b0caec2c09312_13 v795b0caec2c09312_15 q344 q930 q932 q933 q937 q1036",
      "实践检验真理": "v45af5c5672905ecf_7 v3f35166c6d8e6c4d_8 v3f35166c6d8e6c4d_10 vde151245670b6e2d_10 v09ae0c4d52421418_13 v795b0caec2c09312_40 q934 q938 q1034",
      "真理的客观性、绝对性与相对性": "v17fd7b88f306f816_8 v09ae0c4d52421418_41 v07a65c59fa76e69a_10 v949bacb7b9704ffc_21 v3f687a88cdb6c071_36 q345 q935 q936 q1038",
      "真理与价值的关系": "v1525b3ac475aa23b_18 v3f35166c6d8e6c4d_30 v7c5609ce7855f79b_9 v3f687a88cdb6c071_34 q346 q347",
      "辨别认识论观点": "v3f35166c6d8e6c4d_6 v3f35166c6d8e6c4d_25 v09ae0c4d52421418_0 v09ae0c4d52421418_12 v09ae0c4d52421418_33 v795b0caec2c09312_0 v949bacb7b9704ffc_8 v949bacb7b9704ffc_15 v3f687a88cdb6c071_22",
      "党的思想路线与群众观点": "v17fd7b88f306f816_9 v3f687a88cdb6c071_28",
      "认识和利用客观规律": "v1525b3ac475aa23b_4 vde151245670b6e2d_20 v795b0caec2c09312_29"
    },
    "12/3": {
      "区分社会存在与社会意识": "v3f35166c6d8e6c4d_28 vde151245670b6e2d_11 vde151245670b6e2d_23 v7c5609ce7855f79b_6 v949bacb7b9704ffc_5 q939 q941 q942 q1037",
      "社会意识的相对独立性": "v1525b3ac475aa23b_39 v45af5c5672905ecf_17 q350 q940 q943",
      "区分生产力与生产关系": "v1525b3ac475aa23b_11 v1525b3ac475aa23b_12 v45af5c5672905ecf_6 ve112500a1ac9a224_1 ve112500a1ac9a224_2 ve112500a1ac9a224_11 v17fd7b88f306f816_1 v17fd7b88f306f816_10 vde151245670b6e2d_16 v09ae0c4d52421418_15 v795b0caec2c09312_16 v795b0caec2c09312_17 v795b0caec2c09312_20 v795b0caec2c09312_24 v3f687a88cdb6c071_0 v3f687a88cdb6c071_6 q349 q354 q944 q945 q946 q948 q1033",
      "经济基础与上层建筑": "ve112500a1ac9a224_3 ve112500a1ac9a224_12 vde151245670b6e2d_33 v09ae0c4d52421418_17 v795b0caec2c09312_21 v795b0caec2c09312_23 v795b0caec2c09312_53 v3f687a88cdb6c071_7 q947",
      "社会基本矛盾与发展动力": "ve112500a1ac9a224_10 ve112500a1ac9a224_13 vde151245670b6e2d_12 v795b0caec2c09312_25 v795b0caec2c09312_27 v3f687a88cdb6c071_24",
      "社会革命与改革": "v3f35166c6d8e6c4d_20 ve112500a1ac9a224_5 vde151245670b6e2d_24 v07a65c59fa76e69a_7 q352",
      "群众与历史人物的作用": "v949bacb7b9704ffc_14 ve112500a1ac9a224_18 v1525b3ac475aa23b_33 v3f35166c6d8e6c4d_23 ve112500a1ac9a224_4 ve112500a1ac9a224_8 ve112500a1ac9a224_19 v949bacb7b9704ffc_17 v949bacb7b9704ffc_22 q351 q353 q949 q951 q953",
      "科技转化为生产力": "v45af5c5672905ecf_21 v3f35166c6d8e6c4d_9 ve112500a1ac9a224_6 ve112500a1ac9a224_14 ve112500a1ac9a224_15 ve112500a1ac9a224_20 v07a65c59fa76e69a_13 v795b0caec2c09312_19 v949bacb7b9704ffc_25 q355 q356 q950 q1039",
      "地理环境、人口与物质生产": "v1525b3ac475aa23b_7 ve112500a1ac9a224_0 ve112500a1ac9a224_17 v09ae0c4d52421418_14 v09ae0c4d52421418_34 v07a65c59fa76e69a_12 v795b0caec2c09312_18 v795b0caec2c09312_42 v3f687a88cdb6c071_23 q348 q952",
      "辨别唯物史观与英雄史观": "v1525b3ac475aa23b_9 v1525b3ac475aa23b_41 ve112500a1ac9a224_9 vde151245670b6e2d_0 v7c5609ce7855f79b_1 v795b0caec2c09312_41 v949bacb7b9704ffc_6 v3f687a88cdb6c071_8",
      "阶级、劳动与价值": "vde151245670b6e2d_22"
    },
    "12/4": {
      "商品的二因素与劳动二重性": "v1525b3ac475aa23b_15 v45af5c5672905ecf_22 v3f35166c6d8e6c4d_21 v17fd7b88f306f816_2 vde151245670b6e2d_14 v09ae0c4d52421418_18 v09ae0c4d52421418_37 v795b0caec2c09312_54 v949bacb7b9704ffc_11 q357 q954 q957",
      "私人劳动与社会劳动": "v1525b3ac475aa23b_14 v45af5c5672905ecf_8 v3f35166c6d8e6c4d_27 vde151245670b6e2d_13 v09ae0c4d52421418_19 v3f687a88cdb6c071_9",
      "计算社会必要劳动时间与价值量": "v1525b3ac475aa23b_17 v09ae0c4d52421418_36 v949bacb7b9704ffc_10 v3f687a88cdb6c071_11 v3f687a88cdb6c071_35 q359 q955 q956 q958",
      "区分货币职能与价值规律": "vde151245670b6e2d_25 vde151245670b6e2d_29 v07a65c59fa76e69a_8 v949bacb7b9704ffc_23 v3f687a88cdb6c071_10 v3f687a88cdb6c071_26 q358",
      "劳动力商品与工资": "v1525b3ac475aa23b_37 v1525b3ac475aa23b_16 v45af5c5672905ecf_9 v3f35166c6d8e6c4d_15 ve112500a1ac9a224_21 vde151245670b6e2d_32 v09ae0c4d52421418_20 v09ae0c4d52421418_35 v795b0caec2c09312_30 v949bacb7b9704ffc_12 v949bacb7b9704ffc_18 v3f687a88cdb6c071_12 v3f687a88cdb6c071_13 q361 q362",
      "剩余价值的来源": "v17fd7b88f306f816_3 v09ae0c4d52421418_21 v09ae0c4d52421418_42 v795b0caec2c09312_31 v795b0caec2c09312_46 q1040",
      "区分绝对、相对与超额剩余价值": "v1525b3ac475aa23b_34 v3f35166c6d8e6c4d_12 v7c5609ce7855f79b_4 v09ae0c4d52421418_16 v09ae0c4d52421418_23 v795b0caec2c09312_33 q364 q962",
      "计算剩余价值率和利润率": "v1525b3ac475aa23b_36 v3f35166c6d8e6c4d_13 v09ae0c4d52421418_26 q360 q363 q365 q959 q960 q961 q963 q968",
      "区分不变、可变与固定、流动资本": "v3f35166c6d8e6c4d_14 v7c5609ce7855f79b_2 v09ae0c4d52421418_22 v09ae0c4d52421418_25 v09ae0c4d52421418_43 v795b0caec2c09312_32 v795b0caec2c09312_45 v795b0caec2c09312_48 v3f687a88cdb6c071_27 q367 q965 q966",
      "资本循环与周转次数": "v1525b3ac475aa23b_35 v45af5c5672905ecf_10 v09ae0c4d52421418_8 v09ae0c4d52421418_24 v795b0caec2c09312_34 v795b0caec2c09312_47 v3f687a88cdb6c071_25 q366 q964 q967 q1035",
      "资本积累与有机构成": "v1525b3ac475aa23b_8 v1525b3ac475aa23b_44 v3f35166c6d8e6c4d_11 v3f687a88cdb6c071_14 q368",
      "两大部类与社会再生产": "v09ae0c4d52421418_9 v3f687a88cdb6c071_16 q369",
      "经济危机与相对过剩": "v1525b3ac475aa23b_20 v3f35166c6d8e6c4d_2 v09ae0c4d52421418_47 v949bacb7b9704ffc_9 q370 q371",
      "利润分配与地租": "v1525b3ac475aa23b_19 v1525b3ac475aa23b_21 v1525b3ac475aa23b_22 v09ae0c4d52421418_38",
      "垄断与金融资本": "vde151245670b6e2d_26"
    },
    "12/5": {
      "垄断的形成与竞争": "v45af5c5672905ecf_11 v3f35166c6d8e6c4d_16 v1525b3ac475aa23b_23 v1525b3ac475aa23b_43 v3f35166c6d8e6c4d_18 vde151245670b6e2d_27 vde151245670b6e2d_30 v949bacb7b9704ffc_13 v3f687a88cdb6c071_37 q372 q373",
      "金融资本与国家干预": "vde151245670b6e2d_15 v09ae0c4d52421418_27 v09ae0c4d52421418_28 v09ae0c4d52421418_44 v3f687a88cdb6c071_15",
      "经济全球化的表现和影响": "v1525b3ac475aa23b_24 v45af5c5672905ecf_12 v3f35166c6d8e6c4d_17 v09ae0c4d52421418_29 v07a65c59fa76e69a_9 q374",
      "当代资本主义的变化与趋势": "v45af5c5672905ecf_18 v3f35166c6d8e6c4d_0 v3f35166c6d8e6c4d_26 v795b0caec2c09312_57",
      "空想社会主义与科学社会主义": "v45af5c5672905ecf_13 vde151245670b6e2d_1 v07a65c59fa76e69a_0 v3f687a88cdb6c071_17 v3f687a88cdb6c071_29 q375 q377",
      "社会主义革命与发展道路": "v1525b3ac475aa23b_25 v1525b3ac475aa23b_29 v17fd7b88f306f816_4 v09ae0c4d52421418_46 v795b0caec2c09312_55 v3f687a88cdb6c071_18 q376",
      "社会主义制度与改革": "v1525b3ac475aa23b_26 v1525b3ac475aa23b_27 v1525b3ac475aa23b_30 v1525b3ac475aa23b_38 v7c5609ce7855f79b_8 v07a65c59fa76e69a_11 v795b0caec2c09312_43",
      "共产主义的基本特征": "v1525b3ac475aa23b_28 v45af5c5672905ecf_14 v45af5c5672905ecf_19 vde151245670b6e2d_18 vde151245670b6e2d_28 v7c5609ce7855f79b_0 v09ae0c4d52421418_39 v795b0caec2c09312_49 v949bacb7b9704ffc_19 q379",
      "人的全面发展与共同理想": "v3f35166c6d8e6c4d_19 v17fd7b88f306f816_5 vde151245670b6e2d_34 q378 q380",
      "社会形态与历史规律": "v1525b3ac475aa23b_5 ve112500a1ac9a224_7 v795b0caec2c09312_22",
      "马克思主义的理论与实践": "v3f687a88cdb6c071_32"
    },
    "11/0": {
      "求初相与写振动方程": "vea510ca4299c07de_20 vb9257ba2b6e90f9a_0 vb9257ba2b6e90f9a_13 v836fcb9d1dfd3f09_0 v836fcb9d1dfd3f09_1 v40c1a3fa5c9f612a_25 v40c1a3fa5c9f612a_29 vce06f5581fb6852f_3 q241 q824 q826 q828",
      "求振子的位移、速度和加速度": "vd7aa348a1276c7f4_3 v6c5fe4f6f263072e_1 vea510ca4299c07de_0 vd328177b83d90bbf_3 q242 q825 q827",
      "计算动能、势能与总能量": "v6c5fe4f6f263072e_2 v6c5fe4f6f263072e_17 vea510ca4299c07de_15 v40c1a3fa5c9f612a_2 v40c1a3fa5c9f612a_17 v40c1a3fa5c9f612a_26 vce06f5581fb6852f_4 va51060b38e87c0df_9 vb9257ba2b6e90f9a_10 vb9257ba2b6e90f9a_11 q244 q829 q830 q836 q1019",
      "同频振动的合成与相位差": "v6c5fe4f6f263072e_6 v40c1a3fa5c9f612a_6 v40c1a3fa5c9f612a_23 q246 q248",
      "单摆与复摆的周期": "v6c5fe4f6f263072e_13 vea510ca4299c07de_10 v836fcb9d1dfd3f09_12 q243 q245",
      "弹簧振子的周期和等效劲度": "v6c5fe4f6f263072e_25 v40c1a3fa5c9f612a_13 v40c1a3fa5c9f612a_28 q240 q831 q832 q833",
      "求通过指定位移的时间": "v40c1a3fa5c9f612a_1 v40c1a3fa5c9f612a_20 q1018",
      "判定阻尼与共振": "q249 q250 q251 q834 q837",
      "拍频与拍周期": "vb9257ba2b6e90f9a_6 q247 q835 q838"
    },
    "11/1": {
      "波长、频率和波速换算": "vd7aa348a1276c7f4_19 v6c5fe4f6f263072e_5 q252 q839 q840 q850",
      "写波函数与判断传播方向": "v836fcb9d1dfd3f09_3 vce06f5581fb6852f_12 vd7aa348a1276c7f4_8 v6c5fe4f6f263072e_27 vea510ca4299c07de_21 vb9257ba2b6e90f9a_5 v836fcb9d1dfd3f09_4 v40c1a3fa5c9f612a_30 vce06f5581fb6852f_22 q253 q254 q842 q843",
      "求相位差与干涉强弱": "vea510ca4299c07de_12 vd7aa348a1276c7f4_4 vd7aa348a1276c7f4_12 v6c5fe4f6f263072e_7 v6c5fe4f6f263072e_23 vea510ca4299c07de_6 vb9257ba2b6e90f9a_1 v40c1a3fa5c9f612a_7 v40c1a3fa5c9f612a_27 q1023 q259 q260 q841",
      "驻波的波节、波腹与弦振动": "v6c5fe4f6f263072e_18 vea510ca4299c07de_11 vb9257ba2b6e90f9a_14 v836fcb9d1dfd3f09_13 v40c1a3fa5c9f612a_18 q255 q256 q257 q844 q845 q846 q847 q848",
      "多普勒效应求接收频率": "v6c5fe4f6f263072e_22 v6c5fe4f6f263072e_26 vea510ca4299c07de_1 vb9257ba2b6e90f9a_2 v836fcb9d1dfd3f09_2 vd328177b83d90bbf_0 q851 q852 q853 q1028",
      "声强、波的能量与衰减": "va51060b38e87c0df_6 vce06f5581fb6852f_5 v40c1a3fa5c9f612a_5 v40c1a3fa5c9f612a_16 vce06f5581fb6852f_13 v4709c2f8449709d7_18 q258 q849",
      "区分波的类型与传播条件": "v6c5fe4f6f263072e_15 v6c5fe4f6f263072e_16 v40c1a3fa5c9f612a_15 v40c1a3fa5c9f612a_22 vd328177b83d90bbf_19"
    },
    "11/2": {
      "判断反射相变与半波损失": "vd7aa348a1276c7f4_13 v6c5fe4f6f263072e_24 vb9257ba2b6e90f9a_9 v836fcb9d1dfd3f09_6 v40c1a3fa5c9f612a_3 v40c1a3fa5c9f612a_19 v08d9cf658090f097_7 v08d9cf658090f097_9 v08d9cf658090f097_19 vd328177b83d90bbf_24 q278 q869 q871 q1020",
      "双缝条纹间距与级次": "v6c5fe4f6f263072e_0 v836fcb9d1dfd3f09_14 vc4f1f612985bb7c6_0 v4e210876258ed8fb_0 v4e210876258ed8fb_16 v1d45bd4bf3e7a889_0 vd328177b83d90bbf_6 q854 q855 q858",
      "双缝插片与条纹移动": "v6c5fe4f6f263072e_21 vea510ca4299c07de_16 q263 q856 q857",
      "劈尖干涉求夹角与厚度": "v6c5fe4f6f263072e_8 v6c5fe4f6f263072e_28 vb9257ba2b6e90f9a_8 v40c1a3fa5c9f612a_0 v40c1a3fa5c9f612a_8 vc4f1f612985bb7c6_4 v1d45bd4bf3e7a889_1 q279 q874 q876 q1017",
      "牛顿环半径与级次": "vc4f1f612985bb7c6_3 v6c5fe4f6f263072e_14 v40c1a3fa5c9f612a_14 v1d45bd4bf3e7a889_3 v08d9cf658090f097_8 q280 q875 q877 q878",
      "薄膜厚度与干涉明暗": "v6c5fe4f6f263072e_3 v6c5fe4f6f263072e_19 v40c1a3fa5c9f612a_24 vc4f1f612985bb7c6_1 v4e210876258ed8fb_1 v1d45bd4bf3e7a889_16 v08d9cf658090f097_10 q276 q277 q870 q872 q873",
      "迈克耳孙干涉仪数条纹": "v40c1a3fa5c9f612a_21 v4e210876258ed8fb_5 q281 q282 q283 q284",
      "求光程与光程差": "vb9257ba2b6e90f9a_3 v08d9cf658090f097_18 q261 q262",
      "相干条件与条纹对比度": "v08d9cf658090f097_13 v08d9cf658090f097_14 vb9257ba2b6e90f9a_7 v836fcb9d1dfd3f09_5 v08d9cf658090f097_15 v08d9cf658090f097_17 v08d9cf658090f097_22",
      "全反射与折射率": "v08d9cf658090f097_20 v08d9cf658090f097_21 v08d9cf658090f097_2 v08d9cf658090f097_4",
      "等倾干涉与多光束干涉": "v08d9cf658090f097_6 v08d9cf658090f097_11 v08d9cf658090f097_23 v08d9cf658090f097_5 v08d9cf658090f097_12 vd328177b83d90bbf_17"
    },
    "11/3": {
      "单缝衍射求暗纹位置与中央宽度": "vea510ca4299c07de_22 vb9257ba2b6e90f9a_16 v40c1a3fa5c9f612a_12 v40c1a3fa5c9f612a_32 v4e210876258ed8fb_3 v1d45bd4bf3e7a889_2 vd328177b83d90bbf_26 q264 q860 q1027",
      "半波带数与光程差": "v6c5fe4f6f263072e_9 v6c5fe4f6f263072e_29 vea510ca4299c07de_7 vb9257ba2b6e90f9a_12 v40c1a3fa5c9f612a_9 vc4f1f612985bb7c6_15 q265 q1024",
      "光栅主极大与缺级": "vb9257ba2b6e90f9a_15 v836fcb9d1dfd3f09_15 vc4f1f612985bb7c6_2 v4e210876258ed8fb_2 v1d45bd4bf3e7a889_17 vd328177b83d90bbf_10 q266 q267 q268 q859 q861 q862 q863",
      "光栅分辨本领": "q269",
      "圆孔衍射与瑞利判据": "vb9257ba2b6e90f9a_4 v4e210876258ed8fb_4 v6c5fe4f6f263072e_11 v836fcb9d1dfd3f09_7 v40c1a3fa5c9f612a_11 vc4f1f612985bb7c6_5 v1d45bd4bf3e7a889_4 q270 q271 q272",
      "马吕斯定律求透射光强": "v6c5fe4f6f263072e_4 v6c5fe4f6f263072e_30 vea510ca4299c07de_17 v836fcb9d1dfd3f09_9 v40c1a3fa5c9f612a_4 v40c1a3fa5c9f612a_31 vc4f1f612985bb7c6_16 v4e210876258ed8fb_6 q273 q864 q865 q868 q1021",
      "布儒斯特角与折射角": "v6c5fe4f6f263072e_12 vea510ca4299c07de_5 v836fcb9d1dfd3f09_8 vc4f1f612985bb7c6_6 v4e210876258ed8fb_17 v1d45bd4bf3e7a889_6 v08d9cf658090f097_1 v08d9cf658090f097_16 q274 q866 q1022",
      "判断偏振状态与起偏方式": "v6c5fe4f6f263072e_10 v6c5fe4f6f263072e_20 vea510ca4299c07de_2 v1d45bd4bf3e7a889_5 v08d9cf658090f097_0 vd328177b83d90bbf_21 q275 q867"
    },
    "11/4": {
      "理想气体状态方程与压强": "vd7aa348a1276c7f4_9 vc4f1f612985bb7c6_8 vc4f1f612985bb7c6_17 vce06f5581fb6852f_6 vce06f5581fb6852f_15 v4e210876258ed8fb_7 v1d45bd4bf3e7a889_7 vbd2039d3c9ea9c1a_1 vbd2039d3c9ea9c1a_14 q285 q883",
      "自由度、内能与摩尔热容": "vd7aa348a1276c7f4_14 vd7aa348a1276c7f4_15 vd7aa348a1276c7f4_20 vea510ca4299c07de_8 v836fcb9d1dfd3f09_10 vc4f1f612985bb7c6_7 vce06f5581fb6852f_21 v4e210876258ed8fb_18 vbd2039d3c9ea9c1a_3 vbd2039d3c9ea9c1a_9 vbd2039d3c9ea9c1a_12 vbd2039d3c9ea9c1a_16 q286 q291",
      "三种速率与速率分布": "vea510ca4299c07de_23 v836fcb9d1dfd3f09_11 v4e210876258ed8fb_19 vbd2039d3c9ea9c1a_2 vbd2039d3c9ea9c1a_11 vbd2039d3c9ea9c1a_13 vea510ca4299c07de_18 vc4f1f612985bb7c6_20 q288 q289 q880 q881 q882",
      "分子平均动能与温度": "vce06f5581fb6852f_7 v1d45bd4bf3e7a889_18 vbd2039d3c9ea9c1a_0 q287",
      "平均自由程与碰撞频率": "vea510ca4299c07de_13 v4e210876258ed8fb_8 v1d45bd4bf3e7a889_8 q290",
      "判断吸放热与计算功": "vea510ca4299c07de_14 v1d45bd4bf3e7a889_9 vbd2039d3c9ea9c1a_18 vbd2039d3c9ea9c1a_10 q884",
      "等温、等容与等压过程": "vce06f5581fb6852f_14 v4e210876258ed8fb_9 vbd2039d3c9ea9c1a_17 q292 q885 q887",
      "绝热过程与自由膨胀": "vea510ca4299c07de_19 vbd2039d3c9ea9c1a_8 q293 q299 q886",
      "读 p–V 图与计算循环净功": "vc4f1f612985bb7c6_18 v1d45bd4bf3e7a889_19 vbd2039d3c9ea9c1a_6 vbd2039d3c9ea9c1a_15 q294 q295 q296 q888",
      "热机效率、卡诺循环与制冷": "vd7aa348a1276c7f4_5 vea510ca4299c07de_9 vc4f1f612985bb7c6_10 vce06f5581fb6852f_16 v4e210876258ed8fb_10 v1d45bd4bf3e7a889_10 q297 q298 q889 q890 q891 q1025 q1026",
      "熵变与可逆性": "vc4f1f612985bb7c6_9 v1d45bd4bf3e7a889_11 vbd2039d3c9ea9c1a_4 vbd2039d3c9ea9c1a_5 q879 q892 q893",
      "热力学定律与永动机": "vea510ca4299c07de_3 vea510ca4299c07de_4 vbd2039d3c9ea9c1a_7"
    },
    "11/5": {
      "时间膨胀与长度收缩": "vc4f1f612985bb7c6_11 v4e210876258ed8fb_11 v1d45bd4bf3e7a889_20 q300 q301",
      "相对论能量、动量与做功": "vc4f1f612985bb7c6_19 v4e210876258ed8fb_20 v1d45bd4bf3e7a889_12 v1d45bd4bf3e7a889_21 q303 q304 q305",
      "求光子能量与动量": "vc4f1f612985bb7c6_12 v4e210876258ed8fb_12 v1d45bd4bf3e7a889_13 v08d9cf658090f097_3 q307",
      "光电效应与遏止电压": "vc4f1f612985bb7c6_13 q309 q310 q311",
      "氢原子能级跃迁与谱线": "v4e210876258ed8fb_14 v4e210876258ed8fb_15 v1d45bd4bf3e7a889_15 q312 q313 q314",
      "康普顿散射": "v1d45bd4bf3e7a889_14 q308",
      "物质波与不确定关系": "v4e210876258ed8fb_21 q315 q317",
      "热辐射与量子化": "vc4f1f612985bb7c6_14 v4e210876258ed8fb_13 q306 q316",
      "衰变与核反应": "q318 q319 q320",
      "多普勒频移": "q302",
      "圆周运动与角动量": "vad02f9872fe47123_15"
    },
    "11/6": {
      "电通量与高斯定理": "v847b428ef8294108_8 v847b428ef8294108_14 v3054357f9acb907c_3 v3054357f9acb907c_12 v63d0d36800b281ba_2 v63d0d36800b281ba_4 v63d0d36800b281ba_6 v4709c2f8449709d7_17 vd328177b83d90bbf_8 vd328177b83d90bbf_11 vad02f9872fe47123_2 v214bc49e00a29189_3 v214bc49e00a29189_12 v214bc49e00a29189_15 v38dbcd24d21d68ff_5 v38dbcd24d21d68ff_10 v38dbcd24d21d68ff_17 q894 q897",
      "电荷叠加求场强": "va51060b38e87c0df_3 v3054357f9acb907c_17 v63d0d36800b281ba_26 v4709c2f8449709d7_5 v4709c2f8449709d7_9 vad02f9872fe47123_10 vad02f9872fe47123_11 vad02f9872fe47123_20 v16f487ea3491cb47_12 v16f487ea3491cb47_18 v214bc49e00a29189_9 v38dbcd24d21d68ff_0 v38dbcd24d21d68ff_4 v38dbcd24d21d68ff_11 v38dbcd24d21d68ff_13 v38dbcd24d21d68ff_18",
      "电势、电势差与电场力做功": "v847b428ef8294108_1 v847b428ef8294108_2 v3054357f9acb907c_2 v63d0d36800b281ba_25 v4709c2f8449709d7_4 vd328177b83d90bbf_5 vd328177b83d90bbf_7 vd328177b83d90bbf_18 vad02f9872fe47123_1 vad02f9872fe47123_14 vad02f9872fe47123_22 v16f487ea3491cb47_2 v16f487ea3491cb47_15 v214bc49e00a29189_2 v214bc49e00a29189_17 v38dbcd24d21d68ff_3 q321 q322 q896",
      "导体静电平衡与电荷分布": "v847b428ef8294108_3 v847b428ef8294108_17 vce06f5581fb6852f_9 v3054357f9acb907c_7 v63d0d36800b281ba_3 v63d0d36800b281ba_13 v63d0d36800b281ba_27 v77134f761dfe51d6_0 v4709c2f8449709d7_0 v4709c2f8449709d7_1 v4709c2f8449709d7_8 v4709c2f8449709d7_10 vd328177b83d90bbf_15 vad02f9872fe47123_21 v16f487ea3491cb47_11 v16f487ea3491cb47_13 v214bc49e00a29189_8 v38dbcd24d21d68ff_1 v38dbcd24d21d68ff_2",
      "电介质极化与电位移": "v4709c2f8449709d7_16 v847b428ef8294108_13 vce06f5581fb6852f_8 v63d0d36800b281ba_21",
      "电容器连接与储能": "v847b428ef8294108_18 vce06f5581fb6852f_17 vce06f5581fb6852f_19 v63d0d36800b281ba_12 v4709c2f8449709d7_25 v4709c2f8449709d7_26 vd328177b83d90bbf_9 vd328177b83d90bbf_25 vad02f9872fe47123_13 v38dbcd24d21d68ff_19 q899 q900 q901 q902 q903",
      "安培环路定理求磁场": "v847b428ef8294108_22 v847b428ef8294108_23 v3054357f9acb907c_8 v3054357f9acb907c_18 vd328177b83d90bbf_1 vd328177b83d90bbf_13 vad02f9872fe47123_16 v214bc49e00a29189_4 v214bc49e00a29189_13 v38dbcd24d21d68ff_15 v38dbcd24d21d68ff_20 v38dbcd24d21d68ff_21",
      "直导线和圆电流的磁场": "v847b428ef8294108_19 v3054357f9acb907c_4 v63d0d36800b281ba_7 v63d0d36800b281ba_30 v4709c2f8449709d7_6 v4709c2f8449709d7_23 vd328177b83d90bbf_23 vad02f9872fe47123_5 vad02f9872fe47123_6 vad02f9872fe47123_23 v16f487ea3491cb47_3 v214bc49e00a29189_11 v38dbcd24d21d68ff_7 v38dbcd24d21d68ff_8 v38dbcd24d21d68ff_9 v38dbcd24d21d68ff_12 v38dbcd24d21d68ff_14",
      "磁通量与楞次定律": "va51060b38e87c0df_14 vce06f5581fb6852f_23 v3054357f9acb907c_13 vad02f9872fe47123_24 v16f487ea3491cb47_19 v214bc49e00a29189_14 v214bc49e00a29189_19 q326 q911 q912",
      "动生电动势": "v77134f761dfe51d6_1 v4709c2f8449709d7_27 vad02f9872fe47123_7 v16f487ea3491cb47_14 q325 q910",
      "感生电场与法拉第定律": "v3054357f9acb907c_9 v63d0d36800b281ba_5 v63d0d36800b281ba_14 v4709c2f8449709d7_12 v214bc49e00a29189_1 q909 q913",
      "带电粒子在磁场中的运动": "v3054357f9acb907c_14 v4709c2f8449709d7_11 vad02f9872fe47123_17 q904 q905 q907 q908",
      "安培力与磁力矩": "v847b428ef8294108_9 vd328177b83d90bbf_4 vd328177b83d90bbf_14 vad02f9872fe47123_4 v214bc49e00a29189_18 q906",
      "自感与互感": "v63d0d36800b281ba_15 ve5d8b941bf10b0c7_12 v4709c2f8449709d7_14 v4709c2f8449709d7_22 v4709c2f8449709d7_24 vad02f9872fe47123_8 vad02f9872fe47123_18 v38dbcd24d21d68ff_16 q324",
      "位移电流与麦克斯韦方程": "v63d0d36800b281ba_22 v4709c2f8449709d7_3 v4709c2f8449709d7_13 v4709c2f8449709d7_20 vad02f9872fe47123_9 vad02f9872fe47123_19 v38dbcd24d21d68ff_6",
      "霍尔效应与载流子运动": "v4709c2f8449709d7_19 vad02f9872fe47123_3 v16f487ea3491cb47_4",
      "直流电路的等效与计算": "ve5d8b941bf10b0c7_0 ve5d8b941bf10b0c7_3 ve5d8b941bf10b0c7_13 ve5d8b941bf10b0c7_14 v4709c2f8449709d7_2 v4709c2f8449709d7_7 vd328177b83d90bbf_16 vd328177b83d90bbf_20 vd328177b83d90bbf_22",
      "交流电的阻抗与相位": "ve5d8b941bf10b0c7_1 ve5d8b941bf10b0c7_2 ve5d8b941bf10b0c7_4 ve5d8b941bf10b0c7_5 ve5d8b941bf10b0c7_6 ve5d8b941bf10b0c7_7 ve5d8b941bf10b0c7_8 ve5d8b941bf10b0c7_9 ve5d8b941bf10b0c7_10 ve5d8b941bf10b0c7_11",
      "电场与磁场的基本性质": "v847b428ef8294108_4 v4709c2f8449709d7_15 v4709c2f8449709d7_21 vd328177b83d90bbf_2",
      "球壳内外的电场与电势": "vce06f5581fb6852f_18 v63d0d36800b281ba_10 vad02f9872fe47123_0 vad02f9872fe47123_12 v214bc49e00a29189_10 q323 q895 q898"
    },
    "11/7": {
      "由位矢求速度和加速度": "v847b428ef8294108_5 va51060b38e87c0df_4 va51060b38e87c0df_16 v3054357f9acb907c_0 va9189d4b313af158_0 vcbf508d8a2a62be7_6 vd4c37ced7f847215_25 v842da5d8c65447bd_20 v75c2c9f826c1dc6f_0 v75c2c9f826c1dc6f_5 v75c2c9f826c1dc6f_20 v3d8a5f7ad9b4cc66_23 vd328177b83d90bbf_12 v16f487ea3491cb47_5 v214bc49e00a29189_5 v214bc49e00a29189_6",
      "积分求速度与位移": "vd7aa348a1276c7f4_2 vd7aa348a1276c7f4_16 vd7aa348a1276c7f4_17 v847b428ef8294108_20 va51060b38e87c0df_7 v3054357f9acb907c_1 v3054357f9acb907c_10 v3054357f9acb907c_11 v3054357f9acb907c_15 v3054357f9acb907c_16 vcbf508d8a2a62be7_0 vcbf508d8a2a62be7_9 v842da5d8c65447bd_25 v842da5d8c65447bd_26 v3d8a5f7ad9b4cc66_20 v3d8a5f7ad9b4cc66_27 v16f487ea3491cb47_17 q1053",
      "消去时间求轨迹": "vd7aa348a1276c7f4_1 v847b428ef8294108_15 va51060b38e87c0df_1 v3d8a5f7ad9b4cc66_21 v214bc49e00a29189_0",
      "位移、路程与平均速度": "va51060b38e87c0df_15 va51060b38e87c0df_22 vd4c37ced7f847215_10 v75c2c9f826c1dc6f_21 v16f487ea3491cb47_7 v16f487ea3491cb47_8",
      "相对运动与参考系变换": "v3054357f9acb907c_5 vd4c37ced7f847215_13 v842da5d8c65447bd_10 v842da5d8c65447bd_22 v75c2c9f826c1dc6f_8 v75c2c9f826c1dc6f_24 v3d8a5f7ad9b4cc66_9 v16f487ea3491cb47_10",
      "平抛与斜抛运动": "va51060b38e87c0df_18 vd4c37ced7f847215_11 v842da5d8c65447bd_7 v75c2c9f826c1dc6f_11 v3d8a5f7ad9b4cc66_7 v3d8a5f7ad9b4cc66_10",
      "切向和法向加速度": "vd7aa348a1276c7f4_0 vd7aa348a1276c7f4_6 v847b428ef8294108_10 va51060b38e87c0df_10 va51060b38e87c0df_21 vce06f5581fb6852f_1 v63d0d36800b281ba_0 v63d0d36800b281ba_11 vcbf508d8a2a62be7_1 vd4c37ced7f847215_12 v842da5d8c65447bd_8 v75c2c9f826c1dc6f_10 v75c2c9f826c1dc6f_16 v3d8a5f7ad9b4cc66_0 v16f487ea3491cb47_0",
      "角速度与角加速度": "v847b428ef8294108_7 vce06f5581fb6852f_10 v63d0d36800b281ba_23 va9189d4b313af158_11 v16f487ea3491cb47_6",
      "受力分析与牛顿第二定律": "v847b428ef8294108_0 v847b428ef8294108_6 va51060b38e87c0df_11 va51060b38e87c0df_20 va9189d4b313af158_19 vcbf508d8a2a62be7_13 vd4c37ced7f847215_7 vd4c37ced7f847215_30 v842da5d8c65447bd_9 v842da5d8c65447bd_11 v75c2c9f826c1dc6f_9 v3d8a5f7ad9b4cc66_12 v3d8a5f7ad9b4cc66_28 v16f487ea3491cb47_16 v214bc49e00a29189_16",
      "冲量与动量定理": "vd7aa348a1276c7f4_18 va51060b38e87c0df_12 va9189d4b313af158_5 va9189d4b313af158_12 vd4c37ced7f847215_15 vd4c37ced7f847215_16 vd4c37ced7f847215_26 vd4c37ced7f847215_32 v842da5d8c65447bd_12 v842da5d8c65447bd_21 v75c2c9f826c1dc6f_22 v3d8a5f7ad9b4cc66_22 v214bc49e00a29189_7 q1056",
      "碰撞与动量守恒": "va51060b38e87c0df_5 va51060b38e87c0df_13 v63d0d36800b281ba_1 v63d0d36800b281ba_17 va9189d4b313af158_4 vcbf508d8a2a62be7_3 vd4c37ced7f847215_3 vd4c37ced7f847215_14 vd4c37ced7f847215_17 v842da5d8c65447bd_2 v842da5d8c65447bd_13 v842da5d8c65447bd_15 v842da5d8c65447bd_23 v75c2c9f826c1dc6f_14 v75c2c9f826c1dc6f_23 v3d8a5f7ad9b4cc66_1 v3d8a5f7ad9b4cc66_13 v3d8a5f7ad9b4cc66_25 v16f487ea3491cb47_1",
      "质心位置与质心运动": "vd7aa348a1276c7f4_7 vd4c37ced7f847215_5 v842da5d8c65447bd_4 v842da5d8c65447bd_14",
      "计算功与瞬时功率": "va51060b38e87c0df_8 v63d0d36800b281ba_19 vd4c37ced7f847215_19 v3d8a5f7ad9b4cc66_11 v847b428ef8294108_16 va51060b38e87c0df_19 va9189d4b313af158_1 va9189d4b313af158_9 vd4c37ced7f847215_8 vd4c37ced7f847215_9 vd4c37ced7f847215_28 v842da5d8c65447bd_5 v75c2c9f826c1dc6f_12 v75c2c9f826c1dc6f_25 v3d8a5f7ad9b4cc66_2",
      "动能定理与机械能守恒": "v3054357f9acb907c_6 v63d0d36800b281ba_28 va9189d4b313af158_7 va9189d4b313af158_13 va9189d4b313af158_14 va9189d4b313af158_17 va9189d4b313af158_18 vcbf508d8a2a62be7_4 vcbf508d8a2a62be7_10 vcbf508d8a2a62be7_12 vd4c37ced7f847215_22 v842da5d8c65447bd_17 v75c2c9f826c1dc6f_19 v3d8a5f7ad9b4cc66_18 q1054",
      "保守力做功与势能": "va51060b38e87c0df_17 v63d0d36800b281ba_18 vd4c37ced7f847215_6 vd4c37ced7f847215_20 v842da5d8c65447bd_16 v75c2c9f826c1dc6f_2 v16f487ea3491cb47_9",
      "求转动惯量与平行轴定理": "vd7aa348a1276c7f4_10 v63d0d36800b281ba_8 v63d0d36800b281ba_29 va9189d4b313af158_8 va9189d4b313af158_10 vcbf508d8a2a62be7_5 vcbf508d8a2a62be7_7 vd4c37ced7f847215_31 v842da5d8c65447bd_27 v75c2c9f826c1dc6f_18 v75c2c9f826c1dc6f_26 v3d8a5f7ad9b4cc66_17",
      "力矩与定轴转动": "vce06f5581fb6852f_2 vce06f5581fb6852f_11 vce06f5581fb6852f_20 v63d0d36800b281ba_9 v63d0d36800b281ba_16 v63d0d36800b281ba_20 vcbf508d8a2a62be7_8 vd4c37ced7f847215_4 v842da5d8c65447bd_3 v75c2c9f826c1dc6f_4 v75c2c9f826c1dc6f_27 v3d8a5f7ad9b4cc66_4 v3d8a5f7ad9b4cc66_15 v3d8a5f7ad9b4cc66_24 v3d8a5f7ad9b4cc66_29 q1055",
      "运用角动量守恒": "v75c2c9f826c1dc6f_15 vce06f5581fb6852f_0 v63d0d36800b281ba_24 va9189d4b313af158_3 va9189d4b313af158_6 va9189d4b313af158_15 vcbf508d8a2a62be7_11 vd4c37ced7f847215_21 vd4c37ced7f847215_23 vd4c37ced7f847215_29 v842da5d8c65447bd_18 v75c2c9f826c1dc6f_17 v3d8a5f7ad9b4cc66_16 v3d8a5f7ad9b4cc66_19",
      "万有引力与轨道运动": "vd4c37ced7f847215_18 vd4c37ced7f847215_24 v842da5d8c65447bd_28 v75c2c9f826c1dc6f_13 v3d8a5f7ad9b4cc66_5 v3d8a5f7ad9b4cc66_26",
      "判断速度和加速度方向": "vd7aa348a1276c7f4_11 va51060b38e87c0df_0 va51060b38e87c0df_2 vd4c37ced7f847215_0 v842da5d8c65447bd_0 v842da5d8c65447bd_6 v75c2c9f826c1dc6f_1 v75c2c9f826c1dc6f_6 v75c2c9f826c1dc6f_7 v3d8a5f7ad9b4cc66_6",
      "计算质点对参考点的角动量": "vd4c37ced7f847215_1 vd4c37ced7f847215_2 vd4c37ced7f847215_27 v842da5d8c65447bd_1 v842da5d8c65447bd_24 v75c2c9f826c1dc6f_3 v3d8a5f7ad9b4cc66_3",
      "卫星运动与角动量守恒": "va9189d4b313af158_2 va9189d4b313af158_16 vcbf508d8a2a62be7_2 vd4c37ced7f847215_33 v842da5d8c65447bd_19 v3d8a5f7ad9b4cc66_14",
      "用动量守恒求碰撞后速度": "v847b428ef8294108_11 v847b428ef8294108_12 v847b428ef8294108_21 va51060b38e87c0df_23 v3d8a5f7ad9b4cc66_8"
    },
    "11/rest": {
      "反射定律与光路": "v40c1a3fa5c9f612a_10"
    }
  }
  function sourceTitle(key) {
    if (Q[key]) return ''
    return refTitle(books[key.split('_')[0]])
  }

  // An example may use an existing exercise or a short independent problem.
  // Its lookup key is the group's first original ID. Printed order is never changed.
  const examples = {"v1e65b0485337e276_10":["","“x＞2”是命题吗？","<p>命题必须已有确定的真假。先查变元有没有赋值或受量词约束。</p>","<p>x＝3 时为真，x＝1 时为假。未指定 x 时它只是开语句。加上“存在实数 x”后，整个句子才有真值。</p>"],"v05e2bbb36cf540ed_0":["q1","","<p>“只有 p 才 q”说明 p 是 q 的必要条件。先写能发生的事 q，再用箭头指向它需要的条件 p。</p>",""],"v45b9a9fcf2fd3be2_16":["","写出 p→q 的否定。","<p>蕴含式只在前件真、后件假时为假。</p>","<p>要让原式不成立，必须同时满足 p 和 ¬q。因此 ¬(p→q) ≡ p∧¬q。</p>"],"vb52e5730e78f2828_10":["","求 p→q 的真值表。","<p>两个变元各有真、假两种取值，先列全 4 行。前件为真而后件为假，是蕴含式唯一为假的情况。</p>","<p>依次取 (p,q) 为 00、01、10、11，最后一列依次为 1、1、0、1。这里 1 表示真。</p>"],"vaa0f2be0bd69ca7c_27":["","哪些赋值让 (p∨q)→r 为假？","<p>从最外层联结词反推。要让蕴含式为假，前件得真，后件得假。</p>","<p>先定 r＝0。p∨q 为真，只要 p、q 至少有一个为 1。按 pqr 排列，得到 010、100、110。</p>"],"v05e2bbb36cf540ed_3":["q4","","<p>永真式每行都真，矛盾式每行都假。各找到一行真和假，就能判定是偶然式。</p>",""],"vf18cac1cf937e6e9_8":["q10","","<p>先消去蕴含。¬(p→q) 表示 p 成立而 q 不成立，写成 p∧¬q。接着找两项的公共部分。</p>",""],"v45b9a9fcf2fd3be2_25":["q134","","<p>主析取范式收集所有成真行，主合取范式收集成假行。下标按 pqr 组成的二进制数计算。</p>","<p>p∧q 为真时 r 任取，所以有 110、111。¬p∧r 为真时 q 任取，所以有 001、011。</p><p>把这四行换成十进制，得主析取范式 Σm(1,3,6,7)。剩下四行给出主合取范式 ΠM(0,2,4,5)。</p>"],"v1e65b0485337e276_12":["q15","","<p>极小项是所有文字的合取。让它为真，带否定的变元取 0，其余取 1。按题目给定的变元顺序读数。</p>",""],"v1e65b0485337e276_1":["q16","","<p>三个变元共有 8 行，编号 0 到 7。Σm 列的是成真行，ΠM 列的是剩余的成假行。</p>",""],"vf18cac1cf937e6e9_16":["","p→q 与 ¬p∨q 等价吗？","<p>固定相同的变元顺序。两式的成真行完全一致，就有相同的主析取范式。</p>","<p>按 pq 的顺序，两式都只在 10 为假。因此成真行都是 00、01、11，主析取范式同为 Σm(0,1,3)，两式等价。</p>"],"v1e65b0485337e276_11":["q20","","<p>已知 {¬,∧,∨} 完备。要证明新集合也完备，只要用它表示出这三个联结词。</p>",""],"dm3_0":["","由 p→q、p 能推出什么？","<p>肯定前件规则要求有一个蕴含式，并且它的前件已成立。</p>","<p>这里已知 p 真。若 q 假，p→q 就会是假，与前提矛盾，所以能推出 q。只知道 q 真则不能反推 p。</p>"],"v45b9a9fcf2fd3be2_0":["q22","","<p>找反例要同时让所有前提为真、结论为假。先让结论 ¬q 为假，再检查前提。</p>",""],"vb52e5730e78f2828_20":["q21","","<p>拒取式指由 A→B 和 ¬B 推出 ¬A。看到已知 ¬r，就从后件是 r 的那条前提往回推。</p>",""],"v4b29b876f6dbc117_33":["q26","","<p>目标是一个蕴含式，先把它的前件 q 作为附加前提。要证 ¬p，再假设 p，尝试推出矛盾。</p>",""],"q27":["q29","","<p>先加上结论的否定 ¬r，再把 p→r 改为 ¬p∨r。每次消去两个子句中的一对互补文字，出现空子句就说明假设导致矛盾。</p>",""],"v05e2bbb36cf540ed_23":["","开关 A 与 B 串联，再和 C 并联。何时电路接通？","<p>串联要求全部接通，用 ∧。并联只需一路接通，用 ∨。</p>","<p>A、B 支路的条件是 A∧B。整条电路的条件是 (A∧B)∨C，所以 C 闭合时不必再查 A、B。</p>"],"v1e65b0485337e276_0":["q30","","<p>判断一次变元出现是否自由，只沿它所在的括号向外找同名量词。旁边括号里的量词管不到它。</p>",""],"vb52e5730e78f2828_0":["q31","","<p>令 S(x) 表示学生，C(y) 表示课程，R(x,y) 表示选修。全称限定用蕴含，存在要求用合取。</p>",""],"v1e65b0485337e276_13":["q32","","<p>量词从左往右读。∀x∃y 允许看过 x 再选 y，∃y∀x 要先选定一个对所有 x 都适用的 y。</p>",""],"v1e65b0485337e276_21":["q713","","<p>有限论域中，把每个元素代入。∀ 用“且”连接各项，∃ 用“或”连接。先展开内层，再处理外层。</p>",""],"vaa0f2be0bd69ca7c_2":["q707","","<p>否定穿过量词时，∀ 与 ∃ 互换，最后才否定选课这一动作。</p>",""],"v4b29b876f6dbc117_20":["q35","","<p>前束范式把量词集中放在开头。先用 ¬(A→B)≡A∧¬B 消掉蕴含，否定穿过量词时要交换 ∀ 和 ∃。</p>",""],"v45b9a9fcf2fd3be2_17":["q34","","<p>要否定等价性，构造一种解释，让每个对象都满足 P、Q 之一，却没有一个谓词对全部对象都成立。</p>",""],"v45b9a9fcf2fd3be2_30":["q37","","<p>先由存在命题确定一个满足 Q 的对象，再把全称命题用在同一个对象上。</p>",""],"vf18cac1cf937e6e9_6":["","在整数域中，∀x P(x,y) 是命题吗？","<p>谓词公式可以含自由变元。要成为封闭的命题，所有变元都要有确定的取值或受量词约束。</p>","<p>∀x 只约束 x，y 仍然自由。因此这是合式公式，但还不是封闭命题。</p>"],"v1e65b0485337e276_20":["v1e65b0485337e276_20","","<p>先数每个输入可选几个输出。普通函数允许不同输入选同一个值。单射要求不同输入不能重复选，满射要求每个输出都被选到。</p>","<p>A 和 B 各有 n 个元素。当 n ≥ 2 时，令所有输入都取 1。两个输入取了相同的值，且 1/2 没被取到，所以既非单射也非满射。n＝1 时无法构造。</p><p>普通函数的 n 个输入各有 n 种选择，互不影响。用乘法原理相乘，得到 nⁿ 个。</p><p>双射要求每个输出恰好用一次。第一个输入有 n 种选择，第二个剩 n−1 种，依次到 1 种，得到 n! 个。</p>"],"vb52e5730e78f2828_22":["","画出集合 {1, 2, 3, 6} 在整除关系下的哈斯图。","<p>若 a 整除 b，就把 a 放在 b 下方。两者之间还有集合中的元素能接起来，就省去直连边。</p>","<p>1 在最下方，6 在最上方。2 和 3 互不整除，并排放在中间。</p><p>从 1 分别连到 2、3，再由 2、3 连到 6。1 到 6 已能经过 2 或 3 到达，不再直连。</p><figure class=\"study-graph\"><svg viewBox=\"0 0 230 210\" style=\"max-width:245px\" role=\"img\" aria-label=\"整除偏序的哈斯图，最底层为 1，中层为 2、3，顶层为 6\"><path d=\"M115.0 184.0L48.0 105.0\" stroke=\"#326657\" stroke-width=\"2\"/><path d=\"M115.0 184.0L182.0 105.0\" stroke=\"#326657\" stroke-width=\"2\"/><path d=\"M48.0 105.0L115.0 26.0\" stroke=\"#326657\" stroke-width=\"2\"/><path d=\"M182.0 105.0L115.0 26.0\" stroke=\"#326657\" stroke-width=\"2\"/><circle cx=\"115.0\" cy=\"184.0\" r=\"16\" fill=\"#225646\"/><text x=\"115.0\" y=\"190.0\" font-size=\"17\" fill=\"white\" text-anchor=\"middle\">1</text><circle cx=\"48.0\" cy=\"105.0\" r=\"16\" fill=\"#225646\"/><text x=\"48.0\" y=\"111.0\" font-size=\"17\" fill=\"white\" text-anchor=\"middle\">2</text><circle cx=\"182.0\" cy=\"105.0\" r=\"16\" fill=\"#225646\"/><text x=\"182.0\" y=\"111.0\" font-size=\"17\" fill=\"white\" text-anchor=\"middle\">3</text><circle cx=\"115.0\" cy=\"26.0\" r=\"16\" fill=\"#225646\"/><text x=\"115.0\" y=\"32.0\" font-size=\"17\" fill=\"white\" text-anchor=\"middle\">6</text></svg></figure>"],"q54":["q731","","<p>只数相邻的覆盖关系。能经过中间元素到达的点对不再直接连边。</p>",""],"v1e65b0485337e276_5":["q56","","<p>整除偏序里，上界必须是集合内的公倍数。上确界还要能整除每个上界。</p>","<p>12 和 18 都是公倍数。6 虽然是最小公倍数，却不在集合里。12、18 互不整除，两者都当不了最小上界，所以没有上确界。</p>"],"vb52e5730e78f2828_19":["","整数上的 ≤ 是偏序关系吗？","<p>偏序要同时满足自反、反对称、传递三条。</p>","<p>任意 a 都满足 a≤a。若 a≤b 且 b≤a 则 a＝b。若 a≤b 且 b≤c 则 a≤c。三条都成立，所以是偏序。</p>"],"v45b9a9fcf2fd3be2_7":["q737","","<p>逆函数要能为每个输出找回唯一输入。先查有没有两个输入得到相同输出，再查是否遗漏输出。</p>",""],"dm8_1":["","构造 {1,2,3} 到 {a,b} 的满射。","<p>每个输入只能指定一个输出，而且两个输出都要出现。</p>","<p>先令 1→a、2→b，已经覆盖了全部输出。剩下的 3 可以任选，例如 3→a。这样是满射，但不是单射。</p>"],"v05e2bbb36cf540ed_28":["q738","","<p>复合函数从内往外算。g∘f 表示先用 f，再把所得结果作为 g 的输入。反过来次序不同，结果也可能不同。</p>",""],"v05e2bbb36cf540ed_9":["q59","","<p>单射的判据是输出相同就能推出输入相同。证明 f 单射，先假设 f(x)＝f(y)。</p>",""],"v05e2bbb36cf540ed_21":["q58","","<p>求原像，要找出所有使函数值落在目标集合内的输入。因此先写 1 ≤ x² ≤ 4。</p>","<p>开方得 1 ≤ |x| ≤ 2。正负两侧都要保留，所以原像是 [−2,−1]∪[1,2]。</p>"],"dm8_26":["","n² 与 n log₂n，哪个增长更快？","<p>对正函数可比较比值的极限。分子与分母的比值趋于 0，说明分子增长较慢。</p>","<p>把 n log₂n 除以 n²，得到 log₂n / n，极限为 0。因此 n² 增长更快。</p>"],"v1e65b0485337e276_14":["q61","","<p>要证明可数，只需给出一个不会漏掉任何元素的编号顺序。每一组有限时，可以逐组列举。</p>",""],"vb52e5730e78f2828_3":["q1013","","<p>求闭包只补缺少的有序对。自反要求每个点都有自环，对称要求每条边都能反向走。两问都从原关系出发。</p>",""],"v1e65b0485337e276_3":["q49","","<p>传递闭包包含所有能沿一条或多条边到达的点对。注意能否绕回起点。</p>",""],"v05e2bbb36cf540ed_1":["q50","","<p>s 补反向边，t 补所有沿非空路径可达的边。比较两种顺序时，留意反向边何时产生回路。</p>",""],"vaa0f2be0bd69ca7c_26":["","在 {1,2,3} 上，R＝{(1,2),(3,1)}。怎样写关系矩阵？","<p>有序对的前项定行，后项定列。有边填 1，其余填 0。</p>","<p>关系图只有 1→2 和 3→1。按 1、2、3 排列，矩阵三行依次为 010、000、100。</p>"],"v45b9a9fcf2fd3be2_8":["q46","","<p>R² 表示连续使用两次 R。第一对的终点要和第二对的起点相同，保留最初和最后的点。</p>",""],"vaa0f2be0bd69ca7c_17":["","R＝{(1,a),(2,a),(2,b)}，求定义域和值域。","<p>把所有有序对的第一项收集成定义域，第二项收集成值域。集合中重复的值只记一次。</p>","<p>第一项是 1、2、2，第二项是 a、a、b，所以定义域为 {1,2}，值域为 {a,b}。</p>"],"q42":["q42","","<p>A 上的关系就是 A×A 的任一子集。每个有序对都有选与不选两种可能。</p>",""],"vb52e5730e78f2828_5":["q43","","<p>反对称要求 xRy 且 yRx 时有 x＝y。要推翻它，必须找到两个不同且能双向关联的元素。</p>",""],"v1e65b0485337e276_23":["q53","","<p>等价关系要求自反、对称、传递。把三个条件都翻译成“差能被 5 整除”再验证。</p>",""],"v05e2bbb36cf540ed_18":["q1007","","<p>一个等价关系对应一种无序划分。按等价类的个数分情况，同一划分换顺序只计一次。</p>",""],"v1e65b0485337e276_19":["q52","","<p>商集的元素是各个等价类。先找出与 0 等价的所有整数，再看还剩哪一类。</p>",""],"v1e65b0485337e276_4":["","划分 {{1,2},{3}} 对应哪些有序对？","<p>两元素同属一块就等价。每一块分别与自身做笛卡尔积，再取并集。</p>","<p>第一块给出 (1,1)、(1,2)、(2,1)、(2,2)。第二块只有 (3,3)。不同块之间没有有序对。</p>"],"q51":["q51","","<p>含 k 个元素的块内，第一项、第二项各有 k 种选择，贡献 k² 对。最后把各块加起来。</p>",""],"dm6_0":["","列出 {x∈ℤ ∣ x²＜5}。","<p>先看论域，再解不等式，最后检查端点是否满足。</p>","<p>由 |x|＜√5 且 x 是整数，得到 {−2,−1,0,1,2}。</p>"],"vaa0f2be0bd69ca7c_4":["","A＝{1,{2}}，判断 2∈A 和 {2}∈A。","<p>∈ 看左侧整体是否作为一个元素出现。⊆ 则要逐个检查左侧集合里的元素。</p>","<p>A 只有 1 和 {2} 这两个元素。2∈A 为假，{2}∈A 为真。由于 2 没有单独出现，{2}⊆A 为假。</p>"],"v45b9a9fcf2fd3be2_6":["q39","","<p>n 个元素各可选或不选，得到 2ⁿ 个子集。再读清“非空”和“真”分别排除哪一种。</p>",""],"v1e65b0485337e276_2":["q40","","<p>△ 表示对称差，只保留恰好出现在其中一个集合里的元素。</p>",""],"dm6_14":["","文氏图中 A 圆内、B 圆外的部分怎样表示？","<p>先确定必须属于哪个集合，再把不能属于的集合取补。</p>","<p>阴影中的 x 满足 x∈A 且 x∉B，故区域是 A∩Bᶜ，也可写为 A−B。</p>"],"v05e2bbb36cf540ed_6":["q717","","<p>差集 A−X 等于 A∩Xᶜ。用德摩根律展开括号时，并与交要互换。</p>",""],"vb52e5730e78f2828_4":["q715","","<p>笛卡尔积中的有序对分第一、第二个位置。第一项在 A 中选，第二项在幂集 P(A) 中选。n 元集合的幂集含 2ⁿ 个元素。</p>",""],"vaa0f2be0bd69ca7c_5":["q41","","<p>证明“当且仅当”要做两个方向。集合相等则可以逐个检查任意元素的归属。</p>",""],"v139dbfa3673fadb9_22":["q718","","<p>P(A) 中的元素是 A 的子集。看到 X∈P(A) 就改写为 X⊆A。</p>",""],"dm6_19":["","20 人中 12 人选甲课，9 人选乙课，4 人两门都选。至少选一门的有多少人？","<p>把两个集合的个数相加，交集就被算了两遍。要使每人只算一次，减去一次交集。</p>","<p>12＋9−4＝17，所以有 17 人至少选了一门。</p>"],"dm6_47":["","A＝{1,3}，B＝{2,3}，求 χA∩B(3)。","<p>集合的特征函数在集合内取 1，集合外取 0。交集要求两边都为 1。</p>","<p>3 同时在 A 和 B 中，故 χA(3)χB(3)＝1×1＝1。</p>"],"v45b9a9fcf2fd3be2_10":["q65","","<p>结合律要求 (a∗b)∗c＝a∗(b∗c) 对所有输入都成立。先按定义展开两边，举一组值不同的例子即可否定。</p>",""],"v45b9a9fcf2fd3be2_9":["q63","","<p>先列出 a∗e＝a 和 e∗a＝a。本题运算可交换，解其中一个等式即可。</p>",""],"v45b9a9fcf2fd3be2_11":["q70","","<p>封闭且满足结合律得到半群。有单位元就是独异点，每个元素再有逆元就构成群。</p>",""],"vaa0f2be0bd69ca7c_8":["q71","","<p>验证一个量是逆元，要检查左右相乘都等于单位元。因子一般不能交换，先让互逆的因子紧挨着。</p>",""],"vaa0f2be0bd69ca7c_23":["q76","","<p>模 n 加法群中，k 的阶是 n÷gcd(n,k)。阶等于 n 才能生成全群，所以找和 n 互素的数。</p>",""],"ve1d8666dee873d33_32":["q74","","<p>把子群中每个数都加上同一代表元，再模 8。两个陪集只要有公共元素就相同，无需重复列。</p>",""],"q66":["q68","","<p>同构要同时满足双射与保持运算。这里要把加法变成乘法，可以利用指数的乘法法则。</p>",""],"q77":["q77","","<p>置换的阶是使它第一次恢复原状的正整数次幂。不相交的轮换各自循环，要同时复原。</p>",""],"vacab27f8f77b11b1_35":["q80","","<p>在域中每个非零元素都有乘法逆元。要消去 a，等式两边同时左乘它的逆元。</p>",""],"v45b9a9fcf2fd3be2_23":["q149","","<p>正整数的整除格中，交取最大公因数，并取最小公倍数。两种运算都封闭才是子格。</p>",""],"v45b9a9fcf2fd3be2_26":["q1015","","<p>有补格先要有最大元和最小元。再给每个元素找一个伴随元素，使交等于最小元、并等于最大元。</p>",""],"ve1d8666dee873d33_28":["","{2,3,6} 是正整数整除格的子格吗？","<p>子格要同时对交与并封闭，任一结果跑到集合之外就失败。</p>","<p>取 2、3。它们的并是 6，但交是最大公因数 1。1 不在集合中，故不是子格。</p>"],"dm11_12":["","化简 x∧(¬x∨y)。","<p>遇到变量和它的补，先用分配律把两者放入同一项。</p>","<p>展开得 (x∧¬x)∨(x∧y)。前一项为 0，0 与任意项做“或”保留原项，所以结果是 x∧y。</p>"],"vacab27f8f77b11b1_32":["","写出 {0,1} 上的模 2 加法表。","<p>行列分别列出左右操作数。每格填两数之和除以 2 的余数。</p>","<p>第 0 行得到 0、1。第 1 行得到 1、0，因为 1＋1＝2 除以 2 余 0。第 0 行与表头相同，0 是单位元。</p>"],"v1e65b0485337e276_6":["v1e65b0485337e276_6","","<p>无向图中度数和等于边数的两倍。先算总度数，再扣掉已知顶点的度。剩余的度数除以每个未知点的度，就是未知点数。</p>",""],"vb52e5730e78f2828_16":["vb52e5730e78f2828_16","","<p>简单图中，n 个点的度最大是 n−1。达到上限的点必须连到其余所有点。</p><p>握手定理说明度数和等于边数的两倍，所以一定是偶数。两条都满足，还要检查能否同时连成。</p><p>拿不准时可用哈维尔–哈基米定理。把度数从大到小排好，删掉最大的 d，把接下来 d 个数各减 1，重新排序后重复。全变成 0 就能画出简单图。出现负数或剩下不足 d 个点就不能画。</p>","<p>B　只有 4 个点，度最多为 3，却出现了 4。</p><p>C　1＋1＋3＋3＋3＝11，度数和是奇数，违反握手定理。</p><p>D　度数和是 12，但两个度为 4 的点必须各自连到另外 4 个点。其余三个点都至少连了两条边，无法满足两个 1。</p><p>A　把 5 个点依次连成一圈。每个点都恰好连了两条边，所以选 A。</p><figure class=\"study-graph\"><svg viewBox=\"0 0 230 210\" style=\"max-width:245px\" role=\"img\" aria-label=\"五个点连成一圈，每点的度都是 2\"><path d=\"M115.0 26.0L194.9 84.0\" stroke=\"#326657\" stroke-width=\"2\"/><path d=\"M194.9 84.0L164.4 178.0\" stroke=\"#326657\" stroke-width=\"2\"/><path d=\"M164.4 178.0L65.6 178.0\" stroke=\"#326657\" stroke-width=\"2\"/><path d=\"M65.6 178.0L35.1 84.0\" stroke=\"#326657\" stroke-width=\"2\"/><path d=\"M35.1 84.0L115.0 26.0\" stroke=\"#326657\" stroke-width=\"2\"/><circle cx=\"115.0\" cy=\"26.0\" r=\"16\" fill=\"#225646\"/><text x=\"115.0\" y=\"32.0\" font-size=\"17\" fill=\"white\" text-anchor=\"middle\">1</text><circle cx=\"194.9\" cy=\"84.0\" r=\"16\" fill=\"#225646\"/><text x=\"194.9\" y=\"90.0\" font-size=\"17\" fill=\"white\" text-anchor=\"middle\">2</text><circle cx=\"164.4\" cy=\"178.0\" r=\"16\" fill=\"#225646\"/><text x=\"164.4\" y=\"184.0\" font-size=\"17\" fill=\"white\" text-anchor=\"middle\">3</text><circle cx=\"65.6\" cy=\"178.0\" r=\"16\" fill=\"#225646\"/><text x=\"65.6\" y=\"184.0\" font-size=\"17\" fill=\"white\" text-anchor=\"middle\">4</text><circle cx=\"35.1\" cy=\"84.0\" r=\"16\" fill=\"#225646\"/><text x=\"35.1\" y=\"90.0\" font-size=\"17\" fill=\"white\" text-anchor=\"middle\">5</text></svg></figure>"],"vb52e5730e78f2828_6":["q101","","<p>同构会保留每个顶点的度。找反例时，保持总点数和总边数相同，改变最大度就够了。</p>",""],"v05e2bbb36cf540ed_20":["q754","","<p>完全图中每对不同顶点恰有一条边。按有序对数会把同一条边算两次，所以边数是 n(n−1)/2。</p>",""],"v139dbfa3673fadb9_8":["q146","","<p>删去一条边，如果它的两个端点之间再也找不到路，这条边就是桥。试着假设还能绕行。</p>",""],"vaa0f2be0bd69ca7c_31":["","6 个点的简单图，每个点的度至少是 3，能不连通吗？","<p>一个顶点只能连到所在连通分量的其余点。最小度为 d 时，每个分量至少有 d＋1 个点。</p>","<p>若不连通，至少有两个分量，各需 4 个点，一共至少 8 个。题中只有 6 个，所以必定连通。</p>"],"vacab27f8f77b11b1_25":["q763","","<p>邻接矩阵的第 i 行中，第 j 列为 1 表示 i 连到 j。把第一行分别与各列做点积，就得到 A² 的第一行。</p>",""],"v1e65b0485337e276_22":["q103","","<p>邻接矩阵 A 的 k 次方中，第 i 行第 j 列记录从 i 到 j 恰走 k 步的走法数，允许重复经过点和边。两步时只需数中间点。</p>",""],"v45b9a9fcf2fd3be2_24":["","有向图仅有 a→b、b→c。它是强连通的吗？","<p>强连通要求任意两点都能沿箭头互相到达。只要找到一个方向走不通就能否定。</p>","<p>a 能到 c，c 却没有出边，无法回到 a。去掉方向后全图连通，因此它弱连通，但不强连通。</p>"],"q108":["","无向图只有 AB＝2、AC＝7、BC＝3 三条边。A 到 C 的最短路多长？","<p>非负边权可用 Dijkstra。每次确定当前距离最小的未确定点，再经它尝试缩短到邻点的距离。</p>","<p>从 A 出发，B 暂为 2，C 暂为 7。先确定 B，经 B 到 C 只要 2＋3＝5，小于 7。最短路为 A—B—C，长度 5。</p>"],"v1e65b0485337e276_8":["q106","","<p>欧拉回路走遍每条边恰一次。非孤立点连通且各点度为偶数就存在。哈密顿回路经过每个点恰一次再回起点，删去任一点后其余点仍须连通。</p>",""],"vb52e5730e78f2828_17":["","路径 1—2—3—4 有哈密顿回路吗？","<p>哈密顿回路经过每个顶点一次并回到起点，每个点都要有两条不同的边供进出。</p>","<p>1 和 4 的度都只有 1，不能形成回路。按 1、2、3、4 顺序可以走完所有点，因此有哈密顿通路。</p>"],"v1e65b0485337e276_7":["q758","","<p>n 个点的树有 n−1 条边，度数和为 2(n−1)。设叶子数为 x，每片叶子贡献 1 度，总点数是 5＋x。</p>",""],"v1e65b0485337e276_18":["","一个森林有 9 个点、6 条边。有几棵树？","<p>每棵树的边数比顶点数少 1。把各棵树相加，顶点总数减边数就是树的棵数。</p>","<p>9−6＝3，因此森林有 3 棵树。单独一个点也算一棵树。</p>"],"vb52e5730e78f2828_7":["","三角形三条边的权为 2、3、6。最小生成树的权是多少？","<p>Kruskal 算法按权从小到大选边，加入后会成环的边跳过。n 个顶点连通时只需 n−1 条边。</p>","<p>先选 2 和 3，两条边已连接全部三个点。再选 6 就会成环，所以总权为 5。</p>"],"vacab27f8f77b11b1_29":["","表达式 (a＋b)×c 的树怎样画？","<p>最后执行的运算放在根。左右操作数分别作为左右子树，遇到复合表达式继续拆。</p>","<p>根是 ×，右孩子是 c，左孩子是 ＋。再给 ＋ 接上 a、b。按左、右、根读出后缀式 ab＋c×。</p>"],"q115":["q116","","<p>哈夫曼树每次取最小的两个权重合并，把和放回去。每合并一次，这两部分的叶子都加深一层，所以把每次的和相加就是带权路径长度。</p>",""],"v4b29b876f6dbc117_18":["q117","","<p>连通平面图满足欧拉公式 V−E＋F＝2。V 是点数，E 是边数，F 包括最外面那个面。</p>",""],"v7602e7cbec6d6478_13":["q119","","<p>每个面对应一个对偶顶点，包括外部面。每条原边只对应一条对偶边，连接它两侧的面。</p>",""],"vb52e5730e78f2828_24":["q121","","<p>匹配中的边不能共用端点。先用顶点总数除以 2 得到上限，再试着选出这么多条互不相交的边。点覆盖要选中每条边的至少一个端点，所以至少要为匹配中的每条边各选一个点。</p>",""],"q120":["q122","","<p>支配集选顶点，让其余点都有邻点被选中。边覆盖选边，要求每个顶点都接触至少一条已选边。</p>",""],"v1e65b0485337e276_15":["q762","","<p>二部图要能把点分成两组，让每条边的两个端点在不同组。给树选任意根，观察相邻点的深度差。</p>",""],"q123":["q125","","<p>求最少用色数，先找至少用几色，再实际给出同样多种颜色的分配。三角形的三个点两两相邻。</p>",""],"q124":["q124","","<p>点着色要求相邻点异色，边着色要求共用端点的边异色。沿偶数圈交替用两色，最后检查首尾。</p>",""],"v1e65b0485337e276_9":["q89","","<p>先扣掉每个变量必须拿到的数量。剩余 n 个相同物品分给 k 个位置，允许为空，在 n＋k−1 个位置里选 k−1 个放隔板。</p>",""],"vcd49e43ac58f4e1e_2":["q84","","<p>选出的两个人交换顺序仍是同一个结果。先按顺序选，再除以每组被重复计算的次数。</p>",""],"dm12_3":["","5 人排队，甲乙必须相邻，有多少种排法？","<p>要求相邻时，把指定的人先合并成一个整体，最后再计算整体内部的顺序。</p>","<p>甲乙和另外三人构成 4 个单位，有 4! 种排法。内部能排甲乙或乙甲，故有 4!×2＝48 种。</p>"],"v05e2bbb36cf540ed_17":["q86","","<p>容斥公式为 两集合并集大小＝各自大小之和−交集大小。先判断题中已知的是并集还是交集。</p>",""],"q138":["q139","","<p>鸽巢原理说明，超过 k 个对象放入 k 组，至少一组有两个。按题目希望出现的和来配对。</p>",""],"q88":["q88","","<p>多项式的幂是多个相同因式相乘。目标项中各字母的指数就是分别要从几个因式中选出这个字母。</p>",""],"v1e65b0485337e276_25":["","为什么 Σ C(n,k) 从 k＝0 加到 n 等于 2ⁿ？","<p>组合恒等式常用两种方法数同一批对象。这里数一个 n 元集合的全部子集。</p>","<p>每个元素选或不选，共 2ⁿ 种。若按子集大小分类，含 k 个元素的有 C(n,k) 个。各类相加恰好数完所有子集。</p>"],"q97":["q97","","<p>先给两组编号，排除空组，再消掉组的编号。两组都非空时，交换编号会把同一种划分算两遍。</p>",""],"q141":["q142","","<p>先验证起点。再暂时假设 n＝k 时等式成立，在左侧多加下一项，整理出 n＝k＋1 的式子。</p>",""],"vcd49e43ac58f4e1e_6":["","每次走 1 或 2 级台阶，走完 n 级有几种走法？","<p>设走完 n 级有 aₙ 种走法。按最后一步分类，两类要互不重叠且包括所有情况。</p>","<p>最后走 1 级，之前到 n−1 级。最后走 2 级，之前到 n−2 级。所以 n≥3 时 aₙ＝aₙ₋₁＋aₙ₋₂，起点是 a₁＝1、a₂＝2。</p>"],"q91":["q92","","<p>代入 aₙ＝rⁿ 得 r²−4r＋4＝0。特征方程有二重根 r 时，两组独立解为 rⁿ 和 nrⁿ，所以通项写成 (A＋Bn)rⁿ。</p>",""],"dm13_0":["","F₁＝F₂＝1。前 5 个斐波那契数的和如何用 F₇ 表示？","<p>把递推式 Fₖ₊₂＝Fₖ₊₁＋Fₖ 改成 Fₖ＝Fₖ₊₂−Fₖ₊₁，再逐项相加。</p>","<p>中间的 F₃ 到 F₆ 一正一负抵消，留下 F₇−F₂＝13−1＝12。</p>"],"q94":["q94","","<p>普通生成函数用 x 的指数记录数量。每个品种把允许的数量写成幂相加，再把不同品种的式子相乘。</p>",""],"vcd49e43ac58f4e1e_9":["","顺序找 8 个不同数中的最大值，比较几次？","<p>先把首项当作当前最大值。每读到一个新数，只需与当前最大值比较一次。</p>","<p>第 2 个到第 8 个共 7 个数，恰好 7 次。一般 n 个数需要 n−1 次。</p>"],"dm19_0":["","−17 除以 5，商和余数是多少？","<p>带余除法要求 a＝bq＋r，正除数 b 下余数满足 0≤r＜b。</p>","<p>−17＝5×(−3)−2，余数为负。把商再减 1，得 −17＝5×(−4)＋3，商为 −4，余数为 3。</p>"],"dm19_4":["","把 84 分解成质因数。","<p>从最小素数开始，能整除就继续除同一个素数，直到商为 1。</p>","<p>84 连除两次 2 得 21。21＝3×7，所以 84＝2²×3×7。</p>"],"q126":["q126","","<p>辗转相除法每次把两数换成除数和余数。余数为 0 时，最后一个非零余数就是最大公约数。</p>",""],"dm19_16":["","35 和 22 互素吗？","<p>互素要求最大公约数为 1。可以反复用大数除以小数取余。</p>","<p>35 除以 22 余 13，接下来依次余 9、4、1。得到 1，说明两数互素。</p>"],"vacab27f8f77b11b1_19":["q131","","<p>先算底数的前几次幂，找到除以 7 余 1 的幂。每凑满一次这样的指数，余数就不变。</p>",""],"q130":["q130","","<p>一次同余方程 ax≡b (mod m) 有解，当且仅当 a 与 m 的最大公约数整除 b。</p>",""],"dm19_10":["","6x＋9y＝20 有整数解吗？","<p>ax＋by 的所有整数取值都是 a、b 最大公约数的倍数。先用这个条件排除无解情形。</p>","<p>6 和 9 的最大公约数是 3。20 不是 3 的倍数，所以无整数解。</p>"],"dm19_48":["","今天是周二，过 45 天是周几？","<p>每 7 天回到同一星期几，只需计算总天数除以 7 的余数。</p>","<p>45＝6×7＋3。从周二往后数 3 天，得到周五。</p>"],"vcd49e43ac58f4e1e_0":["","公平骰子掷一次，偶数得 2 分，奇数得 0 分。期望是多少？","<p>离散型期望等于每种得分乘以对应概率再求和。</p>","<p>两类各占 3 个面。期望为 2×3/6＋0×3/6＝1 分。</p>"],"vcd49e43ac58f4e1e_7":["","3n²＋4n 和 n² 同阶吗？","<p>正函数的比值趋于正的有限常数，说明两者同阶。</p>","<p>两式相除得 3＋4/n，极限为 3，因此都是 Θ(n²)。</p>"],"vea510ca4299c07de_20":["vb9257ba2b6e90f9a_13","","",""],"vd7aa348a1276c7f4_3":["q242","","<p>简谐振动的加速度满足 a＝−ω²x。求时间时用相位差，转过 π 对应半个周期。</p>",""],"v6c5fe4f6f263072e_2":["q1019","","<p>总能量等于最远处的弹性势能 kA²/2。任意时刻的势能是 kx²/2，两者相除就得到势能占比。</p>",""],"v6c5fe4f6f263072e_6":["q246","","<p>同向同频振动可用两个旋转矢量相加。夹角等于相位差 Δφ，合振幅满足 A²＝A₁²＋A₂²＋2A₁A₂ cos Δφ。</p>",""],"v6c5fe4f6f263072e_13":["q243","","<p>单摆做小角度振动时，周期随摆长的平方根变化。比较前后周期，把相同的系数约掉。</p>",""],"v6c5fe4f6f263072e_25":["q833","","<p>先把物块从平衡点移动一小段 x，分别看两根弹簧施力的方向。把合力写成 −kx，就能用 ω＝√(k/m) 求角频率。</p>",""],"v40c1a3fa5c9f612a_1":["q1018","","<p>从平衡位置向正方向出发，用正弦式 x＝A sin(ωt)。求两个位置间的用时，要选同一趟运动上的两个相位，再用相位差除以 ω。</p>",""],"q249":["q251","","<p>判断受迫振动的频率，先看题目问刚开始还是稳定以后。稳定后受迫振动的频率由驱动力决定，固有频率会影响振幅大小。</p>",""],"vb9257ba2b6e90f9a_6":["q247","","<p>两个频率相近的声波叠加，强弱变化一次算一拍。拍频等于两频率之差的绝对值，拍周期是拍频的倒数。</p>",""],"vd7aa348a1276c7f4_19":["q252","","<p>波峰在一个周期 T 内前进一个波长 λ，所以波速 u＝λ/T＝λf。</p>",""],"v836fcb9d1dfd3f09_3":["q843","","<p>沿负 x 方向传播时，位置 x 处的振动比原点提前 x/u，把原点方程中的 t 换成 t＋x/u。求质点速度时固定 x，对 t 求导。</p>","<p>把 8πt 换成 8π(t＋x/4)，得 y＝3 cos(8πt＋2πx) cm。</p><p>质点速度为 −24π sin(8πt＋2πx) cm/s。代入 t＝0、x＝0.25，相位是 π/2，故位移为 0，速度为 −24π cm/s，方向向下。</p>"],"vea510ca4299c07de_12":["q1023","","<p>波每传播一个波长，相位落后 2π。第二列相对第一列的相位差为初相差减去 2π(r₂−r₁)/λ。若结果是 2π 的整数倍，两波同相。</p>",""],"v6c5fe4f6f263072e_18":["q257","","<p>固定端是波节，振幅为零。相邻两个波节之间只有一个波腹，这段长为半个波长。</p>",""],"v6c5fe4f6f263072e_22":["q1028","","<p>设声源频率为 f。声源靠近时，前方波长缩短为 (v−u)/f，接收频率等于声速除以新波长。观察者靠近时，波长仍是 v/f，迎面遇到波峰的速率变成 v＋u。</p>",""],"va51060b38e87c0df_6":["q849","","<p>声强是单位时间通过单位垂直面积的能量。声源功率 P 不变时，均匀向外传播的球面波满足 I＝P/(4πr²)。</p>",""],"v6c5fe4f6f263072e_15":["","一列波沿绳子向右传播，绳上各点只上下振动。它是什么波？","<p>看介质质点的振动方向与波的传播方向。两者垂直是横波，平行是纵波。</p>","<p>绳上各点上下振动，波向右传播，两方向垂直，所以是横波。</p>"],"vd7aa348a1276c7f4_13":["q1020","","<p>光从低折射率介质射向高折射率介质，正入射的反射光相位突变 π。把两次反射分别判断，只有一次发生相变时，光程差要额外计入半个真空波长。</p>",""],"v6c5fe4f6f263072e_0":["q858","","<p>同一位置的光程差 δ 固定。要让两种光都出现亮纹，须满足 δ＝m₁λ₁＝m₂λ₂。找最小正整数解，再用小角度近似 δ≈dx/L。</p>",""],"v6c5fe4f6f263072e_21":["q263","","<p>零级亮纹要求两路光程相等。若玻片替换等厚的空气，该路增加 (n−1)e 的光程，需缩短该路的几何距离来抵消。</p>",""],"v6c5fe4f6f263072e_8":["q1017","","<p>劈尖厚度随距棱边的距离增大。相邻两条暗纹之间光程差改变一个波长。小顶角 θ 下，膜厚变化 Δe≈θΔx。</p>",""],"vc4f1f612985bb7c6_3":["q878","","<p>空气膜反射暗环满足 2e＝mλ，曲面几何给出 e≈r²/(2R)。直径 D＝2r，所以 D²＝4mλR。两环作差时，级数也要相减。</p>",""],"v6c5fe4f6f263072e_3":["q872","","<p>先算往返的光程差 2ne，再看两束反射光是否多出一次 π 的相变。总相位差是 π 的奇数倍时相消。</p>",""],"v40c1a3fa5c9f612a_21":["q282","","<p>在空气中移动一面镜子，光往返各多走一次镜面的位移。移动 N 条纹说明光程差改变 Nλ，故镜面位移为 Nλ/2。</p>",""],"vb9257ba2b6e90f9a_3":["q261","","<p>均匀介质中，光程等于折射率乘几何长度。插入玻片时要扣掉被替换的那段空气的光程。</p>",""],"v08d9cf658090f097_13":["","两束同频同偏振的相干光，光强分别为 4 和 1。最亮与最暗处的光强是多少？","<p>干涉时先用光强的平方根代表振幅。最亮处振幅相加，最暗处振幅相减，再平方得到光强。</p>","<p>两振幅之比为 2∶1。最亮处为 (2＋1)²＝9，最暗处为 (2−1)²＝1，暗纹仍有亮度。</p>"],"v08d9cf658090f097_20":["","光从折射率 1.5 的玻璃射向空气，入射角为 50°。会发生全反射吗？","<p>全反射要求光从高折射率一侧射向低折射率一侧，且入射角大于临界角。临界角满足 sin θ_c＝n₂/n₁。</p>","<p>由 sin θ_c＝1/1.5，得到临界角约 41.8°。50° 大于临界角，发生全反射。</p>"],"v08d9cf658090f097_6":["","厚度均匀的平行薄膜上，两束同波长的光从不同位置以相同角度入射，干涉明暗相同吗？","<p>等倾干涉的光程差由 2ne cos r 和反射相变决定。r 是膜内折射角，e 是膜厚。</p>","<p>两处膜厚相同，折射角也相同，两表面的反射条件相同，所以明暗相同。</p>"],"vea510ca4299c07de_22":["q264","","<p>中央亮纹的左右边界是两侧第一级暗纹。单缝暗纹满足 a sin θ＝mλ，取 m＝±1，在透镜焦平面上得到中央宽度约为 2fλ/a。</p>",""],"v6c5fe4f6f263072e_9":["q1024","","<p>缝两端的光程差为 a sin θ，除以 λ/2 得半波带数。正偶数个半波带能两两抵消，形成暗纹。</p>","<p>原第三级暗纹对应 3λ。缝宽减半后变为 1.5λ，只有 3 个半波带，剩下一个无法抵消，所以原位置不再是暗纹。</p>"],"vb9257ba2b6e90f9a_15":["q863","","<p>光栅主极大满足 d sin θ＝mλ。单缝暗纹满足 a sin θ＝kλ，k 为非零整数。两式同时成立时主极大消失，故缺级满足 m＝kd/a。</p>","<p>d/a＝3，故正负 3、6、9 等级次缺失。</p><p>第二问沿用 d/a＝3。由 sin θ 的绝对值不超过 1，得级次的绝对值不超过 3.2/0.5＝6.4。原有 −6 至 6 共 13 级，去掉 ±3、±6，剩 9 个。</p>"],"q269":["","光栅有 1000 条缝被照亮。在二级光谱中，500 nm 附近最小能分开的波长差是多少？","<p>光栅分辨本领 λ/Δλ＝mN，m 是光谱级次，N 是被照亮的缝数。</p>","<p>二级取 m＝2。Δλ＝500/(2×1000) nm＝0.25 nm。</p>"],"vb9257ba2b6e90f9a_4":["q272","","<p>圆孔衍射的瑞利判据给出最小分辨角 θ≈1.22λ/D，D 为口径。能分辨的最小夹角越小，分辨能力越强。</p>",""],"v6c5fe4f6f263072e_4":["q1021","","<p>自然光通过第一片理想偏振片后光强减半。之后按马吕斯定律 I＝I入 cos²θ，θ 取相邻两片透振方向的夹角，本题依次为 30° 和 60°。</p>",""],"v6c5fe4f6f263072e_12":["q1022","","<p>反射光完全线偏振时，入射角为布儒斯特角，反射光与折射光互相垂直。由此得入射角与折射角之和为 90°，且 tan i＝n₂/n₁。</p>",""],"v6c5fe4f6f263072e_10":["q867","","<p>线偏振光通过理想检偏器时，光强遵循 I＝I₀ cos²θ。透振方向转到与原振动方向垂直时，透射光强应降为零。</p>",""],"vd7aa348a1276c7f4_9":["q285","","<p>已知质量密度 ρ 和方均根速率时，用气体压强公式 p＝ρvᵣₘₛ²/3。速率要先平方。</p>",""],"vd7aa348a1276c7f4_14":["q291","","<p>单原子理想气体有 3 个平动自由度，内能变化 ΔU＝3nRΔT/2。等压过程的功 W＝pΔV＝nRΔT，因此 ΔU＝3W/2。</p>","<p>气体对外做功 80 J，内能增加 3×80/2＝120 J。热力学第一定律给出 Q＝ΔU＋W＝200 J。</p>"],"vea510ca4299c07de_23":["q881","","<p>理想气体方均根速率为 √(3RT/M)。同温下，摩尔质量越小，方均根速率越大，所以氢气与氧气的速率比要用氧气质量除以氢气质量后开方。</p>",""],"vce06f5581fb6852f_7":["q287","","<p>热平衡时一个分子的平均平动动能为 3kT/2，也等于分子质量乘以方均根速率的平方再除以 2。比较速率时要对质量比开方。</p>",""],"vea510ca4299c07de_13":["q290","","<p>同种气体的平均速率只随温度变化。单位体积的分子数增至 3 倍，平均自由程就缩为 1/3。碰撞频率等于平均速率除以平均自由程。</p>",""],"vea510ca4299c07de_14":["q884","","<p>约定气体吸热 Q 为正，对外做功 W 为正。热力学第一定律写成 ΔU＝Q−W。</p>",""],"vce06f5581fb6852f_14":["q887","","<p>按准静态过程比较。同一体积区间，p–V 曲线下的面积等于气体对外做的功。由 p＝nRT/V，可在相同体积处直接比较温度。</p>",""],"vea510ca4299c07de_19":["q299","","<p>绝热说明 Q＝0，向真空自由膨胀说明 W＝0。理想气体内能只取决于温度，所以两端温度相同。熵是状态函数，可改用连接这两个状态的可逆等温过程计算。</p>","<p>等温可逆膨胀中，吸热等于做功。把 p＝RT/V 代入 ΔS＝∫p dV/T，得到 ΔS＝R ln(V₂/V₁)＝R ln 2≈5.76 J/K。</p>"],"vc4f1f612985bb7c6_18":["q888","","<p>等容段不做功。等压段的功等于 pΔV，膨胀取正，压缩取负。用 kPa 和 L 相乘，结果恰好是 J。</p>",""],"vd7aa348a1276c7f4_5":["q1026","","<p>可逆制冷机满足 Q低/Q高＝T低/T高，温度用开尔文。外界输入的功 W 加上从冷端吸收的热量，等于排到热端的热量。</p>",""],"vc4f1f612985bb7c6_9":["q892","","<p>对整个孤立系统，能量守恒，熵不会减少。若热量 Q 从高温端流向低温端，冷端增加的熵大于热端减少的熵。</p>",""],"vea510ca4299c07de_3":["","一台循环热机从一个热源吸热 100 J，全部变成功，周围没有其他变化。能实现吗？","<p>先用第一定律查能量收支，再用第二定律查过程方向。开尔文表述禁止循环装置只从单一热源吸热并将其全部转化为功，且不留下其他变化。</p>","<p>吸热与做功相等，能量收支相符。但它违反热力学第二定律，不能实现。</p>"],"vc4f1f612985bb7c6_11":["q300","","<p>长度收缩只发生在运动方向。先找物体静止时测得的长度 L₀，再用 L＝L₀√(1−v²/c²)。</p>",""],"vc4f1f612985bb7c6_19":["q305","","<p>合力做功等于动能增量。静能不变，可直接用总能量之差。总能量 E＝γE₀，其中 γ＝1/√(1−v²/c²)。</p>",""],"vc4f1f612985bb7c6_12":["q307","","<p>光子的能量 E＝hν＝hc/λ。若给出 hc 的单位为 eV·nm，就用 nm 代入波长，结果的单位是 eV。</p>",""],"vc4f1f612985bb7c6_13":["q309","","<p>光电效应方程 hν＝W＋Eₖ 表示光子能量先支付逸出功，剩下的是最大初动能。遏止电压满足 eU＝Eₖ。</p>",""],"v4e210876258ed8fb_14":["q314","","<p>一群原子可走不同的跃迁路径。每两个不同能级组成一对，高能级向低能级跃迁时发出光子。这里各对能级差互不相同。</p>",""],"v1d45bd4bf3e7a889_14":["q308","","<p>康普顿散射的波长变化为 Δλ＝λ_c(1−cos θ)，θ 是光子散射前后方向的夹角。前向、侧向、反向分别取 0°、90°、180°。</p>",""],"v4e210876258ed8fb_21":["q317","","<p>同一方向的位置与动量标准差满足 ΔxΔpₓ≥ℏ/2。在非相对论条件下，Δpₓ＝mΔvₓ。要求位置不确定度下限，就用 ℏ 除以 2Δpₓ。</p>",""],"vc4f1f612985bb7c6_14":["q306","","<p>斯特藩–玻尔兹曼定律给出黑体单位面积辐射功率 M＝σT⁴。比较两次辐射功率时取绝对温度之比的四次方。</p>",""],"q318":["q320","","<p>核反应前后，质量数之和与电荷数之和分别守恒。已知放出了什么粒子，就从母核对应的两个数中分别扣除。</p>",""],"q302":["","光源沿视线以 0.6c 远离观察者，发光频率为 600 THz。收到的频率是多少？","<p>光源沿视线远离时，用相对论多普勒公式 f＝f₀√[(1−β)/(1＋β)]，其中 β＝v/c。靠近时根号中的分子分母互换。</p>","<p>代入 β＝0.6，频率之比为 √(0.4/1.6)＝1/2，接收频率为 300 THz。</p>"],"vad02f9872fe47123_15":["","质量 2 kg 的小球以 3 m/s 绕半径 0.5 m 的圆周运动。它相对于圆心的角动量大小是多少？","<p>角动量大小 L＝mrv sin θ。其中 θ 为从参考点指向小球的位矢与速度的夹角。</p>","<p>圆周运动速度沿切线，和半径垂直。故 L＝2×0.5×3＝3 kg·m²/s。</p>"],"v847b428ef8294108_8":["q897","","<p>真空中的高斯定理给出闭合面总电通量 Φ＝Q内/ε₀。通量为零能推出内部净电荷为零，判断各处场强还要看电荷分布与对称性。</p>",""],"va51060b38e87c0df_3":["","两个等量异号点电荷相距 2a，电荷量大小为 q。求中点的场强。","<p>场强按矢量叠加。正电荷的场背离它，负电荷的场指向它。先标出两分场方向，再算大小。</p>","<p>中点距两个电荷都是 a。两场都由正电荷指向负电荷，大小均为 kq/a²，故合场为 2kq/a²，指向负电荷。</p>"],"v847b428ef8294108_1":["q321","","<p>电势是标量，选取同一零点后，各点电荷贡献的电势带符号相加。场强要另按方向合成。</p>",""],"v847b428ef8294108_3":["","空腔内有电荷 ＋q，包围它的金属壳原来不带电，且未接地。内、外表面各有多少电荷？","<p>静电平衡时，导体材料内部场强为零。在金属内作包围空腔的高斯面，面内总电荷一定为零。</p>","<p>内壁须带 −q 才能抵消腔内的 ＋q。金属壳总电荷仍为零，所以外表面带 ＋q。</p>"],"v4709c2f8449709d7_16":["","平行板间充满相对介电常数为 4 的均匀电介质。板上自由电荷不变，板间场强变为真空时的多少？","<p>忽略边缘效应，电位移大小 D 等于极板自由面电荷密度。线性各向同性介质中 D＝ε₀εᵣE。</p>","<p>自由面电荷密度不变，所以 D 不变。εᵣ 从 1 增至 4，场强变成原来的 1/4。</p>"],"v847b428ef8294108_18":["q902","","<p>先判断电容器是否接着电源。恒压电源维持 U 不变，断开后孤立极板的自由电荷量 Q 不变。插满电介质后，电容变为原来的 εᵣ 倍。</p>",""],"v847b428ef8294108_22":["","真空中无限长直导线通 5 A 电流。距导线 2 cm 处磁感应强度多大？","<p>由轴对称性，磁场沿以导线为轴的圆周切线，且一周上大小相同。安培环路定理给出 B·2πr＝μ₀I。</p>","<p>取 r＝0.02 m，μ₀≈4π×10⁻⁷ H/m。代入 B＝μ₀I/(2πr)，得 5×10⁻⁵ T。</p>"],"v847b428ef8294108_19":["","半径 0.1 m 的单匝圆线圈通 2 A 电流。从正面看电流逆时针，圆心处磁场如何？","<p>真空中整圆电流在圆心产生的磁感应强度为 μ₀I/(2R)。右手四指沿电流弯曲，拇指指向磁场方向。</p>","<p>代入得 B＝4π×10⁻⁶ T。四指逆时针弯曲时，拇指指向观察者。</p>"],"va51060b38e87c0df_14":["q326","","<p>楞次定律要求感应电流产生的磁场阻碍原磁通量的变化。先判断原磁通是增大还是减小，再用右手定则由感应磁场反推电流。</p>",""],"v77134f761dfe51d6_1":["q910","","<p>当导体棒、磁场、速度两两垂直，且整根棒在匀强磁场中平动时，动生电动势大小为 BLv。长度用米，速度用米每秒。</p>",""],"v3054357f9acb907c_9":["q909","","<p>法拉第定律给出平均感应电动势的大小 N×单匝磁通变化量的绝对值/Δt。题目给每一匝的磁通时要乘匝数 N。</p>",""],"v3054357f9acb907c_14":["q907","","<p>只受洛伦兹磁力时，力的大小为带电量的绝对值乘 vB sin θ。力的方向垂直于速度，只有沿速度的分力才会改变速率。</p>",""],"v847b428ef8294108_9":["q906","","<p>匀强磁场中直导线所受安培力大小为 F＝BIL sin θ，θ 取电流与磁场的夹角。</p>",""],"v63d0d36800b281ba_15":["","自感系数 0.2 H 的线圈中，电流在 0.1 s 内从 1 A 均匀增至 4 A。自感电动势有多大？","<p>同一线圈的电流变化产生自感。自感系数恒定时，电动势等于 −LΔI/Δt，负号表示阻碍电流的变化。</p>","<p>电流变化率为 (4−1)/0.1＝30 A/s。故电动势大小为 0.2×30＝6 V，方向与原电流相反。</p>"],"v63d0d36800b281ba_22":["","理想平行板电容器充电时，导线电流是 2 mA，板间的位移电流多大？","<p>位移电流等于电位移通量的变化率。忽略边缘效应，穿过两板之间整个横截面的电位移通量大小等于极板自由电荷量。</p>","<p>极板电荷量的变化率等于导线电流，所以位移电流也为 2 mA。</p>"],"v4709c2f8449709d7_19":["","载流子漂移速率为 0.02 m/s，垂直磁场为 0.5 T，霍尔电压测量方向宽 1 cm。电压大小是多少？","<p>稳定时，载流子所受横向电场力与磁场力平衡，故霍尔场强 E＝vB。电压大小是场强乘两测量点的距离。</p>","<p>E＝0.02×0.5＝0.01 V/m。两点相距 0.01 m，所以电压为 0.0001 V，即 0.1 mV。</p>"],"ve5d8b941bf10b0c7_0":["","6 Ω 和 3 Ω 的电阻并联，再与 2 Ω 串联。接上 12 V 电源，求总电流。","<p>先认出接在同一对节点上的并联支路。并联电阻的倒数相加，串联电阻直接相加。</p>","<p>并联部分为 1/(1/6＋1/3)＝2 Ω，总电阻为 4 Ω。总电流为 12/4＝3 A。</p>"],"ve5d8b941bf10b0c7_1":["","串联交流电路中，电阻 3 Ω，感抗 6 Ω，容抗 2 Ω。阻抗大小是多少？电流超前还是滞后？","<p>串联电路先算净电抗 X＝感抗−容抗，再算阻抗大小 √(R²＋X²)。X 为正时呈感性，电流滞后电压。</p>","<p>净电抗为 4 Ω，阻抗大小 √(3²＋4²)＝5 Ω。电路呈感性，所以电流滞后。</p>"],"v847b428ef8294108_4":["","静止点电荷在非零匀强电场与匀强磁场中释放，刚释放时受哪些电磁力？","<p>电场力 qE 与速度无关。磁场力 qv×B 的大小还要看速度及其与磁场的夹角。</p>","<p>刚释放时 v＝0，磁场力为零。此时只受电场力，正电荷沿电场方向，负电荷沿相反方向。</p>"],"vce06f5581fb6852f_18":["q323","","<p>球对称带电薄壳内部处处场强为零，因此壳内与表面等势。取无穷远为电势零点，表面电势为 kQ/R。</p>",""],"v847b428ef8294108_5":["","质点的位置为 x＝t²、y＝3t，单位用米和秒。求 t＝2 s 时的速度和加速度。","<p>把两个坐标分别对时间求导，得到速度分量。再求一次导数，得到加速度分量。</p>","<p>速度为 (2t, 3)，加速度为 (2, 0)。代入 t＝2，得速度 (4, 3) m/s，加速度 (2, 0) m/s²。</p>"],"vd7aa348a1276c7f4_2":["q1053","","<p>先把加速度对时间积分得到速度，再把速度积分得到位移。本题从静止出发，v(t)＝2t，所以从 0 到 t 的位移是 t²。</p>",""],"vd7aa348a1276c7f4_1":["","已知 x＝2t、y＝4t−t²，t≥0。求轨迹方程。","<p>用较简单的坐标式解出时间，代入另一个坐标式。时间的取值范围也要转成坐标的范围。</p>","<p>由 x＝2t 得 t＝x/2。代入 y 得 y＝2x−x²/4，其中 x≥0。</p>"],"va51060b38e87c0df_15":["","向东走 6 m，再向西走 2 m，共用时 4 s。求路程、位移与平均速度。","<p>路程把各段长度相加，位移等于末位置减初位置。平均速度等于位移除以总时间。</p>","<p>取向东为正。路程为 6＋2＝8 m，位移为 6−2＝4 m，平均速度为 1 m/s，方向向东。</p>"],"v3054357f9acb907c_5":["","列车以 20 m/s 向东行驶，人相对列车向西走 2 m/s。人相对地面的速度是多少？","<p>在经典力学中，人对地的速度等于人对车的速度加上车对地的速度。各分量要用同一个正方向。</p>","<p>取向东为正，人对车是 −2 m/s，车对地是 20 m/s。相加得 18 m/s，向东。</p>"],"va51060b38e87c0df_18":["","从 5 m 高处水平抛出小球，初速 3 m/s，忽略空气阻力，取 g＝10 m/s²。落地时水平走了多远？","<p>平抛的竖直初速度是零，用 h＝gt²/2 求飞行时间。水平方向不受力，速度保持不变。</p>","<p>t＝√(2h/g)＝1 s。将同一个时间代入水平位移 x＝v₀t，得 3 m。</p>"],"vd7aa348a1276c7f4_0":["","物体沿半径 2 m 的圆运动，瞬时速率为 4 m/s，速率每秒增加 6 m/s。求加速度大小。","<p>切向加速度等于速率变化率，法向加速度大小为 v²/R。两者相互垂直，用勾股定理合成。</p>","<p>切向为 6 m/s²，法向为 16/2＝8 m/s²。合加速度为 √(6²＋8²)＝10 m/s²。</p>"],"v847b428ef8294108_7":["","转角 θ＝2t³＋t，单位用弧度和秒。求第 1 秒末角速度和角加速度。","<p>角速度是转角对时间的一阶导数，角加速度是角速度对时间的导数。</p>","<p>ω＝6t²＋1，α＝12t。代入 t＝1，得 7 rad/s 和 12 rad/s²。</p>"],"v847b428ef8294108_0":["","质量 2 kg 的木块在水平面上向右滑，受向右拉力 10 N 和摩擦力 4 N。求加速度。","<p>先定正方向，再把各力在该方向的分量带符号相加。牛顿第二定律写成合力等于质量乘加速度。</p>","<p>重力与支持力相抵。取向右为正，水平合力为 10−4＝6 N，加速度为 6/2＝3 m/s²，向右。</p>"],"vd7aa348a1276c7f4_18":["q1056","","<p>动量定理给出末动量＝初动量＋合外力的冲量。恒力的冲量等于力乘时间，反向力的冲量取负。</p>",""],"va51060b38e87c0df_5":["","冰面上两人起初静止，推开后质量 60 kg 的人向右滑行 2 m/s。另一人质量 40 kg，速度是多少？","<p>把两人当作一个系统。若水平方向外力冲量可忽略，则水平总动量在推开前后相等。</p>","<p>取向右为正，初动量为零。60×2＋40v＝0，解得 v＝−3 m/s，即向左 3 m/s。</p>"],"vd7aa348a1276c7f4_7":["","1 kg 与 3 kg 的两个质点分别在 x＝0 m 和 x＝4 m。质心在哪？","<p>质心坐标是各质点坐标按质量加权的平均值。先算各自质量乘坐标的总和，再除以总质量。</p>","<p>x＝(1×0＋3×4)/(1＋3)＝3 m，离较重的质点 1 m。</p>"],"va51060b38e87c0df_8":["","10 N 的力与水平向右的速度成 60°。物体以 2 m/s 向右匀速走了 4 m，该力做功多少？瞬时功率多少？","<p>恒力做功 W＝Fs cos θ，瞬时功率 P＝Fv cos θ。只有沿运动方向的力分量有贡献。</p>","<p>沿速度方向的力为 10 cos 60°＝5 N。功为 5×4＝20 J，功率为 5×2＝10 W。</p>"],"v3054357f9acb907c_6":["q1054","","<p>动能定理说明合外力做功等于末动能减初动能。分别把两个速率平方再相减，质量保持不变。</p>",""],"va51060b38e87c0df_17":["","质量 2 kg 的物体下降 3 m，取 g＝10 m/s²。重力做功和重力势能变化各是多少？","<p>保守力做功等于对应势能变化的负值。近地面重力势能变化 ΔU＝mgΔh，上升时 Δh 为正。</p>","<p>下降时 Δh＝−3 m，故 ΔU＝−60 J。重力与位移同向，做功 ＋60 J。</p>"],"vd7aa348a1276c7f4_10":["","质量 3 kg、长 2 m 的均匀细杆绕过一端且垂直于杆的轴转动，求转动惯量。","<p>细杆绕过质心的平行轴有 I₀＝mL²/12。平行轴定理给出 I＝I₀＋md²，其中 d 是两轴的垂直距离。</p>","<p>质心在中点，两轴相距 L/2＝1 m。I₀＝3×2²/12＝1 kg·m²，所以 I＝1＋3×1²＝4 kg·m²。</p>"],"vce06f5581fb6852f_2":["q1055","","<p>绕固定轴转动时，各外力对该轴的力矩相加得到合力矩 M。定轴转动定律 M＝Iα，已知转动惯量 I 就能求角加速度 α。</p>",""],"v75c2c9f826c1dc6f_15":["","人站在低摩擦转台上，收臂后总转动惯量从 6 降到 4 kg·m²，原角速度为 2 rad/s。求收臂后角速度。","<p>把人与转台看作整体。若对转轴的外力矩可忽略，则角动量守恒，I₁ω₁＝I₂ω₂。</p>","<p>初角动量为 6×2＝12 kg·m²/s。收臂后角速度为 12/4＝3 rad/s。</p>"],"vd4c37ced7f847215_18":["","两颗卫星绕同一行星做圆周运动，第二颗轨道半径是第一颗的 4 倍，线速度之比是多少？","<p>让万有引力提供向心力，GMm/r²＝mv²/r。约掉卫星质量得 v＝√(GM/r)。半径要从行星中心算起。</p>","<p>中心天体相同，v₂/v₁＝√(r₁/r₂)＝√(1/4)＝1/2。</p>"],"vd7aa348a1276c7f4_11":["","小球竖直上抛，不计空气阻力。升到最高点时速度和加速度分别怎样？","<p>速度由此刻的运动状态决定，加速度由合力决定。到达最高点时仍要检查受力。</p>","<p>小球由上升转为下降，瞬时速度为零。重力仍向下，所以加速度竖直向下，大小为 g。</p>"],"vd4c37ced7f847215_1":["","质量 2 kg 的质点沿 y＝3 m 向右以 4 m/s 运动，求它相对原点的角动量。","<p>大小等于动量乘参考点到运动直线的垂直距离。方向由位矢叉乘动量决定，取向右为 x 正向，向上为 y 正向。</p>","<p>垂距为 3 m，大小为 2×4×3＝24 kg·m²/s。L_z＝xp_y−yp_x＝−24 kg·m²/s，方向垂直纸面向里。</p>"],"va9189d4b313af158_2":["","卫星绕行星做椭圆运动，远地点到行星中心的距离为近地点的 3 倍，远地点速率为 2 km/s。求近地点速率。","<p>引力始终指向行星中心，对该点的力矩为零。近、远地点的速度都垂直于径向，所以这两处的角动量大小均为 mrv。</p>","<p>令 r近v近＝r远v远，代入距离比得 v近＝3×2＝6 km/s。</p>"],"v847b428ef8294108_11":["","2 kg 的小车以 3 m/s 向右撞上静止的 1 kg 小车，两车粘在一起。忽略水平外力冲量，求共同速度。","<p>碰撞时总动量守恒，粘在一起说明碰后两车具有同一速度。用碰前总动量除以两车总质量。</p>","<p>总动量为 2×3＋1×0＝6 kg·m/s，总质量 3 kg。共同速度为 2 m/s，向右。</p>"],"v40c1a3fa5c9f612a_10":["","一束光与平面镜镜面夹角为 30°。反射角是多少？","<p>入射角和反射角都以镜面的法线为基准。反射定律给出反射角等于入射角。</p>","<p>法线垂直镜面，入射角为 90°−30°＝60°，所以反射角为 60°。</p>"],"v45af5c5672905ecf_1":["q327","","<p>题目问“形成条件”时，先分清谁提出了现实任务，哪些已有学说提供了理论材料。前者可涉及阶级基础，后者是理论来源。</p>",""],"v1525b3ac475aa23b_42":["","马克思主义研究社会发展规律，又以改变现实为目标。这分别说明什么？","<p>科学性看理论能否揭示客观规律，实践性看理论与现实活动的关系。</p>","<p>研究社会发展规律体现科学性。指导人们改造现实，体现实践性。</p>"],"v1525b3ac475aa23b_0":["q1029","","<p>读到思维和存在的关系，先区分题目问的是“谁决定谁”还是“能不能认识”。两个问题对应不同的哲学分歧。</p>",""],"v09ae0c4d52421418_1":["","某观点认为万物都是个人感觉的集合，属于哪种哲学立场？","<p>先看它把物质还是意识当作世界的本原。若把意识当作本原，再看指个人意识还是独立于人的某种精神。</p>","<p>把个人的感觉当成万物存在的根据，属于主观唯心主义。</p>"],"v45af5c5672905ecf_15":["","一种粒子在被实验发现以前已经存在。这体现物质的什么特性？","<p>哲学上的物质范畴概括各种具体事物的共同属性。判断时看它的存在是否以人能否感知和承认为条件。</p>","<p>实验改变了人对粒子的认识，粒子的存在独立于这种认识，体现客观实在性。</p>"],"v1525b3ac475aa23b_1":["","书放在行驶列车的桌上，为什么能说它既运动又静止？","<p>静止是相对于一定参照物和一定条件而言的。比较位置变化时要把参照物写清楚。</p>","<p>书相对桌面位置不变，相对地面的位置不断变化。两种判断的参照物不同，可以同时成立。</p>"],"v3f35166c6d8e6c4d_7":["q330","","<p>把设计、制造、建成后的存在分开。意识通过人的实践指导制造，物体建成后怎样运动还要看客观条件。</p>",""],"v09ae0c4d52421418_2":["q1031","","<p>“规律是否随人的意愿改变”和“规律在什么条件下起作用”要分开回答。条件发生变化时，同一规律可能带来不同结果。</p>",""],"v1525b3ac475aa23b_6":["","为什么只研究人的生理结构，无法充分说明人的社会本质？","<p>题目问现实的人的本质，要分析人在劳动、交往等活动中形成的社会关系。</p>","<p>生理结构说明人的自然属性。人的现实社会角色及其关系还取决于具体历史条件，因而要从社会关系的总和来理解人的本质。</p>"],"q329":["","工厂依据试产结果修改原来的生产方案，再按新方案组织生产。实践与理论怎样相互作用？","<p>看哪一步提供认识的材料和检验，哪一步用已有认识指导行动。</p>","<p>试产暴露问题，推动方案修订。修改后的方案又指导下一轮生产，效果还要在生产中检验。</p>"],"v1525b3ac475aa23b_2":["q917","","<p>分析系统先看整体任务，再看各环节如何衔接。检票决定每分钟能进多少人，列车运力决定能运走多少人。</p>",""],"v1525b3ac475aa23b_3":["q926","","<p>“度”是事物保持自身性质的数量界限。判断是否发生质变，要指出什么量在积累，是否已经达到引起性质变化的临界点。</p>",""],"v45af5c5672905ecf_5":["q1032","","<p>辩证否定的实质是扬弃。答题时交代推动变化的内部矛盾，再分别写克服了哪些局限、保留了哪些合理因素。</p>",""],"v1525b3ac475aa23b_40":["q336","","<p>同一性看矛盾双方怎样相互依存、在一定条件下相互转化。斗争性看双方有哪些相互排斥的倾向。材料出现竞争与合作时，逐一对应。</p>",""],"vde151245670b6e2d_4":["q337","","<p>普遍性说明不同情形中有共同的规律，特殊性说明具体条件会改变规律的表现。迁移经验前要比较两地条件。</p>",""],"v7c5609ce7855f79b_7":["q922","","<p>多个矛盾中，决定事物发展方向和进程、起主导作用的是主要矛盾。同一矛盾内部，居支配地位、决定事物性质的是矛盾的主要方面。本题问多个问题如何安排。</p>",""],"v45af5c5672905ecf_3":["","知道洪水有客观规律，修堤和调度水库还有意义吗？","<p>规律具有客观性。人可以认识规律，根据条件预测结果，并通过实践改变部分条件。</p>","<p>修堤改变防洪条件，调度水库改变下游洪峰到来的时间和大小。根据水文规律采取措施，体现主观能动性。</p>"],"v795b0caec2c09312_10":["","一件产品刚推出，能据此断定它属于哲学上的新事物吗？","<p>判断新事物要考察它是否符合事物发展的客观规律、是否具有发展前途。</p>","<p>推出时间只能说明先后。还要检查它能否克服旧产品的局限、适应发展需要，仅凭日期不能断定。</p>"],"v795b0caec2c09312_9":["q333","","<p>判定因果关系需要说明前一因素如何引起后一变化。时间先后只能提供线索，还要检查是否有其他因素也发生了改变。</p>",""],"v1525b3ac475aa23b_10":["","为检验肥料的作用，在两块条件相近的试验田作对照种植，主要属于哪类实践？","<p>同样是种植，分类要看活动的直接目的。生产农产品属于物质生产，控制条件以验证假设属于科学实验。</p>","<p>这里设置对照是为了判断肥料的效果，所以主要属于科学实验。</p>"],"v3f35166c6d8e6c4d_22":["q342","","<p>“认识的最终来源”讨论人类知识如何产生。“个人获得知识的途径”讨论一个人怎样学到已有成果。</p>",""],"v1525b3ac475aa23b_13":["q929","","<p>感性认识反映事物的现象和外部联系，理性认识把握本质与内部联系。区分时看认识是否已从个别事实提炼出一般联系。</p>",""],"v45af5c5672905ecf_16":["q1036","","<p>第一次飞跃由感性认识到理性认识，第二次由理性认识回到实践。读材料时找出形成解释和实际检验解释的两处动作。</p>",""],"v45af5c5672905ecf_7":["q1034","","<p>真理要求认识符合客观实际。判断一种检验方式是否充分，要看它能不能把主观认识与客观结果放在一起比较。</p>",""],"v17fd7b88f306f816_8":["q345","","<p>真理的客观性回答认识的内容是否符合实际。相对性说明一项具体真理的适用条件和认识深度有限。两点可以同时成立。</p>",""],"v1525b3ac475aa23b_18":["q346","","<p>事实判断回答对象实际怎样，价值判断回答对象对特定主体有什么意义。先找客观数据，再找各方需要。</p>",""],"v3f35166c6d8e6c4d_6":["","“人的认识只是被动接收外部刺激。”这一观点遗漏了什么？","<p>辩证唯物主义认识论强调在实践基础上能动地反映客观世界。看材料有没有体现主体的选择、加工和检验。</p>","<p>人能主动设计实验、筛选材料、抽象出规律，还能用实践检验判断。题中遗漏了认识的能动性。</p>"],"v17fd7b88f306f816_9":["","社区先走访居民，再集中意见形成方案，交居民试用并根据反馈改进。这体现什么工作方法？","<p>群众路线的工作方法要看意见从哪里来，如何集中，又回到哪里接受检验。</p>","<p>走访和集中意见体现从群众中来。让居民试用并继续修改体现到群众中去。</p>"],"v1525b3ac475aa23b_4":["","农民根据气温变化调整播种期，改变的是规律本身吗？","<p>自然规律具有客观性。分析人的活动时，找出人可以选择的行动以及必须遵守的客观条件。</p>","<p>作物发芽对温度的要求仍然存在。农民调整播种时间，使播种时的气温满足要求，体现对规律的认识和利用。</p>"],"v3f35166c6d8e6c4d_28":["q941","","<p>社会存在指社会生活的物质方面，社会意识指社会生活的精神方面。把材料中的生活条件和人们对条件的看法分别找出来。</p>",""],"v1525b3ac475aa23b_39":["q350","","<p>社会意识的相对独立性常表现为与社会存在变化不同步，也表现为对社会存在的能动反作用。前者看先后，后者看产生了什么影响。</p>",""],"v1525b3ac475aa23b_11":["q349","","<p>生产力说明人们用什么手段、具有什么生产能力。生产关系说明人们在生产中怎样占有、协作和分配。把设备技术与部门利益分开分析。</p>",""],"ve112500a1ac9a224_3":["q947","","<p>“经济基础”是一个社会关系概念。答题时把生产资料本身与生产资料归谁占有、产品如何分配分开。</p>",""],"ve112500a1ac9a224_10":["","新技术已经可以跨厂共享，但旧的生产组织和分配方式使各厂不愿合作。属于哪一对社会基本矛盾？","<p>先确定冲突双方。生产能力与生产中的经济关系不适应，属于生产力和生产关系的矛盾。经济关系与相应政治法律制度不适应，则涉及经济基础和上层建筑。</p>","<p>新技术提高了协作生产的能力，组织和分配方式属于生产关系。这里是生产关系制约生产力发展。</p>"],"v3f35166c6d8e6c4d_20":["q352","","<p>比较社会革命与改革，先看社会基本制度有无根本变化，再从生产力和生产关系、经济基础和上层建筑的矛盾运动解释共同根源。</p>",""],"v949bacb7b9704ffc_14":["q351","","<p>把历史发展的决定力量与具体事件中个人的作用分开。分析个人贡献时要指出方案如何依靠群众的实践变成现实。</p>",""],"v45af5c5672905ecf_21":["q355","","<p>科学技术转化为现实生产力，要落实到劳动者、劳动资料和生产过程。判断题先查成果已经走到了哪个环节。</p>",""],"v1525b3ac475aa23b_7":["q348","","<p>自然资源属于地理环境提供的物质条件。判断“必然”是否成立，要看具备这个条件后，是否仍受其他社会条件制约。</p>",""],"v1525b3ac475aa23b_9":["","“历史上一切重大变化都由少数英雄的个人意志决定。”这个观点错在哪里？","<p>看它把什么力量当作社会历史发展的决定因素。唯物史观从物质生产条件和群众实践考察历史进程。</p>","<p>把个人意志当作唯一决定力量属于英雄史观。个人能够影响进程，但其活动受历史条件制约，离不开人民群众的实践。</p>"],"vde151245670b6e2d_22":["","区分不同阶级，为什么要考察人们同生产资料的关系？","<p>阶级是一定生产关系中的社会集团。分析阶级地位，要看生产资料的占有、劳动组织中的地位和获得社会财富的方式。</p>","<p>对生产资料的占有关系影响谁能支配生产条件、如何占有劳动成果，这是区分阶级的重要依据。</p>"],"v1525b3ac475aa23b_15":["q357","","<p>使用价值说明商品能满足什么需要，价值反映凝结在商品中的无差别的人类劳动。分析生产要素时，要分清形成物质财富与创造商品价值这两个问题。</p>",""],"v1525b3ac475aa23b_14":["","商品生产者独立决定做什么，产品却卖不出去。这体现商品生产中的什么矛盾？","<p>私人劳动由各生产者独立安排。社会分工又要求它成为社会总劳动的一部分，这要通过商品交换得到确认。</p>","<p>产品没卖出去，私人劳动还未通过交换获得社会承认，体现私人劳动和社会劳动的矛盾。</p>"],"v1525b3ac475aa23b_17":["q359","","<p>先看生产率提高发生在一家企业还是全行业。全行业普遍提高时，单位商品的社会必要劳动时间缩短，单位价值量按原生产率与新生产率的比值变化。</p>",""],"vde151245670b6e2d_25":["q358","","<p>标价只需观念中的货币。交易时立即交钱取货体现流通手段。商品先交付，以后偿还债务，货币执行支付手段职能。</p>",""],"v1525b3ac475aa23b_37":["q361","","<p>劳动力的价值取决于维持其再生产所需的生活资料等。劳动力的使用价值在于它能创造新价值。比较这两个量，才能判断有没有剩余价值。</p>",""],"v17fd7b88f306f816_3":["q1040","","<p>生产中要区分已有价值的转移和新价值的创造。具体劳动生产使用价值并转移生产资料的价值，抽象劳动形成新价值。</p>",""],"v1525b3ac475aa23b_34":["q962","","<p>先看工作日是否延长，再看必要劳动时间怎样缩短。延长工作日对应绝对剩余价值，社会生产率普遍提高并降低劳动力价值对应相对剩余价值。单个企业率先提高效率还可能得到超额剩余价值。</p>",""],"v1525b3ac475aa23b_36":["q363","","<p>剩余价值 m＝产品价值−本期耗费的不变资本和可变资本。求剩余价值率用 m/v，求利润率用 m 除以全部预付资本。本题预付资本在本期全部耗尽。</p>",""],"v3f35166c6d8e6c4d_14":["q367","","<p>按增殖作用分，区分不变资本与可变资本。按生产资本价值周转方式分，区分固定资本与流动资本。找一种能同时落在两套分类中的材料即可检验等同关系。</p>",""],"v1525b3ac475aa23b_35":["q366","","<p>一年周转次数＝12 个月除以一轮所需月数。每一轮的剩余价值＝预付可变资本×剩余价值率，再乘年周转次数。</p>",""],"v1525b3ac475aa23b_8":["q368","","<p>积累率用转化为追加资本的剩余价值除以全部剩余价值。判断再生产类型时，看下一轮是否追加生产资料和劳动力。</p>",""],"v09ae0c4d52421418_9":["q369","","<p>第Ⅰ部类生产生产资料，第Ⅱ部类生产消费资料。简单再生产时，Ⅰ部类工人和资本家需要的消费资料，正好同Ⅱ部类要补偿的生产资料等值。</p>",""],"v1525b3ac475aa23b_20":["q370","","<p>判断相对过剩时，比较商品供给和人们有支付能力的需求。实际需要还受收入、价格等条件限制，未必都能转化为购买。</p>",""],"v1525b3ac475aa23b_19":["","两块面积相同的土地投入相同，肥沃地块产量更高。在同一市场价格下形成的额外收益可能转化为什么地租？","<p>先找收益差别的来源。由土地肥力或位置差异形成的是级差地租Ⅰ，由同一块土地连续追加投资的生产率差异形成的是级差地租Ⅱ。</p>","<p>这里的差异来自土地原有肥力。肥沃地块单位生产成本较低，超额利润可转化为级差地租Ⅰ。</p>"],"vde151245670b6e2d_26":["","银行垄断资本和工业垄断资本通过长期参股、人事联系相互融合，形成什么资本？","<p>判断金融资本要看两个主体是否处于垄断地位，以及是否形成了稳定的相互控制和融合关系。</p>","<p>材料同时给出银行垄断资本、工业垄断资本及其融合方式，因此形成的是金融资本。</p>"],"v45af5c5672905ecf_11":["q372","","<p>先找出仍存在独立利益的主体，再看它们争什么。垄断能限制某些竞争，却保留了各方争夺利润和市场的动力。</p>",""],"vde151245670b6e2d_15":["","政府用财政资金长期采购大型垄断企业的产品，扶持该行业。这体现了哪种结合？","<p>区分银行与工业垄断资本的融合，以及国家政权同私人垄断资本的结合。判断时看是否运用了公共财政或国家调节手段。</p>","<p>政府以财政采购支持垄断企业，体现国家通过经济手段干预和调节经济，是国家垄断资本主义的一种表现。</p>"],"v1525b3ac475aa23b_24":["q374","","<p>跨国分工把不同地区的生产环节连接起来。分析利弊时，分别考察分工能否提高效率，以及关键环节中断后其他环节能否继续运行。</p>",""],"v45af5c5672905ecf_18":["","扩大社会福利就能说明资本主义基本矛盾已经消失吗？","<p>资本主义基本矛盾是生产社会化和生产资料资本主义私人占有之间的矛盾。判断变化的性质，要看生产资料占有关系是否发生根本改变。</p>","<p>福利政策可以调节收入分配、缓和社会矛盾。单凭福利扩大无法得出生产资料占有关系已根本改变的结论。</p>"],"v45af5c5672905ecf_13":["q375","","<p>说明社会主义从空想到科学的理论基础，要分别回答社会发展一般规律如何被揭示，以及资本主义剥削关系如何被揭示。</p>",""],"v1525b3ac475aa23b_25":["q376","","<p>共同原则要结合具体历史条件来实现。判断能否移用一种发展道路时，先比较生产力水平、社会结构和所处的历史环境。</p>",""],"v1525b3ac475aa23b_26":["","社会主义基本制度确立后，为什么还需要改革？","<p>基本制度确立后，生产力仍在发展，具体体制与现实需要之间仍会出现不适应。</p>","<p>调整阻碍生产力发展的体制机制，可以使生产关系适应生产力、上层建筑适应经济基础，推动社会主义制度自我完善和发展。</p>"],"v1525b3ac475aa23b_28":["q379","","<p>按需分配是社会整体的分配原则，依赖生产力高度发展、社会财富充分涌流等条件。判断时要区分一项局部福利和整个社会的分配方式。</p>",""],"v3f35166c6d8e6c4d_19":["q378","","<p>人的全面发展涉及人的能力、社会关系和个性的充分发展。检查材料时要区分物质条件的改善与人的实际发展状况。</p>",""],"v1525b3ac475aa23b_5":["","各国经历的具体历史道路不同，能否推出社会发展没有共同规律？","<p>社会形态更替具有统一性和多样性。统一性指一般规律，多样性指不同国家实现这种发展的具体道路。</p>","<p>历史起点和条件不同会带来道路差异。道路差异本身无法否定生产关系要适应生产力发展状况等一般规律。</p>"],"v3f687a88cdb6c071_32":["","把已有理论用于新的社会条件，为什么还要重新调查？","<p>理论来自实践，也要在新的实践中接受检验和发展。应用时要先弄清原来结论成立的条件。</p>","<p>调查能发现条件和问题发生了哪些变化，据此调整具体判断，再用实践结果检验。</p>"],"v852070c113b46d7a_5":["q155","","<p>古典概型要求各结果等可能，概率等于符合条件的结果数除以总数。固定甲所在的组，就不用给两个组编号。</p>",""],"v0628a5f3e78f7d5a_6":["q153","","<p>无放回时，每抽一次，剩余总数减 1。若按组合计数，分母为从全体中选指定张数的组合数。</p>",""],"v852070c113b46d7a_0":["q150","","<p>“都不发生”是并集的补集。先用容斥公式 P(A∪B)＝P(A)＋P(B)−P(A∩B)，再用 1 减去并集概率。</p>",""],"v611c2f262d145dc8_7":["q552","","<p>条件概率 P(A∣B)＝P(A∩B)/P(B)，其中 P(B)＞0。也可以直接在已知条件留下的范围内计数。</p>","<p>先把第二个位置固定为白球。余下 9 个位置放着 4 红 5 白，各位置等可能抽到红球，所以第一个位置是红球的概率为 4/9。</p>"],"v0628a5f3e78f7d5a_3":["","已知从甲箱取球的概率为 0.4，其余从乙箱取。甲、乙箱中红球分别占 1/2、1/3，取到红球的概率是多少？","<p>全概率公式适用于已知各来源的比例和各自的命中率，要求总命中率。每条路径上的概率相乘，不同来源再相加。</p>","<p>甲箱贡献 0.4×1/2＝0.2，乙箱贡献 0.6×1/3＝0.2。两者相加得 0.4。</p>"],"v611c2f262d145dc8_12":["q158","","<p>已知结果要反推来源，用贝叶斯公式。目标来源与结果同时发生的概率，除以这个结果发生的总概率。</p>","<p>按 100 份文档算。有错的 10 份里，9 份被标记。无错的 90 份里，也有 9 份被误标。</p><p>已知文档被标记，范围就只剩这 18 份。其中 9 份有错，所以概率为 9/18＝1/2。</p>"],"v0628a5f3e78f7d5a_5":["q969","","<p>互斥看交集是否为空。独立看交集概率是否等于两者概率的乘积。两个正概率事件若互斥，就不可能独立。</p>",""],"v611c2f262d145dc8_0":["q160","","<p>两两独立只查每一对。相互独立还要查任取三个、四个直到全部事件，交集概率是否等于各自概率之积。</p>",""],"v8efb1fcba260b699_6":["","两个独立元件正常的概率分别为 0.9 和 0.8。把它们串联、并联，可靠性各为多少？","<p>串联要全部正常。并联只需一个正常，反过来算同时失效通常更快。</p>","<p>串联为 0.9×0.8＝0.72。并联失效需两个都坏，概率 0.1×0.2＝0.02，所以并联可靠性为 0.98。</p>"],"v806e9872a82d9276_7":["","每次命中率为 0.6，独立射击 3 次，恰好命中 2 次的概率是多少？","<p>每次成功率相同且各次独立时，先选成功的位置，再乘这一种排列的概率。</p>","<p>未中的一次有 3 个可能位置。每种概率为 0.6²×0.4，合计 3×0.6²×0.4＝0.432。</p>"],"v0628a5f3e78f7d5a_4":["q162","","<p>分布函数 F(x)＝P(X≤x)。恰好取到一点的概率等于该点的跳跃高度。</p>",""],"v611c2f262d145dc8_13":["q976","","<p>密度在整个实轴下的面积为 1。含绝对值的偶函数可只积右半边，再乘 2。</p>","<p>在正半轴上，∫₀^∞ e⁻ˣ dx＝1，故 2A＝1，A＝1/2。再从 0 积到 1，得到 (1−e⁻¹)/2。</p>"],"v0628a5f3e78f7d5a_7":["q167","","<p>先找 Y 可能取到的范围，再把 Y≤y 改写成 X 的条件。负对数是递减函数，反解时不等号会换方向。</p>",""],"vdb8d4bca93a8d196_0":["q569","","<p>不放回且不计顺序，用组合数。恰好 1 件次品意味着另 1 件必须是正品。</p>","<p>从 3 件次品里选 1 件，从 5 件正品里选 1 件，有 3×5＝15 种。全部取法 C(8,2)＝28 种，概率为 15/28。</p>"],"v8efb1fcba260b699_5":["q169","","<p>固定次数中恰好成功 k 次用二项分布。C(n,k) 选成功位置，再乘 pᵏ 和失败概率的 n−k 次方。</p>",""],"v852070c113b46d7a_7":["q170","","<p>齐次泊松过程先把速率乘时间，得到区间均值 λ。求至少两次，可用 1 减去零次和一次的概率。</p>",""],"q171":["q566","","<p>在区间上均匀分布，概率就是目标区间长度除以总区间长度。有条件时，先把总区间缩到条件允许的部分。</p>",""],"q173":["q173","","<p>指数分布满足无记忆性。已使用的时间不影响剩余等待时间，继续超过 t 年的概率为 exp(−λt)，λ 是均值的倒数。</p>",""],"v0628a5f3e78f7d5a_0":["q172","","<p>正态变量先减均值，再除以标准差，得到标准正态变量。若题目给的是方差，先开平方。</p>",""],"v852070c113b46d7a_2":["q572","","<p>二项分布的均值为 np，方差为 np(1−p)。泊松分布的均值和方差都等于参数 λ。</p>",""],"q179":["q576","","<p>指示变量只有 0 和 1。把已知的联合概率填入表，再用每行、每列的总数减去已知格子。</p>","<p>同为 1 的概率为 0.25。只有 X 为 1 的概率为 0.6−0.25＝0.35，只有 Y 为 1 的概率为 0.4−0.25＝0.15。余下 0.25 是同为 0，故相等的概率是 0.5。</p>"],"v0628a5f3e78f7d5a_10":["q580","","<p>求 X 的边缘密度，就固定 x，把所有可能的 y 积掉。积分上下限要从区域条件读。</p>","<p>三角形面积是 1/2，均匀密度为 2。固定 x＝0.4，y 从 0 到 0.4，故密度是 2×0.4＝0.8。</p>"],"q175":["q581","","<p>条件密度等于联合密度除以相应的边缘密度。均匀取点时，固定 x 得到的竖直截线上仍均匀。</p>",""],"vdb8d4bca93a8d196_2":["q582","","<p>若 X、Y 独立，任意两个分别只限制 X 和 Y 的事件，交集概率都等于各自概率乘积。找反例时，试两个不能同时满足的条件。</p>",""],"v0628a5f3e78f7d5a_11":["","已知 E(X)＝2，E(Y)＝3，E(XY)＝8，求协方差。","<p>协方差衡量两变量偏离各自均值时的共同变化。用 Cov(X,Y)＝E(XY)−E(X)E(Y)。</p>","<p>先算均值之积 2×3＝6，再从乘积的期望 8 中减去 6，得到 2。</p>"],"veb247776f0e7c3fc_12":["q174","","<p>在区域上密度恒定时，总概率＝密度×面积。先根据不等式确定图形的底和高。</p>",""],"v611c2f262d145dc8_2":["q182","","<p>两个独立连续变量相加用卷积。固定和 z，一个取 x，另一个只能取 z−x。两者都要大于 0，所以 0＜x＜z。</p>",""],"q584":["q586","","<p>最大值不超过 k，等价于每个数都不超过 k。要求恰好是 k，再减去最大值不超过 k−1 的概率。</p>",""],"q177":["","独立抽 4 次，甲乙丙每次等可能。恰出现两次甲、一次乙、一次丙的概率？","<p>多项分布先排各类别的位置，同类之间交换不产生新排列。最后乘每个排列的概率。</p>","<p>4 个位置选两个给甲，余下两个分给乙和丙，共 6×2＝12 种。每种概率 (1/3)⁴，合计 4/27。</p>"],"vdb8d4bca93a8d196_5":["","若 E(X)＝2，E(Y)＝5，求 E(3X−Y＋1)。","<p>期望是线性的。常数保留，系数可以移到期望外，无需假设独立。</p>","<p>3E(X)−E(Y)＋1＝3×2−5＋1＝2。</p>"],"v852070c113b46d7a_8":["q596","","<p>每一对相邻结果相同时记 1，不同时记 0。指示变量的期望就是事件概率，把它们相加即可。</p>","<p>12 次掷骰有 11 对相邻结果。给定前一次点数，下一次相同的概率为 1/6。故期望为 11×1/6＝11/6。</p>"],"v806e9872a82d9276_9":["q183","","<p>二阶矩是平方的期望。要求方差，再减去均值的平方。</p>",""],"vdb8d4bca93a8d196_20":["q607","","<p>独立变量相加时方差相加。把随机变量乘常数，方差要乘这个常数的平方。</p>",""],"v0628a5f3e78f7d5a_9":["q608","","<p>展开 D(X＋Y)＝D(X)＋D(Y)＋2Cov(X,Y)。相关系数是协方差除以两个标准差的乘积。</p>",""],"vdb8d4bca93a8d196_16":["q191","","<p>协方差矩阵的对角元是方差，非对角元是协方差。将协方差除以标准差之积，结果必须在 [−1,1] 内。</p>",""],"v806e9872a82d9276_2":["q597","","<p>协方差为零称为不相关。独立且有有限二阶矩时一定不相关，只给均值则无法判断。</p>",""],"q237":["q238","","<p>强制过原点时，令直线为 y＝bx。使残差平方和最小的斜率为 Σxᵢyᵢ / Σxᵢ²。</p>",""],"vdb8d4bca93a8d196_21":["","公平骰子已掷出偶数，点数大于 3 的概率是多少？","<p>先将样本空间限制在已知事件内，再算其中满足要求的比例。</p>","<p>偶数只有 2、4、6，三者仍等可能。4、6 大于 3，故概率为 2/3。</p>"],"v611c2f262d145dc8_4":["q974","","<p>切比雪夫不等式给出偏离均值至少 ε 的概率上界，等于方差除以 ε²。只要方差有限，无需知道具体分布。</p>",""],"q192":["","非负随机变量 X 的均值为 4。X 至少为 10 的概率最多是多少？","<p>马尔可夫不等式要求 X 非负、门槛 a 为正。此时 P(X≥a) ≤ E(X)/a。</p>","<p>代入得 4/10＝0.4。让 X 以 0.4 的概率等于 10，其余时候为 0，恰好达到这个上界。</p>"],"q194":["q194","","<p>依概率收敛到 0 要求对每个固定 ε＞0，绝对值超过 ε 的概率都趋近于 0。单次取值可能很大，关键看发生概率。</p>",""],"v806e9872a82d9276_4":["q619","","<p>独立重复试验的成功频率是 n 个零一变量的平均值。单次方差为 p(1−p)，频率的方差再除以 n。</p>",""],"v8efb1fcba260b699_13":["q197","","<p>独立同分布变量相加，总和的均值是单次均值的 n 倍，标准差是单次的 √n 倍。近似正态后，用总和减均值再除以标准差。</p>",""],"q196":["q629","","<p>用连续曲线近似整数计数时，让整数 k 对应从 k−0.5 到 k＋0.5 的整个区间。</p>",""],"q620":["q625","","<p>独立同分布样本的均值标准误为 σ/√n。σ 是原总体标准差，n 是样本量。</p>",""],"v8efb1fcba260b699_9":["q641","","<p>统计量只能由样本和已知常数算出。把全部观测值代进去，检查是否仍有未知量。</p>",""],"v8efb1fcba260b699_7":["q202","","<p>样本均值等于总和除以 n。离差平方和可用 Σxᵢ²−nX̄² 计算，样本方差再除以 n−1。</p>",""],"q198":["q198","","<p>频率密度直方图用面积表示频率。柱高等于该组频率除以组距。</p>",""],"q203":["q203","","<p>第二小的数不大于 x，等价于至少两个观测不大于 x。先求一个观测满足的概率，再按二项分布计数。</p>",""],"v852070c113b46d7a_9":["q647","","<p>n 个独立标准正态变量的平方和服从自由度 n 的卡方分布。区分题里减的是已知均值还是估计出来的样本均值。</p>",""],"v8efb1fcba260b699_3":["q209","","<p>正态总体方差未知，用样本标准差 S 代替 σ 后，√n(X̄−μ)/S 服从自由度 n−1 的 t 分布。</p>",""],"veb247776f0e7c3fc_8":["q650","","<p>F 分布来自两个独立卡方变量各除以其自由度再作比。把 t 变量平方，分子中的标准正态平方就是自由度 1 的卡方变量。</p>",""],"v611c2f262d145dc8_10":["","从 N(4,9) 独立抽取 9 次，样本均值服从什么分布？","<p>正态总体的样本均值仍为正态分布，均值不变，方差除以样本量。</p>","<p>这里 9 是总体方差。均值仍为 4，方差为 9/9＝1，故 X̄ 服从 N(4,1)。</p>"],"v0628a5f3e78f7d5a_8":["q210","","<p>一阶矩估计用样本均值替换总体期望，再解出参数。速率为 λ 的指数分布满足 E(X)＝1/λ。</p>",""],"v0628a5f3e78f7d5a_13":["q211","","<p>独立样本的似然是各次观测概率的乘积。取对数后求导，检查极值和边界。</p>","<p>7 个 1、3 个 0 给出 L＝p⁷(1−p)³。对数似然求导得 7/p−3/(1−p)。</p><p>令它为零，得到 7(1−p)＝3p，即 p＝0.7。二阶导数为负，两端似然为零，所以这里最大。</p>"],"v8efb1fcba260b699_14":["q212","","<p>矩估计用样本均值匹配 ∫₀¹ xf(x)dx。最大似然估计先把各密度相乘，取对数，再对 θ 求导。</p>",""],"v611c2f262d145dc8_17":["q215","","<p>偏差为 0 才无偏。均方误差＝方差＋偏差的平方，所以无偏估计不一定有最小均方误差。</p>",""],"v0628a5f3e78f7d5a_14":["q667","","<p>正态总体下方差未知时，均值区间用样本均值加减 t 临界值乘 S/√n。自由度为 n−1。</p>",""],"v806e9872a82d9276_11":["q670","","<p>求方差区间时，若未知量在分母，先确认所有量为正。取倒数后不等号方向反转。</p>",""],"q219":["q220","","<p>样本比例的近似区间以样本比例为中心。先求标准误，即样本比例乘其补数、除以 n 后开平方。</p>",""],"q221":["q221","","<p>在其他条件固定时，正态近似区间的宽度正比于 1/√n。宽度想缩小多少倍，样本量就要放大该倍数的平方。</p>",""],"vdb8d4bca93a8d196_13":["","样本为 2、4、8。自助法重抽样能抽到 (4,4,2) 吗？","<p>普通自助法从原样本等概率、有放回地抽取，通常保持原样本量。</p>","<p>每次抽后放回，4 可以重复，8 可以缺席。所以该有序结果可以出现，概率为 (1/3)³＝1/27。</p>"],"vdb8d4bca93a8d196_7":["","两个班人数不同，可以直接平均两班平均分来估计全体平均分吗？","<p>总体均值要让每个学生的权重相同。由分组均值还原整体时按人数加权。</p>","<p>若 10 人班均分 90、30 人班均分 70，则总分为 900＋2100。除以 40 得 75，直接平均得到的 80 并不正确。</p>"],"vdb8d4bca93a8d196_6":["q683","","<p>从研究问题确定备择假设。检验“降低”对应左尾，检验“提高”对应右尾，检验“改变”对应双侧。</p>",""],"v8efb1fcba260b699_8":["q676","","<p>将 p 值与事先规定的显著性水平 α 比较。p≤α 时拒绝原假设，否则不拒绝。</p>",""],"v611c2f262d145dc8_3":["q674","","<p>先确定原假设实际上是真是假，再看是否拒绝。真却拒绝是第一类错误，假却未拒绝是第二类错误。</p>",""],"v0628a5f3e78f7d5a_15":["q685","","<p>左尾检验的拒绝域在临界值左边。若需自行算 Z，用样本均值减假设均值，再除以已知标准误。</p>",""],"v8efb1fcba260b699_15":["q979","","<p>正态总体方差未知，使用 t＝(样本均值−假设均值)/(S/√n)。双侧检验比较 t 的绝对值和临界值。</p>",""],"vdb8d4bca93a8d196_26":["q692","","<p>同一对象测量两次要保留配对。先对每一对算差值，再把差值作为单个样本检验均值。</p>",""],"q231":["q233","","<p>正态总体方差检验用 (n−1)S²/σ₀²，原假设下服从自由度 n−1 的卡方分布。双侧检验看它是否落在两个临界值之外。</p>",""],"vdb8d4bca93a8d196_25":["q225","","<p>拟合优度检验的自由度为类别数减 1，再减从样本估计的独立参数个数。减 1 是因为总频数固定。</p>",""],"q234":["q236","","<p>组间看各组均值与总均值的距离平方，按人数加权。组内看每个观测值与所在组均值的距离平方。</p>",""],"vdb8d4bca93a8d196_4":["","两种来源的先验概率相等。一个观测在甲、乙下出现的概率分别为 0.6 和 0.2，求甲的后验概率。","<p>后验赔率＝先验赔率×似然比。赔率 a∶b 对应甲的概率 a/(a＋b)。</p>","<p>原来是 1∶1，观测在甲下出现的概率是乙的 3 倍。更新为 3∶1，所以甲的后验概率为 3/4。</p>"],"vdb8d4bca93a8d196_27":["","独立试验 100 次成功 60 次。检验成功率是否为 0.5，求 Z 值。","<p>单比例大样本检验按原假设的 p₀ 计算标准误 √[p₀(1−p₀)/n]。</p>","<p>样本比例为 0.6，标准误为 √(0.25/100)＝0.05。因此 Z＝(0.6−0.5)/0.05＝2。</p>"],"vdb8d4bca93a8d196_17":["","y＝a＋bx²＋ε 是关于参数的线性回归模型吗？","<p>线性回归看未知参数是否只以一次项出现，且它们之间不相乘。</p>","<p>把 x² 当作已知自变量，a 和 b 都是一次项。因此对参数而言仍是线性模型。</p>"],"vbae2164c17078088_0":["q1041","","<p>看指令放在哪里、谁决定下一条。存储程序让指令和数据一起放在存储器里，CPU 根据程序计数器取指。</p>",""],"v921f094dcd1708be_15":["","操作系统属于硬件还是软件？","<p>硬件是物理装置。软件分系统软件和应用软件，前者管理硬件并为其他程序提供服务。</p>","<p>操作系统负责处理器调度、内存管理和设备管理，属于系统软件。</p>"],"v2832a484cf6d263d_0":["q981","","<p>汇编器处理助记符，链接器把各个目标模块组合，装入后 CPU 才取指和执行。</p>",""],"v71822cdf763ff395_71":["q463","","<p>按字节编址时，每个地址对应 8 位。程序计数器增加的数量等于这条指令占的字节数。</p>",""],"v71822cdf763ff395_68":["q462","","<p>主频 f 表示每秒有多少个周期，周期 T＝1/f。频率用 GHz 时，取倒数就得到 ns。</p>",""],"v921f094dcd1708be_35":["q1050","","<p>把原总时间看成 1。只有能改进的部分除以加速倍数，未改进部分照旧。整体加速比是原时间除以新时间。</p>",""],"v71822cdf763ff395_34":["","设备每秒传 2 000 个字符，每个字符 8 位，另有起始位和停止位各 1 位。线路至少要多快？","<p>线路传输速率按实际发送的总位数算，起始位、停止位也占时间。</p>","<p>每个字符发 8＋1＋1＝10 位。每秒 2 000×10＝20 000 位，即 20 kbit/s。</p>"],"v2832a484cf6d263d_2":["v2832a484cf6d263d_2","","<p>普通二进制按位权求值。8421 BCD 需要把每个十进制数字各编成四位。</p>",""],"v2832a484cf6d263d_3":["q496","","<p>补码最高位为 1 说明是负数。对整个编码取反加一，可求出绝对值，再补回负号。</p>",""],"v71822cdf763ff395_8":["","8 位补码能表示哪些整数？","<p>最高位的权是 −2⁷，其余位的权从 2⁶ 降至 1。</p>","<p>最小编码 10000000 表示 −128，最大编码 01111111 表示 127。范围是 [−128,127]。</p>"],"v2832a484cf6d263d_4":["q498","","<p>减法改成加上减数的补码。两数异号相加不会溢出，同号相加才需检查结果符号。</p>",""],"q499":["q499","","<p>补码算术右移时复制符号位，舍去最低位。负数移位相当于除以 2 后向下取整。</p>",""],"v2832a484cf6d263d_5":["q807","","<p>有符号部分积用补码表示，算术右移需保留符号。以 4 位 1100 为例，它表示 −4。</p>","<p>算术右移一位得到 1110，即 −2。高位若补 0 就变成 0110，即正 6，后续累加也会出错。</p>"],"q504":["q505","","<p>先算绝对值。每求一位，把余数乘 2，够减除数就商 1 并减去除数，否则商 0。</p>","<p>2 翻倍为 4，不够减 5，商 0。再翻倍为 8，商 1 余 3。再翻倍为 6，商 1 余 1。截断得 0.011₂＝1/4＋1/8＝0.375。</p>"],"v921f094dcd1708be_26":["q508","","<p>IEEE 754 单精度按 1 位符号、8 位阶码、23 位尾数拆开。对规格化数，指数＝阶码−127，尾数前要补隐含的 1。</p>",""],"v71822cdf763ff395_122":["q984","","<p>双符号位补码尾数规格化后，第一位数值位和符号位不同。尾数左移一位，相应的二进制指数就减 1。</p>",""],"v921f094dcd1708be_16":["q510","","<p>全加器把两个输入位和低位进位相加。和的低位是本位输出，高位向上一位进位。</p>",""],"v71822cdf763ff395_74":["","数据 1101，生成多项式对应 1011，求 CRC 余数。","<p>除数有 4 位，先在数据末尾补 3 个 0。模 2 除法只做异或，不借位。</p>","<p>1101000 与 1011000 异或得 0110000，再与 0101100 异或得 0011100。继续与 0010110 异或得 0001010，最后与 0001011 异或，余数为 001。</p>"],"v2832a484cf6d263d_6":["q483","","<p>按字节编址时，从地址右边开始分。块内偏移定位字节，行号选中 Cache 行，余下高位作标记，区分映射到同一行的主存块。</p>","<p>块长 32 B＝2⁵ B，所以低 5 位是块内偏移。</p><p>8 KiB＝8192 B，共 8192÷32＝256 行。直接映射每组只有 1 行，需要 8 位行号。</p><p>32 位地址从高到低分为标记 19 位、行号 8 位、块内偏移 5 位。</p>"],"vbae2164c17078088_10":["q485","","<p>LRU 淘汰最久没被访问的块。每次访问后，把刚用过的块移到最右，满了就删最左边的块。</p>","<p>按从旧到新的顺序，访问 A、B 后为 [A,B]。再访问 A，命中，变成 [B,A]。</p><p>C 进来淘汰 B，得到 [A,C]。最后 B 已不在组内，淘汰 A，得到 [C,B]。全程只命中一次。</p>"],"v921f094dcd1708be_20":["q484","","<p>若题目给的是缺失时“追加”的时间，平均用时＝每次都要付的查找时间＋缺失率×追加时间。</p>",""],"q799":["q802","","<p>直写每次写命中都同步更新下层。写回只标记该块已修改，到被替换时才把整块写回。</p>",""],"v2832a484cf6d263d_12":["q474","","<p>先补每个字的位数，再扩充字的个数。前者决定每组几片，后者决定需要几组。</p>",""],"v2832a484cf6d263d_7":["q986","","<p>低位交叉编址把连续的字轮流分给各模块。地址除以模块数，余数是从 0 开始的模块号，商是模块内地址。</p>",""],"vbae2164c17078088_4":["q477","","<p>分散安排刷新时，如果每次刷新一行，就把允许的总刷新时间除以行数。先统一时间单位。</p>",""],"v71822cdf763ff395_19":["","一个存储器有 16 根地址线、8 根数据线，每次选中一个字节。容量多少？","<p>n 根地址线能区分 2ⁿ 个位置。总容量＝位置数×每个位置的位数。</p>","<p>有 2¹⁶ 个位置，每处 8 位即 1 B。总容量为 65 536 B＝64 KiB。</p>"],"vbae2164c17078088_3":["q797","","<p>TLB 缓存页表项。未命中只说明要继续查页表，是否需要处理缺页由页表项中的存在位决定。</p>",""],"vbae2164c17078088_26":["q486","","<p>每转时间＝60 秒÷每分钟转数。若起始角度均匀随机，平均旋转等待时间为半圈。</p>",""],"vbae2164c17078088_27":["","为什么同一小段循环第二次执行常比第一次快？","<p>时间局部性指刚访问过的内容很可能很快再次访问。Cache 里保存最近访问的主存块。</p>","<p>第一次取指时可能要从主存装入。若循环指令仍在 Cache，第二次执行可以直接命中，减少等待。</p>"],"vbae2164c17078088_20":["","读内存时，CPU 与内存分别驱动哪些总线？","<p>读写都由主设备指出地址，数据方向取决于是读还是写。</p>","<p>读操作中 CPU 给出地址和读控制信号。内存选中相应单元，再把数据送到数据总线，CPU 接收。</p>"],"v71822cdf763ff395_73":["q480","","<p>要定位一个错误位，r 个校验位的 2ʳ 种状态要覆盖全部数据位、校验位和无错状态。因此 2ʳ≥数据位数＋r＋1。</p>",""],"vbae2164c17078088_7":["","直接寻址和一次间接寻址各需读几次主存？假设不计取指和缓存，操作数占一字。","<p>从指令地址字段开始，数清到拿到操作数之前要读多少次存储器。</p>","<p>直接寻址的字段就是有效地址，读 1 次。间接寻址先读出有效地址，再读数据，共 2 次。</p>"],"vbae2164c17078088_19":["q990","","<p>用 M[a] 表示地址 a 的内容。立即寻址直接取字段 a，直接寻址取 M[a]，一次间接寻址取 M[M[a]]。</p>",""],"v2832a484cf6d263d_14":["","32 位指令有 3 个寄存器字段，每个字段可选 32 个寄存器。其余都是操作码，操作码多长？","<p>有 2ᵏ 个可选对象就需要 k 位编码。指令总长度先扣除各操作数字段。</p>","<p>32＝2⁵，所以每个寄存器字段要 5 位。三个字段共用 15 位，余下 32−15＝17 位。</p>"],"v921f094dcd1708be_38":["q514","","<p>一个保留前缀向后扩充 k 位，可以区分 2ᵏ 条长操作码。多个不同前缀的数量相加。</p>",""],"vbae2164c17078088_1":["q516","","<p>相对寻址要先确定 PC 的基准时刻。若用取指后的 PC，先加指令字节数，再加带符号位移。</p>",""],"v921f094dcd1708be_2":["","在采用 load/store 结构的机器上，怎样给内存中的数加 1？","<p>算术运算只处理寄存器中的数据。内存访问要通过加载和存储指令完成。</p>","<p>先把内存值读入寄存器，在寄存器里加 1，最后写回原地址。只完成加法不会改变原内存单元。</p>"],"r8_3_0":["","函数 A 调用 B，B 再调用 C。若两次调用都改写同一返回地址寄存器，B 要保护什么？","<p>调用会写入下一条指令的地址。非叶函数再发起调用前，必须保存自己返回上层所需的地址。</p>","<p>B 先把回到 A 的地址压栈。C 返回 B 后，B 恢复原地址，才能正确回到 A。</p>"],"v2832a484cf6d263d_8":["q767","","<p>不同寄存器指向不同存储空间。PC 保存机器指令地址，微地址寄存器保存控制存储器中的微指令地址。</p>",""],"v921f094dcd1708be_11":["","一条指令含 3 个机器周期，每个机器周期 4 个时钟周期。主频 2 GHz，用时多少？","<p>一个指令周期由若干机器周期组成。先算总时钟周期数，再乘每拍时间。</p>","<p>每拍 1/2＝0.5 ns。3×4＝12 拍，总时间 12×0.5＝6 ns。</p>"],"v2832a484cf6d263d_16":["q526","","<p>将指令拆成取指、间址、执行三段。只数真正读写主存的操作，不把寄存器之间的传送算进去。</p>",""],"v921f094dcd1708be_32":["q529","","<p>同一时刻，一条共享总线只能由一个源驱动。允许多个目的寄存器同时接收同一份数据。</p>",""],"vbae2164c17078088_9":["q531","","<p>互斥组可以用一个字段编码。把“无操作”也视为一种状态，取能容纳这些状态的最少位数。</p>",""],"v2832a484cf6d263d_15":["q764","","<p>微地址宽度决定可直接选择的控制存储器单元数。n 位有 2ⁿ 种不同的地址。</p>",""],"v921f094dcd1708be_28":["q519","","<p>每级一拍且无停顿时，第一条要经过所有级。流水线填满后每拍再完成一条。</p>",""],"vbae2164c17078088_24":["q521","","<p>数据冲突看结果最早可用的时刻与下一条指令需要数据的时刻。两者之间的差就是等待拍数。</p>",""],"v2832a484cf6d263d_1":["","硬布线和微程序控制器，哪个更容易修改指令的执行步骤？","<p>先看控制信号从哪里产生。硬布线靠逻辑电路，微程序靠控制存储器里的微指令序列。</p>","<p>若控制存储器可改写且数据通路支持，微程序控制器可以改微指令顺序。硬布线方案通常要改控制逻辑。</p>"],"v71822cdf763ff395_49":["v2832a484cf6d263d_9","","<p>中断响应要先找到向量表中对应的那一项，再读取服务程序入口。注意表项地址和表项内容的区别。</p>",""],"v2832a484cf6d263d_10":["q523","","<p>优先级决定先处理谁。是否允许立刻打断当前服务程序，还要看全局中断开关和屏蔽位。</p>",""],"v71822cdf763ff395_56":["q492","","<p>周期挪用时，每次只占用总线传一个数据单位。总次数＝整块字节数÷单次字节数。</p>",""],"v71822cdf763ff395_105":["q493","","<p>先算每秒需要的传送次数。次数乘一次占用的秒数，就是 1 秒内被占用的时间。</p>",""],"vbae2164c17078088_22":["","传送大块连续数据，DMA 为什么能减少 CPU 的工作量？","<p>比较控制方式时，看数据经过谁、CPU 在什么时候参与。</p>","<p>中断方式通常由 CPU 执行搬运指令。DMA 由 CPU 先设置起始地址、长度和方向，再由控制器直接搬运，结束后通知 CPU。</p>"],"v0fc8666d99fc3d21_5":["q468","","<p>计数器查询给每个设备分配不同编号，编号线必须能区分所有设备。k 根线能表示 2ᵏ 个编号。</p>",""],"v921f094dcd1708be_34":["q470","","<p>先看是否共用时钟，再看慢设备能否插入等待周期。异步方式则依靠请求与应答信号协调。</p>",""],"v71822cdf763ff395_46":["q471","","<p>峰值带宽＝每次传送的字节数×时钟频率×每周期传送次数。总线宽度若用位给出，先除以 8。</p>",""],"v921f094dcd1708be_1":["","统一编址时，CPU 能用普通访存指令访问设备寄存器吗？","<p>统一编址把 I/O 端口和主存放在同一地址空间。独立编址给端口另设地址空间。</p>","<p>统一编址下可以。CPU 访问分配给接口的地址，地址译码电路会选中设备寄存器。</p>"],"vf0e9df0462d962f3_0":["","同一组学生按学号排好，分别用数组和链表存储。逻辑结构变了吗？","<p>逻辑结构看元素之间的关系。存储结构看内存里怎样表示这些关系。</p>","<p>两种方式的前后次序相同，逻辑上都是线性表。数组依赖连续地址，链表用指针表示后继，存储结构不同。</p>"],"vab9af8a569e2a6b0_4":["","一个过程能产生输出，但对某个合法输入会一直执行。它满足算法的基本特性吗？","<p>算法的有穷性要求对每一个合法输入都能在有限步内结束。</p>","<p>只要有一个合法输入导致无限循环，就不满足有穷性。其他输入能正常结束也不能弥补。</p>"],"vf0e9df0462d962f3_5":["","n log₂n 和 n² 的增长速度怎样比较？","<p>去掉共同的正因子，比较剩下两项随 n 增大的速度。</p>","<p>同除以 n，剩 log₂n 与 n。对数增长慢于一次函数，所以前者增长更慢。</p>"],"v6286e7d04b445776_1":["q381","","<p>每轮翻倍，执行 k 次后 i＝2ᵏ。找使循环条件第一次不成立的最小 k，注意等号是否包含在条件内。</p>",""],"vf0e9df0462d962f3_10":["q777","","<p>把递归调用按层排。每层代价＝这一层的子问题个数×每个子问题在递归之外的工作量。</p>",""],"v383ff1bf0938d04b_0":["q382","","<p>每对位置只比较一次。可以固定左端点，逐行统计右边还有几个位置。</p>",""],"q403":["","f(4) 每次只调用 f(n−1)，到 f(0) 返回。最多有几个函数调用同时留在栈里？","<p>栈深度数同一时刻还没返回的调用，起始调用和递归终点也要算。</p>","<p>走到最深时依次有 f(4)、f(3)、f(2)、f(1)、f(0)，合计 5 层。</p>"],"q774":["q774","","<p>移动最大盘之前和之后，都要完整移动一次上面的 n−1 个盘。因此总步数满足 T(n)＝2T(n−1)＋1，T(1)＝1。</p>",""],"q779":["q781","","<p>剪枝前先证明剩余选择一定不可能让结果重新满足条件。如果用当前和作下界，后续元素必须非负。</p>",""],"vf0e9df0462d962f3_1":["","有 8 个元素的顺序表，按位序从 1 开始，在第 3 位插入一个元素。要移动几个元素？","<p>插入点及其后的元素都要右移。必须从末尾开始搬，才能避免覆盖。</p>","<p>原第 3 至第 8 位都要挪动，共 8−3＋1＝6 个。若删除第 3 个，则只要移动后面 5 个。</p>"],"vab9af8a569e2a6b0_1":["","频繁按下标读取第 i 个元素，顺序表和单链表哪种更合适？","<p>地址连续且每个元素等长时，可以用下标直接计算地址。链式存储必须沿后继访问。</p>","<p>顺序表按下标读取是 O(1)。普通单链表从头逐个向后找，最坏 O(n)。选顺序表。</p>"],"va5ba7537bf454c88_2":["q814","","<p>带头结点时，空表仍然有头结点。判断非循环单链表是否为空，要查头结点有没有后继。</p>",""],"vab9af8a569e2a6b0_18":["q384","","<p>先让新结点接住原后继，再修改前驱的 next。这里用下标表示指针，−1 表示链尾。</p>","<p>插入前 next[7]＝3。先令 next[5]＝next[7]，于是 5→3。再令 next[7]＝5，得到 0→7→5→3→−1。</p><p>所以 next[5]＝3。若先把 7 改指向 5，再复制 next[7]，会让 5 指向自己。</p>"],"v6286e7d04b445776_27":["q817","","<p>删除时用 p 指向待删结点的前驱。删除后 p 没变，但 p 的后继已经是另一个结点。</p>",""],"v5af20793c39c48db_17":["","在双向链表 a⇄b 之间插入 x，怎样改指针？","<p>先保留两侧结点，再让新结点指向两侧，最后把两侧指回新结点。</p>","<p>先置 x.prev＝a、x.next＝b。再置 a.next＝x、b.prev＝x。现在从 a 向右或从 b 向左都会经过 x。</p>"],"v7368154ba7189796_26":["q389","","<p>带头结点的双向循环表中，H.next 是首元，H.prior 是尾元。先记下原首元、第二个结点和尾元，再断开旧位置。</p>",""],"vf0e9df0462d962f3_11":["q1001","","<p>画出目标顺序 a⇄y⇄x⇄b。相邻的每一对都要改一条向前和一条向后的指针，一共六条。</p>",""],"vcf0ea77d0a14ff80_7":["q386","","<p>静态链表把数组下标当作指针。表有序，先找到第一个可能等于 x 的结点，连续删除时保留同一个前驱。</p>",""],"vab9af8a569e2a6b0_7":["q392","","<p>差集 A−B 留下只在 A 中出现的值。两条升序链同时走，只有较小的一方可以确定不会再匹配另一方后面的结点。</p>",""],"v7368154ba7189796_29":["","怎样统计单链表 2→5→8→空 中偶数结点的个数？","<p>指针从首个数据结点出发，检查当前值后向后移一步。要让尾结点也得到检查。</p>","<p>2 为偶数，计数成 1。5 不改变计数。8 为偶数，计数成 2。指针为空时结束。</p>"],"q772":["","两条无环单链表长度为 7 和 4，怎样找首个公共结点？","<p>相交后共享整段后缀。先让两个指针距链尾同样远，再同步比较结点地址。</p>","<p>长表先走 3 步，短表不动。再一起后移，第一次地址相同且非空的结点就是交点。值相等不能代替地址相等。</p>"],"r9_1_0":["","将 [1,0,3,0,2] 中的非零项稳定移到前面，用常量额外空间。","<p>读指针依次检查数字，写指针只在保留一个数字时前进。这样不会改动保留项的顺序。</p>","<p>依次把 1、3、2 写到下标 0、1、2，最后两格补 0，得到 [1,3,2,0,0]。</p>"],"v7368154ba7189796_18":["","把 2→5→3→8 按奇偶拆成两条链，保持各自次序。","<p>每条结果链各留一个尾指针。处理当前结点前先保存原后继，断开后再接到对应表尾。</p>","<p>2 接到偶链，5、3 依次接到奇链，8 接到 2 后。结果为 5→3 和 2→8，两个尾结点都指向空。</p>"],"vab9af8a569e2a6b0_10":["q397","","<p>后缀表达式中，读到数字就压栈，读到二元运算符就弹两个数再压回一个。最大栈长就是所需容量。</p>",""],"v5af20793c39c48db_9":["","1、2、3 依次入栈，可以按 3、1、2 的顺序出栈吗？","<p>栈只能弹出当前栈顶。为满足第一个输出，先模拟必须进行的入栈操作。</p>","<p>要让 3 最先出栈，三个数都得入栈。弹出 3 后栈顶是 2，无法先取 1，所以不行。</p>"],"vab9af8a569e2a6b0_6":["q393","","<p>队首指向首元素、队尾指向下一空位时，队长＝(rear−front＋数组长度) 对数组长度取余。留一格时最多装下数组长度减 1 个元素。</p>",""],"v7368154ba7189796_1":["q395","","<p>删队首通常只要改头结点的后继。若删的是唯一的数据结点，队尾也必须改回头结点。</p>",""],"vab9af8a569e2a6b0_5":["","打印任务和函数的嵌套调用分别适合哪种结构？","<p>看下一次取出的应该是最早到达的元素，还是最后加入的元素。</p>","<p>按到达顺序打印，先到先出，用队列。嵌套调用要先返回最内层，后进先出，用栈。</p>"],"v7368154ba7189796_13":["q398","","<p>按运算优先级分解表达式。每个运算都先写两个操作数，再写运算符，同级乘除从左往右结合。</p>",""],"vf0e9df0462d962f3_12":["q1002","","<p>本题下标从 0 开始，next[0]＝−1。求 next[j] 时，只看位置 j 左侧已经匹配的 j 个字符。找最长的相同真前缀和真后缀。</p>","<p>j＝1、2 时看 b、ba，均无非空匹配。j＝3 时看 bab，两端相同的是 b，长度为 1。</p><p>j＝4 时 baba 的两端是 ba，长度 2。j＝5 时 babab 的两端是 bab，长度 3。故 next＝[−1,0,0,1,2,3]。</p><p>再求 nextval。若当前位置与回退目标字符相同，原来的失配必会重演，继续取目标的 nextval。下标 2、3、4 要跳过，5 处的 b 与下标 3 的 a 不同，要保留 3。得到 [−1,0,−1,0,−1,3]。</p>"],"vc8eebacff84a3ce1_3":["q400","","<p>失配时主串位置不回退。只检查已经匹配的部分，找最长的相同真前缀和真后缀，它们的长度就是可保留的字符数。</p>","<p>已匹配 ABABA。长度 4 的 ABAB 与 BABA 不等，长度 3 的 ABA 与 ABA 相同。</p><p>保留 3 个字符。下标从 0 起时，模式串下次从下标 3 的 B 开始，和主串刚才失配的字符比较。</p>"],"v08dc2830f65f185a_0":["","主串 ABABAC 中，子串 ABAC 第一次出现在哪个位置？位序从 1 开始。","<p>子串必须连续。主串长 n、子串长 m 时，最晚起点是 n−m＋1。</p>","<p>起点 1 得到 ABAB，起点 2 得到 BABA，起点 3 得到 ABAC。因此首次出现位置是 3。</p>"],"vf0e9df0462d962f3_14":["q415","","<p>先序第一个结点是根。在中序中找到它，左边就是左子树，右边就是右子树。对子树重复同样的步骤。</p>",""],"v7368154ba7189796_12":["","二叉树根为 A，左、右孩子是 B、C，B 只有右孩子 D。写出中序与后序。","<p>中序按左、根、右访问。后序按左、右、根访问。每一棵子树都遵循同一个顺序。</p>","<p>B 子树中序为 BD，后序为 DB。整棵树中序为 BDAC，后序为 DBCA。</p>"],"vf0e9df0462d962f3_2":["q998","","<p>先看高度按边数还是层数定义。按边数时，高 h 就有 h＋1 层。每层最少 1 个结点，最多是上一层上限的两倍。</p>",""],"v5af20793c39c48db_12":["","二叉树中有 7 个结点各有两个孩子，还有 3 个结点各有一个孩子。叶子有多少？","<p>非空二叉树的叶子数比有两个孩子的结点数多 1。可以分别按父结点和子结点数边。</p>","<p>按孩子数相加有 2×7＋3＝17 条边，所以结点共 18 个。减去 7＋3 个非叶结点，剩 8 片叶子。</p>"],"v6286e7d04b445776_19":["q417","","<p>从 0 开始编号时，父结点 i 的左右孩子为 2i＋1、2i＋2。反推父结点时先减 1 再除以 2 向下取整。</p>",""],"vab9af8a569e2a6b0_20":["q419","","<p>孩子兄弟表示法中，左指针只连第一个孩子，右指针只连下一个兄弟。其余指针置空。</p>",""],"vab9af8a569e2a6b0_2":["q412","","<p>每次合并最小的两个权，再把它们的和放回去。合并代价累加就是带权路径长度 WPL。</p>",""],"vcf0ea77d0a14ff80_5":["","A、B、C 分别编码为 0、10、11。解码 010110。","<p>前缀编码中，一个完整码字不会是另一个的开头。从左往右读，一旦形成码字就输出并重新开始。</p>","<p>按 0、10、11、0 切分，依次得到 A、B、C、A，所以是 ABCA。</p>"],"vab9af8a569e2a6b0_28":["q404","","<p>先处理空树，再比较对应的左右子树。题目只问形状，结点中的数据可以不同。</p>",""],"v7368154ba7189796_14":["q414","","<p>每个结点提供两个孩子指针，只有真正的树边会占用非空指针。n 个结点一共有 n−1 条边。</p>",""],"vf0e9df0462d962f3_3":["q420","","<p>无向边没有方向，但邻接表要能从任意一端找到另一端。因此一条无向边对应两个边结点。</p>",""],"vcf0ea77d0a14ff80_6":["","无向图只有边 AB、AC。按 A、B、C 的顺序写邻接表和矩阵。","<p>邻接表逐点列邻居。矩阵按行标起点、列标终点，有边写 1。无向图中矩阵应当对称。</p>","<p>A 的邻居是 B、C，B 和 C 都只邻接 A。因此三行是 011、100、100。</p>"],"vab9af8a569e2a6b0_8":["q421","","<p>邻接矩阵无论有几条边，都给每一对顶点分配空间。n 个顶点需要 n² 个单元，再乘每单元的字节数。</p>",""],"vf0e9df0462d962f3_15":["","无向边为 AB、AC、BD，从 A 出发，按字母顺序选邻点。深度优先和广度优先的顺序各是什么？","<p>深度优先遇到未访问邻点就深入，走不通再返回。广度优先用队列先处理离起点近的整层。</p>","<p>深度优先从 A 经 B 到 D，退回 A 再去 C，得到 ABDC。广度优先先排入 B 和 C，再从 B 发现 D，得到 ABCD。</p>"],"va5ba7537bf454c88_15":["q422","","<p>无向图中，从一点出发的完整遍历恰好覆盖它的连通分量。每遇到一个未访问顶点，就启动一次新的遍历并计数。</p>",""],"v7368154ba7189796_16":["q424","","<p>拓扑排序每次只能选入度为零的顶点。选完删去它发出的边，再看新出现的零入度点。</p>","<p>开始可选 A 或 B。C 必须等两者都删除后才能选，D 又必须排在 C 后面。所以只有 ABCD 和 BACD，共 2 种。</p>"],"vab9af8a569e2a6b0_3":["q428","","<p>项目总工期由起点到终点耗时最长的路径决定。并行工作可以同时开始，汇合时要等最慢的一支。</p>",""],"vab9af8a569e2a6b0_21":["q430","","<p>生成树要连通且无环，n 个点保留 n−1 条边。若有多种选法，再比较总权。</p>",""],"vf0e9df0462d962f3_9":["q432","","<p>松弛就是比较原距离和经 u 绕到 v 的距离，保留较小者。用 Dijkstra 确定最短路要求边权非负。</p>",""],"q431":["","父指针为 4→3→2→1，1 是根。对 4 做一次完整路径压缩后怎样变化？","<p>查找时沿父指针直到根。完整压缩把本次路过的每个非根结点都直接指向根。</p>","<p>先找到根 1，再回写。4、3、2 的父结点都变成 1，1 仍然指向自身。</p>"],"r9_5_3":["","连通无向图的顶点度为 1、2、2、1，能一笔走过所有边且不重复吗？","<p>当非孤立点连通，奇度点有两个时有开口欧拉通路，奇度点为零时有欧拉回路。</p>","<p>这里恰好两个度为 1 的点是奇度点。能从其中一个出发，在另一个结束，不能回到起点。</p>"],"vab9af8a569e2a6b0_27":["q435","","<p>先看下标从几开始，以及区间是否包含两端。闭区间取较小中点时，mid＝⌊(low＋high)/2⌋。</p>",""],"vab9af8a569e2a6b0_9":["q383","","<p>等概率成功查找时，先列每个位置的比较次数，再对这些次数取算术平均。</p>",""],"vcf0ea77d0a14ff80_4":["q442","","<p>二叉排序树中，比当前键小就向左，大就向右。插入和成功查找遵循同一路径。</p>",""],"v5af20793c39c48db_10":["","互异关键字的二叉树中序序列为 2、5、4、8。它是二叉排序树吗？","<p>二叉排序树的左子树键值均小于根，右子树均大于根。因此中序序列必须严格递增。</p>","<p>5 后面出现了更小的 4，违反递增要求，所以不可能是二叉排序树。</p>"],"v6209d5b059a5c4cf_4":["q441","","<p>查找成功的比较次数等于从根到目标所经过的结点数。插入顺序决定树形，先画出查找路径。</p>",""],"q444":["q444","","<p>从插入点向上找第一个左右高度相差 2 的结点。看通往新结点的两步方向，右再左属于 RL 型。</p>","<p>10 的右孩子是 30，20 插在 30 的左边。先对 30 右旋，让 20 升到 10 的右侧。再对 10 左旋，最终根为 20，左右孩子为 10 和 30。</p>"],"v7368154ba7189796_19":["q445","","<p>一个有 k 个关键字的内部结点，会把搜索范围分成 k＋1 个区间，各对应一个孩子指针。</p>",""],"vcf0ea77d0a14ff80_1":["","长度 7 的空表按 h(k)＝k mod 7 依次插入 6、13、20。用线性探测，放到哪些位置？","<p>冲突时从原位置逐格向后找，走到表尾后对表长取余回到 0。</p>","<p>三个键的初始地址都是 6。6 放入 6，13 绕回 0，20 探测 6、0 后落在 1。</p>"],"v6209d5b059a5c4cf_20":["q440","","<p>失败查找要一直比较到第一个空位，空位也算一次。按起始地址等概率，分别计数再平均。</p>",""],"vf0e9df0462d962f3_4":["","频繁插入新键，又要随时按大小输出区间内的键，用散列表还是平衡二叉搜索树？","<p>选择结构先看需要等值查找还是保序查找。散列表按地址分散，搜索树保留键的大小关系。</p>","<p>平衡二叉搜索树能在对数时间内找到区间起点，再按中序取后续键。它更适合这里的范围查询。</p>"],"vf0e9df0462d962f3_6":["q997","","<p>斐波那契查找将区间分成相邻的两个斐波那契数所对应的部分。设较长段占比的极限为 r。由 Fₙ＝Fₙ₋₁＋Fₙ₋₂，两边除以 Fₙ₋₁，取极限得 1/r＝1＋r。</p>",""],"vab9af8a569e2a6b0_16":["q450","","<p>划分完成后，严格小于枢轴的元素在左边。若当前区间从下标 0 起，左边元素个数就是枢轴下标。</p>",""],"v7368154ba7189796_7":["q452","","<p>一趟划分已把一个枢轴放到最终位置。递归子问题都必须比原区间短，才能保证结束。</p>",""],"vc8492c6bdf3b65fa_34":["q447","","<p>下标从 0 开始，最后一个结点为 n−1。它的父结点就是自底向上建堆时第一个要调整的位置。</p>",""],"v7368154ba7189796_25":["q449","","<p>大根堆要求父键不小于孩子键。新值放在数组末尾，不断与父结点比较，较大就交换，直到根或堆序恢复。</p>",""],"v5af20793c39c48db_22":["q454","","<p>插入时只移动有序区里比新键大的元素。原数组完全逆序，所以每趟都要移动整个有序区。</p>",""],"v5af20793c39c48db_16":["","对 5 个数做简单选择排序，关键字比较几次？","<p>每趟扫描未排序部分找最小值。剩 k 个候选要比较 k−1 次，交换次数不影响比较次数。</p>","<p>依次有 5、4、3、2 个候选，总计 4＋3＋2＋1＝10 次。</p>"],"va5ba7537bf454c88_17":["","用相邻交换的冒泡排序排好 [3,1,2]，交换几次？","<p>前大后小的一对元素叫逆序对。每次相邻逆序交换恰好减少一个逆序对。</p>","<p>3 和 1、3 和 2 构成两对逆序。先换 3、1，再换 3、2，就得到 [1,2,3]，共 2 次。</p>"],"vc8eebacff84a3ce1_1":["","[8,5,6,2,4,1] 用增量 3 做一趟希尔排序，结果怎样？","<p>下标除以增量后余数相同的元素归为一组。组内排序后仍放回各自的位置。</p>","<p>三组 (8,2)、(5,4)、(6,1) 分别排成 (2,8)、(4,5)、(1,6)。交错放回得 [2,4,1,8,5,6]。</p>"],"vf0e9df0462d962f3_7":["","10 个元素从单元素段开始，两路归并要几趟？","<p>每趟把相邻两段合一，落单的段留到下一趟。段数除以 2 后向上取整。</p>","<p>段数依次从 10 到 5、3、2、1，共 4 趟。</p>"],"v6209d5b059a5c4cf_1":["q455","","<p>最低位优先排序先按个位，再按十位。后一轮相同键值的元素必须保留上一轮建立的次序。</p>",""],"v6209d5b059a5c4cf_2":["","比较数组上的直接插入排序和常规归并排序的最坏时间与辅助空间。","<p>时间看每轮处理量及轮数，辅助空间只算输入之外新增的存储。</p>","<p>插入排序最多每项都向前移动，合计 O(n²)，只用 O(1) 辅助空间。归并每层处理 n 项，有约 log₂n 层，用时 O(n log n)，临时数组需 O(n)。</p>"],"v6209d5b059a5c4cf_18":["","排序前 3甲 在 3乙 之前，排序后变成 3乙、3甲。这能说明什么？","<p>稳定排序要求所有相等键的记录都保持原相对顺序。判断不稳定只需一个反例。</p>","<p>两条记录的键都是 3，次序却颠倒了。这个输入已说明该排序方法不稳定。</p>"],"r9_7_0":["","初始归并段长度是 2、3、7。怎样二路归并使处理记录总数最少？","<p>每次合并的代价等于两段长度之和。总是先合并最短的两段，能让长段少参加合并。</p>","<p>先合并 2 和 3 得 5，再合并 5 和 7 得 12，总计处理 17 条次。若先合并 3 和 7，则要处理 22 条次。</p>"],"q405":["q407","","<p>压缩存储先数完整的前几行，再数本行目标前的元素。数组下标从 0 开始时，两者之和就是下标。</p>",""],"q410":["","三元组按行存储，原矩阵三列分别有 2、1、3 个非零项。快速转置后各行的起始下标是多少？从 0 计。","<p>转置后原列变成新行。每行起始下标等于前面所有行的非零项数之和。</p>","<p>第一行从 0 开始。第二行从 0＋2＝2 开始，第三行从 2＋1＝3 开始，结果为 0、2、3。</p>"],"q409":["q819","","<p>广义表的长度只数最外层元素。子表无论内部有几项，在外层都只算一项。</p>",""],"q822":["q822","","<p>Head 返回首元素本身，Tail 返回去掉首元素后剩下的表。关键是结果外层还保不保留括号。</p>",""],"q456":["q456","","<p>k 路归并每轮最多把 k 个初始段合为一个。反复把段数除以 k 并向上取整，直到只剩一段。</p>",""],"q459":["q786","","<p>vector 的元素连续存储。发生重新分配时要把元素移到新地址，原迭代器仍指向旧存储区。</p>",""],"q789":["q792","","<p>排序比较器必须满足严格弱序。先把同一对象作为两个参数，比较结果必须为假。</p>",""],"v6209d5b059a5c4cf_10":["","走到第 i 级台阶，每次走 1 或 2 级。怎样用动态规划算到第 4 级的走法数？","<p>设 dp[i] 是到第 i 级的走法数。按最后一步分解，dp[i]＝dp[i−1]＋dp[i−2]。</p>","<p>起点有一种空走法，dp[0]＝1，dp[1]＝1。往后依次为 2、3、5，所以有 5 种。</p>"],"v6209d5b059a5c4cf_14":["","已知问题 A 能在多项式时间内归约到 B，且 B 有多项式时间算法。对 A 能推出什么？","<p>归约的方向表示先把源问题转换成目标问题，再使用目标问题的算法。</p>","<p>先转换 A 的实例，再调用 B 的算法。两步合起来仍是多项式时间，所以 A 也能在多项式时间内求解。</p>"],"v6209d5b059a5c4cf_21":["","用迭代式 xₙ₊₁＝(xₙ＋2/xₙ)/2，从 x₀＝1 开始求前两次结果。","<p>每次把上一步的完整结果代回同一表达式，尽量保留分数以免中途引入舍入误差。</p>","<p>x₁＝(1＋2)/2＝3/2。x₂＝(3/2＋4/3)/2＝17/12，约为 1.4167。</p>"],"vc8eebacff84a3ce1_12":["","按行存储的数组有 5 列，下标从 0 起，首地址 100，每项 4 字节。求 A[2][3] 的地址。","<p>行优先时先越过完整的行，再加列偏移。元素偏移量乘单项字节数才是地址增量。</p>","<p>前两行有 10 项，再跳过本行 3 项。目标地址＝100＋13×4＝152。</p>"],"vab9af8a569e2a6b0_12":["","非零项 (行 2, 列 5, 值 8) 转置后怎样记录？","<p>转置只交换行列坐标。用三元组存储时，数值本身不变。</p>","<p>行号变成 5，列号变成 2，得到 (5,2,8)。若要求按新行有序，还要按原列号重新排列。</p>"],"ve6b714a8472a58e4_24":["","广义表 (a,(b,(c))) 的长度和深度是多少？","<p>长度数外层元素，深度数嵌套最多的括号层数。约定原子深度 0，空表深度 1。</p>","<p>外层只有 a 和一个子表，所以长度为 2。到达 c 需要进入三层括号，所以深度为 3。</p>"]}
  const promptText = {
    'vb9257ba2b6e90f9a_13': '质量为 1 kg 的物体沿 x 轴做简谐振动，振幅 A＝10 cm，周期 T＝2.0 s。初始位移 x₀＝−5 cm，且向 x 轴负方向运动。\n（1）画出初始时刻的旋转矢量。\n（2）求 t＝0.5 s 时的位移。\n（3）求首次到达 x＝5 cm 的时间。\n（4）求机械能。',
    'v1e65b0485337e276_20':'设 A＝{1,2,…,n}，B＝{1/x ∣ x∈A}。\n（1）给出一个从 A 到 B 既非满射也非单射的函数。\n（2）从 A 到 B 有多少个不同的函数？其中双射有多少个？',
    'vb52e5730e78f2828_16':'下列度数序列中可简单图化的是哪一个？\nA　(2, 2, 2, 2, 2)\nB　(2, 2, 2, 4)\nC　(1, 1, 3, 3, 3)\nD　(1, 1, 2, 4, 4)',
    'v1e65b0485337e276_6':'无向图中有 6 条边，度数为 3 和 5 的顶点各 1 个，其余顶点的度数均为 2。该图的顶点数是多少？'
  }
  function reflowPrompt(row,key) {
    if (!promptText[key]) return
    const images=row.querySelectorAll(':scope > img.figure')
    if (!images.length) return
    const text=document.createElement('p')
    text.className='typeset-question'
    text.textContent=promptText[key]
    const original=document.createElement('div')
    original.className='scan-question'
    original.innerHTML='<button type="button" aria-expanded="false">原题图'+I('down',16)+'</button>'
    images[0].before(text,original)
    images.forEach(el=>original.append(el))
  }


  function mountExample(content, ids, byId) {
    const spec = examples[ids[0]]
    if (!spec) return
    const [key, stem, method, reasoning] = spec
    const row = key ? byId.get(key) : document.createElement('article')
    if (!row) return
    if (!key) {
      row.className = 'exercise'
      row.innerHTML = '<h3></h3><p>' + esc(stem) + '</p><details class="solution"><summary></summary><div><div class="reason"></div></div></details>'
    }
    if (!key) row.dataset.starId='demo:'+ids[0]
    row.classList.add('example')
    const heading = row.querySelector('h3')
    // Keep the paper name and item reference, suppress generic "chapter practice" labels.
    if (!key || Q[key]) heading.textContent = ''
    const source = heading.textContent.trim().replace(/\s+/g,' ').replace('上学期 · 数学科学学院 · 大学物理 III-2 · ','大学物理 III-2 · ').replace(/ · 四、\s*14\s+15 分$/, ' · 第 14 题').replace(/\s+([0-9.]+) 分$/, ' · $1 分')
    heading.innerHTML = '<span class="example-label">例题</span>' +
      (source ? '<span class="example-source">' + esc(source) + '</span>' : '') +
      '<button type="button" data-study-jump="practice">直接练习<span aria-hidden="true">↓</span></button>'
    reflowPrompt(row, key)
    const solution = row.querySelector('details.solution')
    const title = solution.querySelector('summary')
    title.innerHTML = '<span class="show-example">看例题讲解</span><span class="hide-example">收起讲解</span>' + I('down',17)
    const reason = solution.querySelector('.reason')
    if (reasoning) reason.innerHTML = reasoning
    else {
      const result = reason.querySelector(':scope > .result')
      if (result) {
        const value = result.textContent.trim()
        if (reason.textContent.slice(result.textContent.length).trim().endsWith(value+'。')) result.remove()
        else {result.textContent = '答案　' + value;reason.append(result)}
      }
    }
    if (method) reason.insertAdjacentHTML('afterbegin','<div class="example-method">' + method + '</div>')
    if (key && !Q[key]) {
      const footer=solution.querySelector('footer')
      if (footer && !books[key.split('_')[0]]?.dm) footer.insertAdjacentHTML('afterbegin','<span>参考解答（非官方）</span>')
    }
    const exercises=document.createElement('div')
    exercises.className='practice-start'
    exercises.tabIndex=-1
    exercises.innerHTML='<span>同类练习</span><button type="button" data-study-jump="example">回看例题<span aria-hidden="true">↑</span></button>'
    content.prepend(row,exercises)
  }
  document.addEventListener('click', event => {
    const scan=event.target.closest('.scan-question>button')
    if (scan) {
      scan.setAttribute('aria-expanded',String(scan.getAttribute('aria-expanded')!=='true'))
      return
    }
    const instant=event.target.closest('button[data-instant]')
    if (instant) {
      const figure=instant.closest('.motion')
      figure.querySelectorAll('[data-instant]').forEach(b=>b.setAttribute('aria-pressed',String(b===instant)))
      figure.querySelectorAll('.motion-frame').forEach((frame,i)=>frame.hidden=i!==Number(instant.dataset.instant))
      return
    }
    const jump=event.target.closest('[data-study-jump]')
    if (!jump) return
    const group=jump.closest('.practice')
    const back=jump.dataset.studyJump==='example'
    const target=group.querySelector(back?'.example':'.practice-start')
    if (!target) return
    if (back) target.querySelector('details.solution').open=true
    group.classList.toggle('past-example', !back)
    const destination=back?target.querySelector('.solution>summary'):target
    destination.focus({preventScroll:true})
    target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  })


  // Only explicit example links expand a solution on entry.
  const requestedExample = new URLSearchParams(location.search).get('example')
  if (requestedExample) {
    document.addEventListener('DOMContentLoaded', () => {
      const row = Array.from(document.querySelectorAll('.practice .example'))
        .find(el => el.dataset.exerciseId === requestedExample)
      if (!row) return
      row.closest('.practice').open = true
      row.querySelector('details.solution').open = true
      const law = row.querySelector('.motion-law')
      const start = law ? (innerHeight < 700 ? law : law.previousElementSibling) : row.querySelector('.reason')
      requestAnimationFrame(() => {
        if (start.isConnected) start.scrollIntoView({block:'start',behavior:'instant'})
      })
    }, {once:true})
  }

  function topicList(groups, course, chapter) {
    const all = Object.entries(groups).map(([title, keys]) => [title, keys.split(' ')])
    const keys = all.flatMap(([, ids]) => ids).filter(id => !id.startsWith('r'))
    const source = document.createElement('template')
    // Render together to keep SVG fragment identifiers unique across all topics.
    source.innerHTML = handout(keys)
    const cards = source.content.querySelectorAll('.exercise')
    const byId = new Map()
    keys.forEach((id, i) => {
      const row = cards[i]
      const name = row.querySelector('h3')
      const caption = sourceTitle(id)
      if (caption) name.prepend(caption + ' · ')
      byId.set(id, row)
    })
    if (C[course].chap[chapter]?.q408) {
      const refs = document.createElement('template')
      refs.innerHTML = refs408(course, chapter)
      refs.content.querySelectorAll('.ref408 > div').forEach((row, i) => {
        byId.set('r' + course + '_' + chapter + '_' + i, row)
      })
    }
    const list = document.createElement('div')
    list.className = 'topics'
    for (const [title, ids] of all) {
      const block = document.createElement('details')
      block.className = 'fold practice'
      const header = document.createElement('summary')
      header.innerHTML = '<span>' + esc(title) + '</span><span class="topic-count">' + ids.length + ' 题' + I('down', 17) + '</span>'
      const content = document.createElement('div')
      let links
      for (const id of ids) {
        const item = byId.get(id)
        if (!item) throw new Error('题目索引失效 ' + id)
        item.dataset.exerciseId = id
        if (id.startsWith('r')) {
          if (!links) {
            links = document.createElement('div')
            links.className = 'ref408'
            content.append(links)
          }
          links.append(item)
        } else content.append(item)
      }
      mountExample(content, ids, byId)
      block.append(header, content)
      list.append(block)
    }
    return list
  }

  // Keep only question identifiers. Rebuild saved questions with the normal renderer.
  const favoriteKey = course => 'finals-shelf:stars:v1:' + course
  const starId = key => Q[key]?.favoriteId || key
  const readStars = course => {
    try {
      const raw = JSON.parse(localStorage.getItem(favoriteKey(course)) || '[]')
      if (Array.isArray(raw)) return new Set(raw.filter(v=>typeof v==='string'))
    } catch {}
    return new Set()
  }
  const emptyFolder = '<p class="favorite-empty">还没有收藏的题目</p>'
  function savedItems(course, chapter) {
    const stars = readStars(course)
    const list = document.createElement('div')
    list.className = 'problem saved-questions'
    for (const [path, groups] of Object.entries(topics)) {
      if (!path.startsWith(course+'/')) continue
      const selected = Object.entries(groups).filter(([,ids])=>{
        const keys=ids.split(' ')
        return stars.has('demo:'+keys[0]) || keys.some(k=>stars.has(starId(k)))
      })
      if (!selected.length) continue
      const index = Number(path.split('/')[1])
      const label = C[course].chap[index]?.title || '补充练习'
      const prepared = topicList(Object.fromEntries(selected), course, index)
      for (const [pos,block] of Array.from(prepared.children).entries()) {
        const section = document.createElement('section')
        section.className='practice saved-group'
        const title = document.createElement('h2')
        title.textContent=label+' · '+selected[pos][0]
        section.append(title)
        for (const row of block.querySelectorAll('[data-star-id]')) {
          if (!stars.has(starId(row.dataset.starId))) continue
          row.querySelector('[data-study-jump]')?.remove()
          if (row.parentElement.classList.contains('ref408')) {
            const wrap=document.createElement('div')
            wrap.className='ref408'
            wrap.append(row)
            section.append(wrap)
          } else section.append(row)
        }
        if (section.children.length>1) list.append(section)
      }
    }
    if (!list.children.length) list.innerHTML=emptyFolder
    return list.outerHTML
  }
  window.questionFavorites = {
    page(course,chapter) {
      document.title = C[course].short+' · 收藏夹'
      const from = history.state?.from
      const back = typeof from==='string' && /^(q|paper|c|v|f|p)$/.test(from.split('/')[0]) &&
        from.split('/')[1]===String(course) ? from : 'c/'+course+'/'+chapter
      return '<article class="directory saved-page">'+link(back,I('back')+'返回','previous')+'<h1>收藏夹</h1>'+savedItems(course,chapter)+'</article>'
    },
    mount() {
      const stars=readStars(a)
      for (const row of document.querySelectorAll('#focus [data-star-id]')) {
        let button=row.querySelector(':scope > .star-question')
        if (!button) {
          button=document.createElement('button')
          button.type='button'
          button.className='star-question'
          button.innerHTML=I('star',23)
          row.prepend(button)
        }
        const active=stars.has(starId(row.dataset.starId))
        button.setAttribute('aria-pressed',String(active))
        button.title=active?'取消收藏':'收藏题目'
        button.setAttribute('aria-label',button.title)
      }
    }
  }
  document.addEventListener('click',event=>{
    const btn=event.target.closest('button.star-question')
    if (!btn) return
    const row=btn.closest('[data-star-id]')
    const key=starId(row.dataset.starId)
    const stars=readStars(a)
    const add=!stars.has(key)
    if (add) stars.add(key)
    else stars.delete(key)
    try {
      localStorage.setItem(favoriteKey(a),JSON.stringify([...stars]))
    } catch {
      window.alert('无法保存收藏，请允许当前页面使用本地存储。')
      return
    }
    if (kind==='fav' && !add) {
      const group=row.closest('.saved-group')
      const next=row.closest('.ref408')||row
      next.remove()
      if(!group.querySelector('[data-star-id]')) group.remove()
      const list=document.querySelector('.saved-questions')
      if(!list.children.length) list.innerHTML=emptyFolder
    }
    window.questionFavorites.mount()
  })
  window.addEventListener('storage',e=>{
    if (e.key!==null && e.key!==favoriteKey(a)) return
    if (kind==='fav') {
      const list=document.querySelector('.saved-questions')
      if (list) list.outerHTML=savedItems(a,j)
    }
    if (['q','paper','fav'].includes(kind)) window.questionFavorites.mount()
  })

  function topicTab(node, course, chapter, active) {
    node.classList.add('practice-tabs')
    for (const source of node.querySelectorAll('a')) {
      if (active) source.classList.remove('on')
      const match = source.textContent.match(/^(.*) (\d+)$/)
      if (match) source.innerHTML = esc(match[1]) + '<span class="source-count"> ' + match[2] + '</span>'
    }
    node.insertAdjacentHTML('afterbegin', link('q/' + course + '/' + chapter, '按考点', active ? 'on' : ''))
  }

  // Make returning from a 408 exercise or solution restore the same open topic.
  const originalReader = openReader
  openReader = function(course, chapter, item, source) {
    let html = originalReader(course, chapter, item, source)
    const previous = history.state?.from
    const entry = previous?.startsWith('fav/'+course+'/') ? previous : 'q/' + course + '/' + chapter
    if (source === '408' && history.state?.from === entry && reader) {
      html = html.replace('href="#' + reader.back + '" data-route="' + reader.back + '"',
        'href="#' + entry + '" data-route="' + entry + '"')
      reader.back = entry
    }
    return html
  }


  function arrange(root, mode, course, chapter, tab) {
    if (!root) return
    if (mode === 'paper') {
      if (tab !== 'rest' && tab !== 'extra') return
      const groups = topics[course + '/' + tab]
      if (groups) root.replaceChildren(topicList(groups, course, -1))
      return
    }
    const routeKey = course + '/' + chapter
    const tabs = root.querySelector('.tabs')
    if (!tabs || !topics[routeKey]) return
    if (!tab) {
      const list = topicList(topics[routeKey], course, chapter)
      topicTab(tabs, course, chapter, true)
      root.replaceChildren(tabs, list)
      return
    }
    topicTab(tabs, course, chapter, false)
    const x = C[course].chap[chapter]
    const is408 = tab === '408' && !!x.q408
    const sets = [x.past || [], x.qs || [], (x.dm || []).flatMap(id => books[id].qs.map((_,i) => id+'_'+i))].filter(s => s.length)
    const source = is408 ? '408' : sets[+tab] ? +tab : 0
    const codes = is408 ? x.q408.map(exam408) : sets[source].map(typeFor)
    group(root, codes, [course, chapter, source].join('/'), is408)
  }

  document.addEventListener('change', event => {
    const field = event.target
    if (!field.matches('.type-picker select')) return
    const list = field.closest('.by-type')
    field.nextElementSibling.textContent = field.value ? '切换题型' : '全部题型'
    selected.set(list.dataset.collection, field.value)
    for (const section of list.querySelectorAll('.type-section')) {
      section.hidden = !!field.value && section.dataset.type !== field.value
    }
  })

  function grouped(renderSource, mode) {
    return function(course, chapter, tab) {
      const html = renderSource(course, chapter, tab)
      if (mode === 'paper' && tab !== 'rest' && tab !== 'extra') return html
      const template = document.createElement('template')
      template.innerHTML = html
      arrange(template.content.querySelector('.problem'), mode, course, chapter, tab)
      return template.innerHTML
    }
  }
  questions = grouped(questions, 'q')
  full = grouped(full, 'paper')
  // A direct link may already be on a question page when this script loads.
  if (kind === 'q' || kind === 'paper') {
    arrange(document.querySelector('#focus .problem'), kind, a, j, slot)
  }
})()
