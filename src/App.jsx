import { useState, useEffect } from "react";
import "./App.css";

const NAV = [
  ["home", "Home"],
  ["skills", "Skills"],
  ["certificates", "Certificates"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

const SKILLS = [
  ["Frontend", "fa-laptop-code", ["HTML", "CSS", "React.js","JavaScript"]],
  ["Backend", "fa-code", ["Python", "Django"]],
  ["Database", "fa-database", ["SQL"]],
  ["Tools", "fa-screwdriver-wrench", ["VS Code", "Git & GitHub", "AI Tools"]],
];

const CERTS = [
  { title: "React.js", img: "Images/REACTJS.JPG" },
  { title: "Web Development", img: "Images/WEBDEVELOPEMENT.JPG" },
  { title: "Python Full Stack Development", note: "Ongoing" },
  { title: "AI Tools Workshop" },
];

const PROJECTS = [
  ["Portfolio Website", "fa-globe"],
  ["Mahesh Tiffen Center", "fa-shop"],
  ["Simple ToDo List Saver", "fa-book"],
  ["FreshMart Shopping", "fa-shop"],
];

const MAIL =
  "mailto:sughanthanm19@gmail.com?subject=About%20the%20Job%20Opportunity&body=I'd%20like%20you%20to%20attend%20an%20interview%20in%20our%20company";

export default function App() {
  const [active, setActive] = useState("home");
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [modal, setModal] = useState(null);

  // mark the section currently on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    NAV.forEach(([id]) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);

  // fade-in on scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("show")),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" className="logo">
          <img src="Images/logo.jpg" alt="logo" />
          <b>SUGHANTHAN <span>.M</span></b>
        </a>

        <nav className={menu ? "open" : ""}>
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              onClick={() => { setActive(id); setMenu(false); }}
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn talk">Let's Talk</a>
        <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Menu">
          <i className={`fa-solid ${menu ? "fa-xmark" : "fa-bars"}`}></i>
        </button>
      </header>

      {/* HOME */}
      <section id="home" className="home">
        <div className="home-text">
          <span className="badge"><i></i> Open to internships &amp; full-time roles</span>
          <h1>Hi, I'm <span>Sughanthan</span></h1>
          <h2>Python Full Stack Developer</h2>
          <p>
            I'm a passionate developer with skills in HTML, CSS, JavaScript, React,
            Python, Django and SQL. I enjoy building responsive and user-friendly
            web applications.
          </p>
          <div className="actions">
            <a href={MAIL} className="btn filled">Hire Me!</a>
            <a href="Images/cv.jpg" download className="btn outline">
              <i className="fa-solid fa-download"></i> Download CV
            </a>
          </div>
          <div className="social">
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="https://github.com/Sughanthan" target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="fa-brands fa-github"></i>
            </a>
          </div>
        </div>

        <div className="home-img">
          <div className="frame"></div>
          <img src="Images/profile2.jpg" alt="Sughanthan M" />
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="block">
        <h2 className="title reveal">My <span>Skills</span></h2>
        <div className="grid skills">
          {SKILLS.map(([name, icon, items]) => (
            <div className="card reveal" key={name}>
              <div className="icon"><i className={`fa-solid ${icon}`}></i></div>
              <h3>{name}</h3>
              <div className="chips">
                {items.map((s) => <span key={s}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" className="block alt">
        <h2 className="title reveal">My <span>Certificates</span></h2>
        <div className="grid certs">
          {CERTS.map((c) => (
            <div className="card reveal" key={c.title}>
              <div className="icon"><i className="fa-solid fa-award"></i></div>
              <h3>{c.title}</h3>
              {c.note && <span className="tag">{c.note}</span>}
              {c.img && (
                <button className="link" onClick={() => setModal(c)}>
                  View Certificate <i className="fa-solid fa-arrow-right"></i>
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="block">
        <h2 className="title reveal">My <span>Projects</span></h2>
        <div className="grid projects">
          {PROJECTS.map(([name, icon]) => (
            <div className="card project reveal" key={name}>
              <div className="icon"><i className={`fa-solid ${icon}`}></i></div>
              <h3>{name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="block alt">
        <h2 className="title reveal">Contact <span>Me</span></h2>
        <p className="lead reveal">
          I'm currently looking for internship and full-time opportunities. Feel free
          to reach out if you have a project, collaboration, or job opportunity.
        </p>
        <div className="grid contact">
          <a className="card reveal" href="tel:7867924957">
            <div className="icon"><i className="fa-solid fa-phone"></i></div>
            <h3>Contact No</h3><p>7867924957</p>
          </a>
          <a className="card reveal" href="mailto:sughanthanm19@gmail.com">
            <div className="icon"><i className="fa-solid fa-envelope"></i></div>
            <h3>E-Mail</h3><p>sughanthanm19@gmail.com</p>
          </a>
          <div className="card reveal">
            <div className="icon"><i className="fa-solid fa-location-dot"></i></div>
            <h3>Location</h3><p>Hosur, Tamil Nadu, India</p>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; Sughanthan M | Python Full Stack Developer</p>
      </footer>

      <a href="#home" className={`top-btn ${scrolled ? "visible" : ""}`} aria-label="Back to top">
        <i className="fa-solid fa-arrow-up"></i>
      </a>

      {modal && (
        <div className="modal" onClick={() => setModal(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setModal(null)} aria-label="Close">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <img src={modal.img} alt={modal.title} />
          </div>
        </div>
      )}
    </>
  );
}