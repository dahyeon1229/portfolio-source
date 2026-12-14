import { certificates, profile, projects, skillGroups } from "../data/portfolio";

const navigation = [
  { label: "프로젝트", target: "projects" },
  { label: "경력", target: "career" },
];

export default function Home() {

  return (
    <>
      <a className="skip-link" href="#main">본문으로 이동</a>
      <header className="header">
        <div className="wrap header-inner">
          <a className="brand" href="#main" aria-label={`${profile.name} 포트폴리오 첫 화면`}>{profile.name}<span>.</span></a>
          <nav aria-label="주 메뉴">
            {navigation.map(({ label, target }) => <a key={target} href={`#${target}`}>{label}</a>)}
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="wrap hero" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow">{profile.name} · PORTFOLIO</p>
            <h1 id="hero-title">{profile.role}<span>.</span></h1>
            <dl className="hero-skills">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>
                    <ul className="tags">
                      {group.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
            <a className="primary" href="#projects">프로젝트 보기</a>
          </div>
          <aside className="experience" aria-labelledby="experience-title">
            <h2 id="experience-title">주요 개발 경험</h2>
            <dl>
              <div><dt>공공기관 업무 시스템</dt><dd>Java · Nexacro</dd></div>
              <div><dt>청약센터 유지보수</dt><dd>JSP</dd></div>
              <div><dt>쇼핑몰 구축 참여</dt><dd>Vue.js · Claude 활용</dd></div>
            </dl>
          </aside>
        </section>

        <section className="projects" id="projects" aria-labelledby="projects-title">
          <div className="wrap">
            <h2 id="projects-title">프로젝트</h2>
            <ul className="project-list">
              {projects.map((project) => (
                <li className="project" key={project.name}>
                  <div className="project-heading">
                    <p className="client">{project.organization}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <p className="project-meta"><span>{project.kind}</span><span>{project.duration}</span></p>
                  <p className="project-description">{project.description}</p>
                  <ul className="tags" aria-label="사용 기술">
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap career" id="career" aria-labelledby="career-title">
          <div>
            <h2 id="career-title">경력</h2>
            <p className="career-role">{profile.company} · {profile.role}</p>
            <p className="muted">{profile.careerStart} ~ 현재</p>
          </div>
          <div>
            <h2>자격증</h2>
            <dl className="certificates">
              {certificates.map(({ name, acquired }) => (
                <div key={name}><dt>{name}</dt><dd className="muted">{acquired}</dd></div>
              ))}
            </dl>
          </div>
        </section>

      </main>

      <footer className="wrap footer">
        <a
          className="github-link"
          href={profile.githubUrl}
          aria-label="GitHub 프로필 열기"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
        </a>
      </footer>
    </>
  );
}
