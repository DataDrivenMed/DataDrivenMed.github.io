(function () {
  const routeBase = "/medical-education";
  const sections = [
    ["continuum", "Physician development"],
    ["pillars", "Five pillars"],
    ["foundation", "LSU leadership scope"],
    ["medical-education-leadership", "Leadership"],
    ["education-governance", "Governance"],
    ["educational-capabilities", "Capabilities"],
    ["ai", "AI applications"]
  ];

  function MedicalEducationFramework({ route }) {
    React.useEffect(() => {
      const previousTitle = document.title;
      document.title = "A Learning Medical Education System | Ram Paragi";
      return () => { document.title = previousTitle; };
    }, []);

    React.useEffect(() => {
      const requestedSection = route.split("#")[1];
      const sectionId = requestedSection === "medical-education-evidence" ? "foundation" : requestedSection;
      if (sections.some(([id]) => id === sectionId)) {
        document.getElementById(sectionId)?.scrollIntoView({ block: "start" });
      }
    }, [route]);

    return (
      <main className="page-enter meded-framework">
        <section className="cap-dark-header">
          <div className="container">
            <div className="eyebrow">Medical Education Framework</div>
            <h1>A Learning Medical Education System</h1>
            <p>Ram Paragi’s framework connects learner development and institutional improvement, from access to medical school through lifelong clinical practice. It brings together assessment, accreditation, educational informatics, MD program evaluation, and curriculum governance.</p>
            <div className="meded-framework-actions">
              <window.Link className="btn gold" to={routeBase + "#pillars"}>Explore the five pillars</window.Link>
              <window.Link className="btn outline" to={routeBase + "#foundation"}>Explore LSU leadership scope</window.Link>
            </div>
          </div>
        </section>
        <nav className="meded-framework-nav" aria-label="On this page">
          <div className="container">
            {sections.map(([id, label]) => <window.Link key={id} to={routeBase + "#" + id}>{label}</window.Link>)}
          </div>
        </nav>
  <section className="chapter" id="continuum">
    <div className="container">
      <header className="section-intro">
        <div><p className="eyebrow">Physician development</p><h2>From access to practice</h2></div>
        <p>Each stage has a distinct educational purpose. Evidence collected along the way informs learner development, curriculum review, and the transition to the next stage.</p>
      </header>
      <ol className="stage-line">
        <li><h3>Pre-admissions</h3><p>Access, preparation, mentoring, and pathways into medicine.</p></li>
        <li><h3>Admissions</h3><p>Holistic selection and evidence of reasoning, curiosity, and interpersonal skills.</p></li>
        <li><h3>Preclinical</h3><p>Foundational science, knowledge retention, and transfer to unfamiliar problems.</p></li>
        <li><h3>Clinical</h3><p>Observed performance, clinical reasoning, patient communication, and professional judgment.</p></li>
        <li><h3>Residency &amp; fellowship</h3><p>Competency development, Milestones, entrustment, and graduated supervision.</p></li>
        <li><h3>Clinical practice &amp; CME</h3><p>Lifelong learning, patient safety, and adaptation to changes in practice.</p></li>
      </ol>
    </div>
  </section>

  <section className="chapter pillar-zone" id="pillars">
    <div className="container">
      <header className="section-intro">
        <div><p className="eyebrow">Institutional capabilities</p><h2>Five interconnected pillars</h2></div>
        <p>Each pillar answers a question the school needs to address. Together they connect what learners do, what faculty observe, and what the institution changes.</p>
      </header>
      <div className="pillar-list">
        <article className="pillar-row"><h3>Assessment</h3><p>Combine formative feedback with summative judgments across exams, simulation, direct observation, and workplace performance. Use longitudinal evidence to understand how competence develops.</p><p className="signal-name">What can the learner demonstrate?</p></article>
        <article className="pillar-row"><h3>Educational informatics</h3><p>Link admissions, examinations, clinical assessments, learner feedback, and downstream outcomes through common definitions and traceable records. Make the evidence useful to learners, faculty, and committees.</p><p className="signal-name">What evidence can inform the decision?</p></article>
        <article className="pillar-row"><h3>Accreditation</h3><p>Connect standards to educational program objectives, policies, curriculum evidence, review schedules, and accountable owners. Maintain readiness through recurring review and documented follow-up.</p><p className="signal-name">How does the institution demonstrate quality?</p></article>
        <article className="pillar-row"><h3>Responsible AI integration &amp; governance</h3><p>Define educational purpose, permitted uses, and accountability for adoption. Establish expectations for literacy, privacy, equity, transparency, assessment validity, and human oversight.</p><p className="signal-name">What conditions make adoption responsible?</p></article>
        <article className="pillar-row"><h3>Continuous quality improvement</h3><p>Use performance and feedback to identify a priority, assign ownership, test a change, and measure its effects. Bring the findings back to the people who can act on them.</p><p className="signal-name">Did the change improve the outcome?</p></article>
      </div>
      <div className="feedback">
        <h3>The feedback loop</h3>
        <ol><li>Gather evidence</li><li>Interpret with faculty</li><li>Act on findings</li><li>Measure again</li><li>Refine the approach</li></ol>
      </div>
    </div>
  </section>

  <section className="chapter" id="foundation">
    <div className="container">
      <header className="section-intro">
        <div><p className="eyebrow">LSU Health New Orleans</p><h2>The institutional work behind the framework</h2></div>
        <p>Matrix leadership across the Dean’s Office, academic committees, Admissions, Student Affairs, Faculty Affairs, campus and clinical site leadership, and the GME sponsoring institution.</p>
      </header>
      <div className="scope-board">
        <dl className="scope-metrics" aria-label="Scope of work">
          <div><dt>6</dt><dd>Curriculum committees</dd></div>
          <div><dt>70+</dt><dd>GME programs across training sites</dd></div>
          <div><dt>90+</dt><dd>Cataloged institutional data sources</dd></div>
        </dl>
        <article className="scope-row"><h3>UME &amp; curriculum governance</h3><div><p>Curriculum and course evaluation, student feedback, local exams, NBME and USMLE outcomes, specialty choice and residency match, and longitudinal reporting across New Orleans, Baton Rouge, and Lafayette. Assessment design and consultation support learner feedback and performance-based evaluation.</p>
          <details><summary>View the six committees</summary><ul>
            <li>Curriculum Steering Committee</li><li>Curriculum Renewal Committee</li><li>Course Evaluation Committee</li><li>Academic Standards Committee</li><li>Preclerkship Course Director Committee</li><li>Clerkship Director Committee</li>
          </ul></details></div></article>
        <article className="scope-row"><h3>GME &amp; sponsoring institution</h3><p>Annual Program Evaluations, resident and fellow assessment, and program review. Annual Institutional Review, ACGME survey and citation monitoring, complement and rotation data, and reporting across programs and training sites.</p></article>
        <article className="scope-row"><h3>Accreditation &amp; schoolwide CQI</h3><p>Dean’s Office coordination of LCME DCI, self-study evidence, site-visit readiness, element monitoring, and follow-up across assigned academic owners. Institutional data-response and analysis support to the designated SACSCOC liaison, and strategic plan measures.</p></article>
        <article className="scope-row"><h3>Educational data &amp; reporting</h3><p>Admissions-to-outcomes analysis, longitudinal educational reporting, data definitions, and dashboards for academic review. Developed a longitudinal educational database spanning programs, faculty, residents, fellows, students and practicing physicians, with the goal of connecting educational performance to downstream outcomes. Coordination with data owners and IT across institutional domains.</p></article>
        <article className="scope-row"><h3>Simulation, CME &amp; faculty development</h3><p>Center for Advanced Learning and Simulation (CALS), simulation assessment and debriefing, continuing medical education evaluation, and ACCME evidence support. Faculty development, responsible AI policy work across UME and GME, and medical education scholarship. Scheduled faculty workshop: <strong>Developing AI Capable Faculty: Practical Skills</strong>, January 21, 2027, 4–5 p.m. Central. <a href="https://www.medschool.lsuhsc.edu/medical_education/CME/default.aspx#:~:text=Developing%20AI%20Capable%20Faculty%3A%20Practical%20Skills" target="_blank" rel="noopener noreferrer">LSU’s CME calendar</a> lists 1.00 AMA PRA Category 1 Credits™.</p></article>
      </div>
    </div>
  </section>

  <window.MedicalEducationPortfolio.Profile />
  <window.MedicalEducationPortfolio.Governance />
  <window.MedicalEducationPortfolio.Capabilities />

  <section className="chapter ai-zone" id="ai">
    <div className="container">
      <header className="section-intro">
        <div><p className="eyebrow">AI applications</p><h2>Where AI can add value</h2></div>
        <p>These are applications to evaluate. Each starts with an educational problem, a defined outcome, and a faculty-led review of whether the tool improves the work.</p>
      </header>
      <div className="explorer">
        <div className="ai-sheet">
          <h3>AI across the five pillars</h3>
          <div className="ai-grid">
            <article><h4>Assessment</h4><p>Draft formative items, adapt practice to learning gaps, and summarize recurring themes in narrative feedback. Faculty verify items and summaries against the original evidence.</p></article>
            <article><h4>Educational informatics</h4><p>Surface patterns across exams, OSCEs, observations, and learner records to prompt review. Check data quality and require access to the source behind each signal.</p></article>
            <article><h4>Accreditation</h4><p>Suggest curriculum map links, retrieve relevant evidence, and flag potentially outdated records or gaps. The responsible owner confirms standards alignment and evidence accuracy.</p></article>
            <article><h4>Responsible AI integration &amp; governance</h4><p>Use approved tools in faculty and learner training. Record intended uses, limits, and data requirements. Monitor privacy, equity, transparency, and performance before expanding use.</p></article>
            <article><h4>Continuous quality improvement</h4><p>Identify emerging trends in student feedback or site-level outcomes. Test a targeted intervention against a baseline and bring the results back to the responsible committee.</p></article>
          </div>
        </div>
        <div className="ai-sheet">
          <h3>AI across physician development</h3>
          <div className="ai-grid">
            <article><h4>Pre-admissions</h4><p>Expand access to preparation and mentoring. Evaluate who can use these resources and which barriers persist.</p></article>
            <article><h4>Admissions</h4><p>Analyze pipeline trends and potential barriers to access. Use structured interactions to assess authentic reasoning and interpersonal skills, and monitor AI-assisted review for bias.</p></article>
            <article><h4>Preclinical</h4><p>Offer adaptive practice and timely feedback. Check retention, conceptual understanding, and transfer independently.</p></article>
            <article><h4>Clinical</h4><p>Observe independent reasoning, performance with AI assistance, and the ability to challenge erroneous output and communicate the final plan.</p></article>
            <article><h4>Residency &amp; fellowship</h4><p>Incorporate supervised AI use into workplace observations and, where appropriate, Milestones and entrustment decisions.</p></article>
            <article><h4>Clinical practice &amp; CME</h4><p>Use practice-based learning to evaluate new tools, recognize unreliable outputs, and communicate AI use while preserving patient safety and accountability.</p></article>
          </div>
        </div>
      </div>
      <h3 className="pilot-title">An AI-enabled OSCE for clinical judgment</h3>
      <div className="pilot">
        <article><h3>Reason independently</h3><p>Record the initial differential and rationale before showing AI-generated recommendations.</p></article>
        <article><h3>Use and verify assistance</h3><p>Identify a misleading recommendation and explain which evidence changes the clinical judgment.</p></article>
        <article><h3>Defend and communicate</h3><p>Justify the final plan, explain uncertainty, and communicate with the standardized patient.</p></article>
      </div>
      <p className="close"><strong>Questions for a pilot.</strong> Can faculty score the three capabilities consistently? Does feedback improve reasoning on a later case? Do prior AI access or training sites affect performance?</p>
    </div>
  </section>
      </main>
    );
  }

  window.MedicalEducationFramework = MedicalEducationFramework;
})();
