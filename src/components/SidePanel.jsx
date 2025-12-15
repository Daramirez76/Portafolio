export default function SidePanel({ items = [], footer }) {
  return (
    <div className="sidePanel">
      <ul className="sideList">
        {items.map((x, i) => (
          <li key={i} className="sideItem">
            <div className="sideItemTitle">{x.title}</div>
            {x.desc ? <div className="sideItemDesc">{x.desc}</div> : null}
          </li>
        ))}
      </ul>
      {footer ? <div className="sideFooter">{footer}</div> : null}
    </div>
  );
}
