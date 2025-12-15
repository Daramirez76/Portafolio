import { NavLink } from "react-router-dom";

export default function AppLayout({ title, sideTitle, sideContent, children }) {
  return (
    <div className="app">
      <div className="frame">
        <header className="header">
          <div className="headerTop">
            <nav className="nav">
              <NavLink to="/" end className="navLink">Main</NavLink>
              <NavLink to="/sobre-mi" className="navLink">Sobre mí</NavLink>
              <NavLink to="/contacto" className="navLink">Contacto</NavLink>
              <a
                href="/cv/curriculum.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="cvLink"
                >
                Ver CV (PDF)
              </a>

            </nav>
          </div>
          <h1 className="title">{title}</h1>
        </header>

        <div className="body">
          <main className="content">{children}</main>

          <aside className="side">
            <div className="sideHeader">{sideTitle}</div>
            <div className="sideBody">{sideContent}</div>
          </aside>
        </div>

        <footer className="footer">footer</footer>
      </div>
    </div>
  );
}
