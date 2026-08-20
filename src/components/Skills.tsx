const groups = [
  ['01','FRONTEND','React · TypeScript · JavaScript · HTML · CSS'],
  ['02','BACKEND','Laravel · PHP · Python · MySQL'],
  ['03','AI + AUTOMATION','Ollama · OCR · Playwright · Local AI'],
  ['04','PRODUCT','Figma · UI / UX · Git · Product Thinking'],
]
export default function Skills() { return <section className="section skills"><header className="section-heading"><span>07 / SKILLS</span><span>TOOLKIT</span></header><div className="skill-rows">{groups.map(group => <article key={group[0]}><span>{group[0]}</span><h2>{group[1]}</h2><p>{group[2]}</p><b>↗</b></article>)}</div></section> }
