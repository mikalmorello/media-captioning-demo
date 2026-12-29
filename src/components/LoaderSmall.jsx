export default function LoaderSmall() {
  return (
    <span className="sk-fading-circle" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => <span key={i} className={`sk-circle${i + 1} sk-circle`} />)}
    </span>
  )
}
