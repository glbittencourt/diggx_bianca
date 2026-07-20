export default function ImageSlot({ imageSrc, alt = '', className = '' }) {
  if (imageSrc) {
    return <img src={imageSrc} alt={alt} className={`img-slot ${className}`} />
  }
  return <div className={`img-slot ${className}`} />
}
