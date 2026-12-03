import type { ProjectDownloads, ProjectSummary, ProjectTryIt } from "../content/projects";

const pad = (n: number) => String(n).padStart(2, "0");

function DownloadSection({ downloads, index, name }: { downloads: ProjectDownloads; index: number; name: string }) {
  const published = downloads.options.some((option) => option.href);
  return (
    <section className="download-section" id="download" aria-labelledby="download-title">
      <div className="section-index">{pad(index)} / DOWNLOAD</div>
      <div>
        <p className="section-kicker">DESKTOP BUILDS</p>
        <h2 id="download-title">Get {name} for<br /><em>your computer.</em></h2>
        <p className="download-intro">{downloads.intro}{published ? "" : " Builds are being prepared; links will appear here once each one is published."}</p>
        <ul className="download-grid">
          {downloads.options.map((option) => (
            <li className="download-card" key={`${option.platform}-${option.format}`}>
              <span className="download-platform">{option.platform}</span>
              <h3>{option.format}</h3>
              <p>{option.requirement}</p>
              <span className="download-arch">{option.arch}</span>
              {option.href
                ? <a className="button button-dark download-button" href={option.href} download>Download <span className="visually-hidden">{option.platform} {option.format}</span> <span aria-hidden="true">↓</span></a>
                : <span className="download-pending">Not yet published</span>}
            </li>
          ))}
        </ul>
        <div className="download-notes">
          <p className="section-kicker">BEFORE YOU INSTALL</p>
          <dl>
            {downloads.notes.map((note) => <div key={note.heading}><dt>{note.heading}</dt><dd>{note.copy}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

function TryItSection({ tryIt, index, name }: { tryIt: ProjectTryIt; index: number; name: string }) {
  const repo = tryIt.source.href ?? "<repository-url>";
  return (
    <section className="download-section try-section" id="try" aria-labelledby="try-title">
      <div className="section-index">{pad(index)} / TRY IT</div>
      <div>
        <p className="section-kicker">RUN IT ON YOUR MACHINE</p>
        <h2 id="try-title">Try {name}<br /><em>in a few minutes.</em></h2>
        <p className="download-intro">{tryIt.intro}</p>
        <div className="try-source">
          {tryIt.source.href
            ? <a className="button button-dark" href={tryIt.source.href} target="_blank" rel="noreferrer">{tryIt.source.label} <span aria-hidden="true">↗</span></a>
            : <span className="download-pending">{tryIt.source.label}: not yet published</span>}
        </div>
        <ol className="try-steps">
          {tryIt.steps.map((step, i) => (
            <li key={step.heading}>
              <span className="try-step-number" aria-hidden="true">{pad(i + 1)}</span>
              <div>
                <h3>{step.heading}</h3>
                <p>{step.copy}</p>
                {step.command && <pre className="code-block"><code>{step.command.replaceAll("{repo}", repo)}</code></pre>}
              </div>
            </li>
          ))}
        </ol>
        {tryIt.sample && (
          <figure className="try-sample">
            <figcaption>{tryIt.sample.caption}</figcaption>
            <pre className="code-block code-output" tabIndex={0}><code>{tryIt.sample.output}</code></pre>
          </figure>
        )}
        {tryIt.notes && <div className="download-notes"><p className="section-kicker">ALSO GOOD TO KNOW</p><dl>{tryIt.notes.map((note) => <div key={note.heading}><dt>{note.heading}</dt><dd>{note.copy}</dd></div>)}</dl></div>}
      </div>
    </section>
  );
}

export function ProjectPage({ project }: { project: ProjectSummary }) {
  const isDraft = project.contentSource === "draft";
  let next = project.sections.length + 2;
  const downloadIndex = project.downloads ? next++ : 0;
  const tryIndex = project.tryIt ? next++ : 0;
  const confirmIndex = next;
  const headerAction = project.downloads ? { href: "#download", label: "Download", mark: "↓" }
    : project.tryIt ? { href: "#try", label: "Try it", mark: "↓" }
    : { href: "/#work", label: "All work", mark: "↗" };
  return <>
    <header className="site-header project-header">
      <a className="wordmark" href="/#top" aria-label="Ritik Mahajan home">rm<span>.</span></a>
      <div className="header-note">INDEPENDENT PRODUCT WORKSHOP <i aria-hidden="true">/</i> PROJECT FILE</div>
      <a className="header-link" href={headerAction.href}>{headerAction.label} <span aria-hidden="true">{headerAction.mark}</span></a>
    </header>
    <main id="main" className="project-page">
      <a className="back-link" href="/#work">← Back to selected work</a>
      <div className="project-page-meta"><span>{project.kind}</span><span className={project.status === "Work in progress" ? "draft-status status-wip" : "draft-status"}>{project.status}</span></div>
      <h1>{project.name}<span className="project-title-period">.</span></h1>
      <p className="project-lede">{project.positioning}</p>
      {isDraft && <div className="draft-banner" role="note"><span className="draft-banner-mark">WORKING DRAFT</span><p>This page uses illustrative placeholder copy based on the project’s supplied title and short description. It is not a verified feature list, technical case study or record of outcomes. Replace or approve each detail before treating this page as final portfolio content.</p></div>}
      <section className="project-overview" aria-labelledby="overview-title"><div className="section-index">01 / OVERVIEW</div><div><p className="section-kicker">{isDraft ? "THE CURRENT DESCRIPTION" : "IN SHORT"}</p><h2 id="overview-title">{project.summary}</h2></div></section>
      <section className="project-story" aria-label={isDraft ? "Illustrative project narrative" : `How ${project.name} works`}>
        {project.sections.map((section, index) => (
          <article className="project-story-row" key={section.heading}>
            <span className="project-story-number">{pad(index + 2)}</span>
            <div>
              <p className="section-kicker">{section.kicker ?? (isDraft ? "DRAFT DIRECTION" : "")}</p>
              <h2>{section.heading}</h2>
              <p className="project-story-copy">{section.copy}</p>
              {section.points && <ul className="project-story-points">{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </div>
          </article>
        ))}
      </section>
      {project.downloads && <DownloadSection downloads={project.downloads} index={downloadIndex} name={project.name} />}
      {project.tryIt && <TryItSection tryIt={project.tryIt} index={tryIndex} name={project.name} />}
      {project.detailsToConfirm.length > 0 && <section className="confirm-section" aria-labelledby="confirm-title"><div className="section-index">{pad(confirmIndex)} / TO MAKE THIS FINAL</div><div><p className="section-kicker">DETAILS TO CONFIRM</p><h2 id="confirm-title">The specifics make<br/><em>the story credible.</em></h2><ul>{project.detailsToConfirm.map(item => <li key={item}>{item}</li>)}</ul></div></section>}
      <footer className="project-page-footer"><a className="wordmark" href="/#top">rm<span>.</span></a><a href="/#work">MORE FROM THE WORKSHOP ↗</a></footer>
    </main>
  </>;
}
