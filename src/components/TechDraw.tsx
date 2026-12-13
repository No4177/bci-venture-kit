import { useState } from 'react'
import { ArrowUpRight, Check, Layers3, RotateCcw, ShieldAlert, Shuffle } from 'lucide-react'
import { cards, sources } from '../data/material'
import { techDecks, type TechDeck } from '../data/techDecks'

function pickDeck(excludeId?: string) {
  const pool = techDecks.filter((deck) => deck.id !== excludeId)
  return pool[Math.floor(Math.random() * pool.length)]
}

const redrawReasons = ['接口或信号条件不满足', '闭环时间预算不满足', '佩戴或安全负担过高', '与本组背景问题无关']

export default function TechDraw({ onAdopt }: { onAdopt: (cardIds: string[]) => void }) {
  const [deck, setDeck] = useState<TechDeck | null>(null)
  const [changesLeft, setChangesLeft] = useState(1)
  const [adopted, setAdopted] = useState(false)
  const [choosingReason, setChoosingReason] = useState(false)
  const [reason, setReason] = useState('')
  const [usedReason, setUsedReason] = useState('')

  const draw = () => {
    setDeck(pickDeck())
    setChangesLeft(1)
    setAdopted(false)
    setChoosingReason(false)
    setReason('')
    setUsedReason('')
  }
  const redraw = () => {
    if (!deck || changesLeft === 0 || !reason) return
    setDeck(pickDeck(deck.id))
    setChangesLeft(0)
    setAdopted(false)
    setUsedReason(reason)
    setChoosingReason(false)
    setReason('')
  }

  return (
    <section className="tech-draw" aria-labelledby="tech-draw-title">
      <div className="tech-draw-intro">
        <div><span>DISCUSSION MECHANISM / 组合约束</span><h3 id="tech-draw-title">抽取本组技术组合</h3></div>
        <p>默认 3 张，从人工配置的功能互补卡组中随机抽取。不是自由随机堆叠，也不代表具体产品组合已有疗效证明。</p>
        {!deck && <button className="button primary" onClick={draw}><Shuffle size={17} />抽取 3 张技术卡</button>}
      </div>
      {!deck ? <div className="tech-draw-rules">
        <div><strong>01 / 功能不重叠</strong><p>一套包含采集、解码、反馈或系统，不重复抽取多个采集设备或解码算法。</p></div>
        <div><strong>02 / 组合有依据</strong><p>区分研究路线、接口条件与工程待验证；兼容不等于有效。</p></div>
        <div><strong>03 / 可换一次</strong><p>换卡后仍需说明接口、时间、安全或场景理由，不是换掉“不喜欢的技术”。</p></div>
      </div> : <>
        <div className="tech-draw-status"><span className={`deck-evidence ${deck.evidence === '工程待验证' ? 'pending' : ''}`}>{deck.evidence}</span><strong>{deck.name}</strong><small>换卡次数 {1 - changesLeft} / 1</small></div>
        <div className="drawn-card-grid">
          {deck.cardIds.map((id, index) => {
            const card = cards.find((item) => item.id === id)!
            return <article key={id} style={{ borderTopColor: card.accent }}>
              <span>{deck.roles[index]} · {card.index}</span><h4>{card.title}</h4><p>{card.subtitle}</p>
              {card.sensorCount && <small>{card.sensorCount}</small>}
            </article>
          })}
        </div>
        <div className="deck-compatibility">
          <div><Layers3 size={17} /><p><strong>为什么可以讨论组合</strong>{deck.compatibility}</p></div>
          <div><ShieldAlert size={17} /><p><strong>还必须验证什么</strong>{deck.missing}</p></div>
        </div>
        <div className="deck-task"><strong>组合任务：</strong>信号能否接上？时间能否对上？异常能否停止？具体设备替换后缺哪一环证据？</div>
        <div className="deck-sources">{deck.sourceIds.map((id) => {
          const source = sources.find((item) => item.id === id)!
          return <a key={id} href={source.url} target="_blank" rel="noreferrer" title={source.title}>{id} 原文<ArrowUpRight size={12} /></a>
        })}</div>
        {usedReason && <p className="deck-used-reason"><strong>本组换卡理由：</strong>{usedReason}</p>}
        {choosingReason && <div className="redraw-reason-box">
          <strong>为什么要换这一套？</strong><p>选择一项真实约束，确认后才会消耗唯一一次换卡机会。</p>
          <div>{redrawReasons.map((item) => <button key={item} className={reason === item ? 'active' : ''} onClick={() => setReason(item)} aria-pressed={reason === item}>{item}</button>)}</div>
          <span><button className="button primary" onClick={redraw} disabled={!reason}>确认理由并换一套</button><button className="text-button" onClick={() => { setChoosingReason(false); setReason('') }}>保留当前卡组</button></span>
        </div>}
        <div className="tech-draw-actions">
          <button className="button secondary" onClick={() => setChoosingReason(true)} disabled={changesLeft === 0 || choosingReason}><RotateCcw size={16} />{changesLeft ? '换一套（需说明理由）' : '本组换卡机会已用完'}</button>
          <button className={adopted ? 'button secondary' : 'button primary'} onClick={() => { onAdopt([...deck.cardIds]); setAdopted(true) }}><Check size={16} />{adopted ? '已加入本组研读清单' : '采用本组并加入研读清单'}</button>
          <button className="text-button" onClick={draw}>放弃并重新抽卡</button>
        </div>
      </>}
    </section>
  )
}
