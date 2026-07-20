import Button from './Button'

export default function MidCta({ text, buttonLabel }) {
  return (
    <section className="mid-cta">
      <div className="wrap">
        <p>{text}</p>
        <Button>{buttonLabel}</Button>
      </div>
    </section>
  )
}
