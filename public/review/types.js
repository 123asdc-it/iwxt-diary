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
      "判断度数列能否构图": "vb52e5730e78f2828_16 v05e2bbb36cf540ed_14 v7602e7cbec6d6478_7 q100 dm14_13 dm14_14 dm16_12",
      "判断同构与画非同构图": "v1e65b0485337e276_16 vb52e5730e78f2828_6 vb52e5730e78f2828_15 vaa0f2be0bd69ca7c_11 v4b29b876f6dbc117_6 v4b29b876f6dbc117_13 ve1d8666dee873d33_13 q101 dm14_8 dm14_15 dm14_16 dm14_23 dm14_24 dm14_25 dm14_26 dm16_0",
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
      block.append(header, content)
      list.append(block)
    }
    return list
  }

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
    const entry = 'q/' + course + '/' + chapter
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
