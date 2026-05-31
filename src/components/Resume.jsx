export default function Resume() {
  return (
    <section id="resume" className="section reveal">
      <h2 className="section-title">Resume</h2>

      <div className="resume-wrapper">
        <div className="resume-card">
          <p className="resume-text">
            Explore my professional background, technical skills, and project
            experience by viewing or downloading my resume.
          </p>

          <div className="resume-actions">
            <a
              href="/resume/Bikesh_Kumar_Mondal_Resume-v2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn primary"
            >
              View Resume
            </a>

            <a
              href="/resume/Bikesh_Kumar_Mondal_Resume-v2.pdf"
              download
              className="resume-btn secondary"
            >
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
