(function () {
  const framework = "/medical-education";
  const capabilities = [
    ["Student assessment", "Formative and summative assessment, interpretation of local and standardized examinations, direct observation, and simulation-based performance assessment."],
    ["MD program evaluation", "Course and clerkship review, student feedback, quantitative and qualitative evidence, and comparability across campuses and training sites."],
    ["Educational informatics", "Longitudinal data linkage, definitions, quality checks, and role-based reporting. The framework describes how a student dashboard could support learners, coaches, and a competency committee."],
    ["Accreditation and CQI", "LCME monitoring and self-study, SACSCOC institutional evidence, documented improvement actions, and follow-up measures."],
    ["Education research", "Evaluation design, simulation assessment research, rater agreement, faculty development, and scholarly dissemination."]
  ];

  const collection = [
    ["ev-education-outcomes", "Student assessment and MD outcomes"],
    ["ev-learner-assessment-consult", "Assessment design and consultation"],
    ["ev-longitudinal-education-db", "Educational informatics"],
    ["ev-lcme-dci-selfstudy", "LCME readiness"],
    ["ev-sacscoc", "Institutional accreditation"],
    ["ev-group-journal-publications", "Simulation and education scholarship"],
    ["ev-acgme-ape-surveys", "GME evaluation"]
  ];

  function Section({ id, label, heading, children }) {
    return (
      <section className="meded-portfolio" id={id} aria-labelledby={id + "-title"}>
        <div className="container">
          <div className="meded-intro">
            <div><p className="meded-label">{label}</p><h2 id={id + "-title"}>{heading}</h2></div>
            <window.Link className="btn gold" to={framework}>Medical Education Framework</window.Link>
          </div>
          {children}
        </div>
      </section>
    );
  }

  function HomeFeature() {
    return (
      <section className="meded-home-feature" aria-labelledby="meded-home-title">
        <div className="container meded-intro">
          <div>
            <p className="meded-label">Medical education leadership</p>
            <h2 id="meded-home-title">Assessment, accreditation and educational informatics</h2>
            <p>MD program evaluation, learner outcomes, curriculum governance and continuous improvement.</p>
          </div>
          <window.Link className="btn gold" to={framework}>Explore the framework</window.Link>
        </div>
      </section>
    );
  }

  function Profile() {
    return (
      <Section id="medical-education-leadership" label="Medical education leadership" heading="Assessment, evaluation and institutional improvement">
        <div className="meded-cards">
          {[
            ["Student assessment", "Local exams, NBME, USMLE, simulation and longitudinal learner outcomes."],
            ["MD program evaluation", "Course and clerkship evaluation, student feedback and curriculum review across sites."],
            ["Accreditation and scholarship", "LCME and SACSCOC evidence, schoolwide CQI and published simulation assessment research."]
          ].map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}
        </div>
      </Section>
    );
  }

  function Governance() {
    return (
      <Section id="education-governance" label="Curriculum and assessment governance" heading="Where educational decisions are made">
        <div className="meded-cards">
          {[
            ["UME and curriculum", "Curriculum Steering and its five subcommittees. Student outcomes, course and clerkship review, grading and standards, and cross-site evaluation."],
            ["GME programs and sponsoring institution", "More than 70 programs across training sites. Annual Program Evaluations, trainee assessment, Annual Institutional Review, and ACGME survey and citation trends."],
            ["Schoolwide accreditation and CQI", "Dean’s Office coordination, LCME monitoring and self-study, SACSCOC evidence support, assigned owners and follow-up."]
          ].map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}
        </div>
        <p className="meded-note"><strong>Matrix leadership.</strong> Deans, faculty committees, IT, and program leaders coordinate educational evidence and follow-up. Faculty committees and program leaders retain academic decision authority.</p>
        <p className="meded-note"><strong>EAR operating model.</strong> For a co-led evaluation, assessment, and research division, the proposed structure assigns faculty and staff responsibilities, establishes shared priorities, and uses a common review schedule.</p>
      </Section>
    );
  }

  function Capabilities() {
    return (
      <Section id="educational-capabilities" label="Medical education capabilities" heading="From learner evidence to academic decisions">
        <dl className="meded-rows">
          {capabilities.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
        </dl>
      </Section>
    );
  }

  function Evidence({ openArtifact }) {
    const artifacts = new Map(window.ARTIFACTS.map(artifact => [artifact.id, artifact]));
    return (
      <Section id="medical-education-evidence" label="Featured evidence collection" heading="Medical education assessment and evaluation">
        <ul className="meded-evidence">
          {collection.map(([id, category]) => {
            const artifact = artifacts.get(id);
            if (!artifact) return null;
            return <li key={id}><button type="button" onClick={() => openArtifact(artifact)}>
              <span>{category}</span><strong>{artifact.title}</strong>
            </button></li>;
          })}
        </ul>
      </Section>
    );
  }

  window.MedicalEducationPortfolio = { HomeFeature, Profile, Governance, Capabilities, Evidence };
})();
