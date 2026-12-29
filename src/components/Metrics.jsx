export default function Metrics({ block, items }) {
  return (
    <ul className={`${block}__metrics`}>
      {items.map(({ label, value, before, after }) => (
        <li className={`${block}__metric`} key={label}>
          <div className={`${block}__metric-data`}>
            {before && <span className={`${block}__metric-symbol`}>{before}</span>}
            {value}
            {after && <span className={`${block}__metric-symbol`}>{after}</span>}
          </div>
          <div className={`${block}__metric-description`}>{label}</div>
        </li>
      ))}
    </ul>
  )
}
