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

  function arrange(root, mode, course, chapter, tab) {
    if (!root) return
    if (mode === 'paper') {
      if (tab !== 'rest' && tab !== 'extra') return
      const keys = tab === 'rest' ? rest(course) : Object.keys(Q).filter(k => Q[k].extra === course)
      group(root, keys.map(typeFor), course + '/' + tab, false)
      return
    }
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
