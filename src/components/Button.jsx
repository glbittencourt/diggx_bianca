import { CHECKOUT_URL } from '../data/content'

export default function Button({ children, ghost = false, className = '', style }) {
  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn${ghost ? ' btn-ghost' : ''}${className ? ` ${className}` : ''}`}
      style={style}
    >
      {children} <span className="arrow">→</span>
    </a>
  )
}
