import { kit } from '../content'

export default function Kit() {
  return (
    <section className="kit" id="kit">
      <div className="wrap kit__grid">
        <div className="kit__head">
          <h2 className="display display--sm">{kit.title}</h2>
        </div>
        <ol className="kit__list">
          {kit.items.map((item) => (
            <li key={item.n} className="kit__row">
              <span className="kit__n">{item.n}</span>
              <div className="kit__body">
                <h3 className="kit__label">{item.label}</h3>
                <p className="kit__text">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
