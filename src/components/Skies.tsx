import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { skies } from '../content'
import { useReveal } from '../lib/hooks'
import Ph from './Ph'
import StarDisk from './StarDisk'
import Odometer from './Odometer'

const pad = (n: number) => String(n).padStart(2, '0')

export default function Skies() {
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState(0)
  const [out, setOut] = useState(true)
  const t = useRef<ReturnType<typeof setTimeout>>(undefined)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [ref, inView] = useReveal<HTMLElement>({ threshold: 0.25 })
  const s = skies.list[shown]

  // warm the other pictures once the section is on screen, so a click swaps instantly
  useEffect(() => {
    if (!inView) return
    skies.list.forEach((x) => { if (x.ph.src) { const im = new Image(); im.src = x.ph.src } })
  }, [inView])

  const pick = (i: number) => {
    if (i === active) return
    setActive(i); setOut(false)
    clearTimeout(t.current)
    t.current = setTimeout(() => { setShown(i); requestAnimationFrame(() => setOut(true)) }, 420)
  }

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const n = skies.list.length
    let next = -1
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % n
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + n) % n
    if (next >= 0) {
      e.preventDefault()
      pick(next)
      tabs.current[next]?.focus()
    }
  }

  return (
    <section className="skies" id="skies" ref={ref}>
      <div className="wrap">
        <div className="skies__head">
          <h2 className="display">{skies.title[0]}<br />{skies.title[1]}</h2>
        </div>

        <div className={`sky ${out && inView ? 'is-out' : ''}`}>
          <div className="sky__left">
            <div className="sky__index" role="tablist" aria-orientation="vertical" aria-label="Reserves">
              {skies.list.map((x, i) => (
                <button
                  key={x.id}
                  ref={(el) => { tabs.current[i] = el }}
                  role="tab"
                  aria-selected={i === active}
                  tabIndex={i === active ? 0 : -1}
                  className={`sky__row ${i === active ? 'is-on' : ''}`}
                  onClick={() => pick(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  <span className="sky__row-n">{pad(i + 1)}</span>
                  <span className="sky__row-name">{x.name}</span>
                  <span className="sky__row-country">· {x.country}</span>
                </button>
              ))}
            </div>

            <div className="sky__info">
              <h3 className="sky__name">{s.name}</h3>
              <p className="sky__text">{s.text}</p>
              <dl className="sky__specs">
                <div><dt>Bortle</dt><dd><Odometer value={s.bortle} active={inView} /></dd></div>
                <div><dt>Sky mag/″²</dt><dd><Odometer value={s.sqm.toFixed(1)} active={inView} /></dd></div>
                <div><dt>Altitude m</dt><dd><Odometer value={s.alt.toLocaleString('en')} active={inView} /></dd></div>
                <div><dt>Nights</dt><dd><Odometer value={s.nights} active={inView} /></dd></div>
              </dl>
            </div>
          </div>

          <div className="sky__stage">
            <div className="sky__disk"><StarDisk seed={s.seed} name={s.name} /></div>
            <Ph tone={s.ph.tone} label={s.ph.label} src={s.ph.src} className="sky__img" key={s.id} />
          </div>
        </div>
      </div>
    </section>
  )
}
