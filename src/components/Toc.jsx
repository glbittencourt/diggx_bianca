import { TOC_ITEMS } from '../data/content'

export default function Toc() {
  return (
    <nav className="toc">
      <div className="wrap toc-inner">
        <div className="toc-list">
          {TOC_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              <span>{item.num}</span>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
