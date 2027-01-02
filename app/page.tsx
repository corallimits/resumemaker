"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  FileText,
  GraduationCap,
  Lightbulb,
  Menu,
  Plus,
  Sparkles,
  Target,
  Trash2,
  WandSparkles,
  X,
} from "lucide-react";
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";
import { saveAs } from "file-saver";

type Experience = { role: string; company: string; dates: string; details: string };
type Education = { degree: string; school: string; dates: string };
type ResumeData = {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  skills: string;
  experience: Experience[];
  education: Education[];
};

const initialData: ResumeData = {
  name: "Alex Morgan",
  title: "Product Designer",
  email: "alex.morgan@email.com",
  phone: "+1 (555) 012-3456",
  location: "New York, NY",
  website: "alexmorgan.design",
  summary:
    "Curious product designer with 4+ years of experience turning complex problems into clear, accessible digital experiences. Skilled at partnering with product and engineering teams to ship thoughtful products that make a measurable difference.",
  skills: "Product design, Figma, User research, Prototyping, Design systems, Accessibility, Collaboration",
  experience: [
    {
      role: "Senior Product Designer",
      company: "Northstar Digital",
      dates: "2022 — Present",
      details:
        "Led end-to-end design for customer-facing web products, partnering with a cross-functional team of 8. Built a reusable design system that improved design consistency and reduced handoff time.",
    },
    {
      role: "Product Designer",
      company: "Brightside Studio",
      dates: "2020 — 2022",
      details:
        "Translated user research into wireframes, prototypes, and polished interfaces. Collaborated with engineers to launch 3 product improvements informed by usability testing.",
    },
  ],
  education: [
    { degree: "B.A. Interaction Design", school: "School of Visual Arts", dates: "2016 — 2020" },
  ],
};

const careerTips: Record<string, { summary: string; skills: string; experience: string }> = {
  "Software Developer": {
    summary: "Mention your strongest languages, the products or systems you've built, and the kind of engineering problems you solve. Keep it specific to the role you want.",
    skills: "JavaScript, Python, React, APIs, SQL, Git, Testing, Problem solving",
    experience: "Start with an action verb, explain what you built or improved, then add the result. Example: Built a responsive dashboard in React that simplified reporting for 200+ users.",
  },
  "Graphic Designer": {
    summary: "Highlight your design focus, creative tools, visual style, and the audiences or brands you've designed for. Include a portfolio link if you have one.",
    skills: "Adobe Illustrator, Photoshop, Figma, Branding, Typography, Layout, Art direction",
    experience: "Describe the design deliverable, the brief or audience, and the impact. Example: Created a visual identity and campaign assets used across 4 digital channels.",
  },
  "Teacher": {
    summary: "Include the age group or subjects you teach, your teaching approach, and how you support student learning and engagement.",
    skills: "Lesson planning, Classroom management, Assessment, Communication, Curriculum design",
    experience: "Show the subject, age group, teaching method, and a meaningful outcome. Avoid unsupported claims about student results.",
  },
  "Accountant": {
    summary: "Mention your accounting experience, systems you use, areas of expertise, and the size or type of accounts you have handled.",
    skills: "Financial reporting, Excel, Reconciliation, QuickBooks, Tax preparation, Attention to detail",
    experience: "Name the process you handled, tools used, and measurable scope where accurate. Example: Prepared monthly reconciliations for 30+ accounts and resolved discrepancies.",
  },
  "Student / Fresher": {
    summary: "You do not need work experience to make a strong resume. Focus on your education, relevant coursework, projects, volunteering, internships, and transferable skills.",
    skills: "Communication, Research, Teamwork, Microsoft Office, Time management, Adaptability",
    experience: "Use this section for internships, class projects, volunteering, or practical work. Explain your contribution and what you learned.",
  },
  "Other": {
    summary: "Introduce your professional area, strongest relevant skills, experience level, and the kind of opportunity you are looking for.",
    skills: "Communication, Problem solving, Teamwork, Organization, Adaptability",
    experience: "Describe what you were responsible for, the actions you took, and the outcome. Use clear, specific language.",
  },
};

const fields = ["Software Developer", "Graphic Designer", "Teacher", "Accountant", "Student / Fresher", "Other"];

export default function Home() {
  const [data, setData] = useState<ResumeData>(initialData);
  const [draftLoaded, setDraftLoaded] = useState(false);
  const [career, setCareer] = useState("Software Developer");
  const [customCareer, setCustomCareer] = useState("");
  const [template, setTemplate] = useState<"classic" | "modern">("modern");
  const [activeSection, setActiveSection] = useState("profile");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("resumemaker-draft-v1");
      if (saved) setData({ ...initialData, ...(JSON.parse(saved) as Partial<ResumeData>) });
    } catch {
      setNotice("A previous draft could not be read. You can start a new one.");
    } finally {
      setDraftLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!draftLoaded) return;
    try {
      window.localStorage.setItem("resumemaker-draft-v1", JSON.stringify(data));
    } catch {
      setNotice("Your browser could not save this draft. You can still download your resume.");
    }
  }, [data, draftLoaded]);

  const completion = useMemo(() => {
    const checks = [data.name, data.title, data.email, data.summary, data.skills, data.experience[0]?.role, data.education[0]?.degree];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [data]);

  const update = (key: keyof ResumeData, value: string) => setData((current) => ({ ...current, [key]: value }));
  const tip = careerTips[career] ?? careerTips.Other;
  const sections = [
    { id: "profile", label: "Personal details", icon: FileText },
    { id: "summary", label: "Professional summary", icon: Sparkles },
    { id: "experience", label: "Work experience", icon: Award },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "skills", label: "Skills", icon: Target },
  ];

  const currentSectionIndex = sections.findIndex((section) => section.id === activeSection);
  const goToNextSection = () => {
    if (currentSectionIndex < sections.length - 1) {
      setActiveSection(sections[currentSectionIndex + 1].id);
      return;
    }
    document.getElementById("resume-preview")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const addExperience = () =>
    setData((current) => ({ ...current, experience: [...current.experience, { role: "", company: "", dates: "", details: "" }] }));
  const removeExperience = (index: number) =>
    setData((current) => ({ ...current, experience: current.experience.filter((_, i) => i !== index) }));
  const updateExperience = (index: number, key: keyof Experience, value: string) =>
    setData((current) => ({ ...current, experience: current.experience.map((item, i) => i === index ? { ...item, [key]: value } : item) }));
  const addEducation = () =>
    setData((current) => ({ ...current, education: [...current.education, { degree: "", school: "", dates: "" }] }));
  const updateEducation = (index: number, key: keyof Education, value: string) =>
    setData((current) => ({ ...current, education: current.education.map((item, i) => i === index ? { ...item, [key]: value } : item) }));
  const removeEducation = (index: number) =>
    setData((current) => ({ ...current, education: current.education.filter((_, i) => i !== index) }));

  const downloadDocx = async () => {
    const children = [
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: data.name || "Your Name", bold: true, size: 34, color: "173B35" })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: (career === "Other" && customCareer.trim()) || data.title, bold: true, size: 22, color: "39796B" })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: [data.email, data.phone, data.location, data.website].filter(Boolean).join("  |  "), size: 18, color: "555555" })] }),
      new Paragraph({ text: "PROFILE", heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 100 } }),
      new Paragraph(data.summary),
      new Paragraph({ text: "EXPERIENCE", heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 100 } }),
      ...data.experience.flatMap((item) => [
        new Paragraph({ children: [new TextRun({ text: item.role, bold: true }), new TextRun({ text: item.dates ? "  |  " + item.dates : "" })] }),
        new Paragraph({ children: [new TextRun({ text: item.company, italics: true })] }),
        new Paragraph({ text: item.details, spacing: { after: 120 } }),
      ]),
      new Paragraph({ text: "EDUCATION", heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 100 } }),
      ...data.education.flatMap((item) => [
        new Paragraph({ children: [new TextRun({ text: item.degree, bold: true })] }),
        new Paragraph({ text: [item.school, item.dates].filter(Boolean).join("  |  "), spacing: { after: 100 } }),
      ]),
      new Paragraph({ text: "SKILLS", heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 100 } }),
      new Paragraph(data.skills),
    ];
    const doc = new Document({ sections: [{ properties: {}, children }] });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, (data.name || "resume").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-resume.docx");
    setNotice("Your Word resume is ready.");
  };

  const downloadPdf = () => {
    setNotice("Choose “Save as PDF” in the print dialog.");
    window.setTimeout(() => window.print(), 150);
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><FileText size={19} /></span><span>resume<span className="brand-accent">maker</span></span></a>
        <nav className="top-links"><a href="#how-it-works">How it works</a><a href="#builder">Resume builder</a><a href="#guidance">Career guidance</a></nav>
        <div className="top-actions"><span className="save-status"><span className="save-dot" /> Saved locally</span><a className="top-cta" href="#builder">Build my resume <ArrowRight size={15} /></a></div>
        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X /> : <Menu />}</button>
      </header>
      {mobileMenu && <div className="mobile-nav"><a href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a><a href="#builder" onClick={() => setMobileMenu(false)}>Resume builder</a><a href="#guidance" onClick={() => setMobileMenu(false)}>Career guidance</a></div>}

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>A resume that opens <span>the right doors.</span></h1>
          <p className="hero-description">No guesswork. No blank-page anxiety. Get step-by-step guidance for your career and build a resume you’re proud to share.</p>
          <div className="hero-buttons"><a href="#builder" className="primary-button">Create my resume <ArrowRight size={17} /></a><a href="#how-it-works" className="text-button">See how it works <ChevronRight size={16} /></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>A</span><span>M</span><span>J</span></div><div><strong>Made for every career stage</strong><small>From first job to next big move</small></div></div>
        </div>
        <div className="hero-art" aria-label="Resume preview illustration">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="floating-note note-top"><span className="note-icon"><Check size={15} /></span><span><b>ATS-friendly layout</b><small>Clear and easy to scan</small></span></div>
          <div className="sample-paper">
            <div className="sample-top"><div className="sample-avatar">AM</div><div><div className="sample-name">Alex Morgan</div><div className="sample-role">PRODUCT DESIGNER</div></div></div>
            <div className="sample-contact">alex@email.com&nbsp; · &nbsp;New York, NY&nbsp; · &nbsp;portfolio.com</div>
            <div className="sample-rule" /><div className="sample-heading">PROFILE</div><div className="sample-lines"><i /><i /><i className="short" /></div>
            <div className="sample-heading">EXPERIENCE</div><div className="sample-job"><b>Senior Product Designer</b><small>Northstar Digital · 2022 — Present</small></div><div className="sample-lines"><i /><i /><i className="short" /></div>
            <div className="sample-job"><b>Product Designer</b><small>Brightside Studio · 2020 — 2022</small></div><div className="sample-lines"><i /><i className="short" /></div>
            <div className="sample-heading">EDUCATION & SKILLS</div><div className="sample-lines"><i /><i className="short" /></div>
          </div>
          <div className="floating-note note-bottom"><span className="note-spark"><Sparkles size={15} /></span><span><b>Made to stand out</b><small>Designed around your strengths</small></span></div>
          <div className="hero-stamp"><span>YOUR STORY</span><b>MATTERS.</b></div>
        </div>
      </section>

      <section className="trust-strip"><span>EVERYTHING YOU NEED TO MAKE YOUR NEXT MOVE</span><div><span><Check size={14} /> Guided writing</span><span><Check size={14} /> Clean templates</span><span><Check size={14} /> PDF + Word export</span></div></section>

      <section className="steps-section" id="how-it-works">
        <div className="section-heading"><div className="eyebrow"><span className="eyebrow-line" /> SIMPLE BY DESIGN</div><h2>From “where do I start?”<br /><span>to “ready to apply.”</span></h2><p>A clear path to a stronger resume, whatever your experience level.</p></div>
        <div className="steps-grid"><article className="step-card"><span className="step-number">01</span><div className="step-icon"><Target /></div><h3>Tell us your direction</h3><p>Choose your field and experience level. We’ll tailor the guidance to the work you want to do.</p></article><article className="step-card"><span className="step-number">02</span><div className="step-icon"><WandSparkles /></div><h3>Build with confidence</h3><p>Get practical prompts and examples for every section, so you always know what to write.</p></article><article className="step-card"><span className="step-number">03</span><div className="step-icon"><Download /></div><h3>Make it yours</h3><p>Choose a clean design, review your resume, then download it as a PDF or editable Word file.</p></article></div>
      </section>

      <section className="builder-section" id="builder">
        <div className="builder-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR RESUME WORKSPACE</div><h2>Let’s build <span>your story.</span></h2><p>Start with the details you have. You can edit everything as you go.</p></div><div className="completion-card"><div className="completion-ring" style={{ background: `conic-gradient(#39796b ${completion * 3.6}deg, #e8eeea 0deg)` }}><span>{completion}%</span></div><div><b>Resume progress</b><small>Keep going, you’re doing great.</small></div></div></div>
        <div className="builder-layout">
          <div className="editor-panel">
            <div className="editor-top"><div><span className="live-dot" /> LIVE EDITOR</div><span>Changes update instantly</span></div>
            <div className="career-select"><label htmlFor="career">WHAT FIELD ARE YOU IN?</label><div className="select-wrap"><select id="career" value={career} onChange={(e) => setCareer(e.target.value)}>{fields.map((field) => <option key={field}>{field}</option>)}</select><ChevronDown size={17} /></div>{career === "Other" && <label className="field custom-career-field">Your profession<input value={customCareer} onChange={(e) => setCustomCareer(e.target.value)} placeholder="e.g. Digital Marketer, Nurse, Chef" /></label>}<p>We’ll adapt the writing tips to your career path.</p></div>
            <div className="editor-tabs">{sections.map((section) => <button key={section.id} className={activeSection === section.id ? "editor-tab active" : "editor-tab"} onClick={() => setActiveSection(section.id)}><section.icon size={16} /><span>{section.label}</span><ChevronRight size={14} /></button>)}</div>
            <div className="editor-content">
              {activeSection === "profile" && <div className="form-section"><div className="form-title"><h3>Personal details</h3><p>Start with the basics. Use the contact details you check regularly.</p></div><div className="form-grid"><label className="field full">Full name<input value={data.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Jordan Lee" /></label><label className="field full">Professional title<input value={data.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Frontend Developer" /></label><label className="field">Email address<input type="email" value={data.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" /></label><label className="field">Phone number<input value={data.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+1 555 000 0000" /></label><label className="field">Location<input value={data.location} onChange={(e) => update("location", e.target.value)} placeholder="City, Country" /></label><label className="field">Website / Portfolio<input value={data.website} onChange={(e) => update("website", e.target.value)} placeholder="yourportfolio.com" /></label></div></div>}
              {activeSection === "summary" && <div className="form-section"><div className="form-title"><h3>Professional summary</h3><p>A short introduction that connects your strengths to the role you want.</p></div><div className="guidance-box"><div className="guidance-icon"><Lightbulb size={17} /></div><div><b>What makes a good summary?</b><p>{tip.summary}</p></div></div><label className="field">Your professional summary<textarea rows={6} value={data.summary} onChange={(e) => update("summary", e.target.value)} placeholder="Write 2–4 sentences about your professional strengths..." /></label><div className="field-hint"><span>Tip: Be specific and honest. Avoid generic claims.</span><span>{data.summary.length} characters</span></div></div>}
              {activeSection === "experience" && <div className="form-section"><div className="form-title"><h3>Work experience</h3><p>Show what you did, how you did it, and why it mattered.</p></div><div className="guidance-box"><div className="guidance-icon"><Lightbulb size={17} /></div><div><b>How to describe your work</b><p>{tip.experience}</p></div></div>{data.experience.map((item, index) => <div className="repeat-card" key={index}><div className="repeat-heading"><b>Experience {index + 1}</b><button className="icon-button" onClick={() => removeExperience(index)} aria-label="Remove experience"><Trash2 size={15} /></button></div><div className="form-grid"><label className="field full">Job title<input value={item.role} onChange={(e) => updateExperience(index, "role", e.target.value)} placeholder="e.g. Marketing Assistant" /></label><label className="field">Company<input value={item.company} onChange={(e) => updateExperience(index, "company", e.target.value)} placeholder="Company name" /></label><label className="field">Dates<input value={item.dates} onChange={(e) => updateExperience(index, "dates", e.target.value)} placeholder="2022 — Present" /></label><label className="field full">Responsibilities & achievements<textarea rows={4} value={item.details} onChange={(e) => updateExperience(index, "details", e.target.value)} placeholder="Describe your contribution and outcomes..." /></label></div></div>)}<button className="add-button" onClick={addExperience}><Plus size={16} /> Add experience</button></div>}
              {activeSection === "education" && <div className="form-section"><div className="form-title"><h3>Education</h3><p>Add your most relevant qualifications first. Recent education usually goes at the top.</p></div>{data.education.map((item, index) => <div className="repeat-card" key={index}><div className="repeat-heading"><b>Education {index + 1}</b><button className="icon-button" onClick={() => removeEducation(index)} aria-label="Remove education"><Trash2 size={15} /></button></div><div className="form-grid"><label className="field full">Degree / qualification<input value={item.degree} onChange={(e) => updateEducation(index, "degree", e.target.value)} placeholder="e.g. BSc Computer Science" /></label><label className="field">School / institution<input value={item.school} onChange={(e) => updateEducation(index, "school", e.target.value)} placeholder="Institution name" /></label><label className="field">Dates<input value={item.dates} onChange={(e) => updateEducation(index, "dates", e.target.value)} placeholder="2020 — 2024" /></label></div></div>)}<button className="add-button" onClick={addEducation}><Plus size={16} /> Add education</button></div>}
              {activeSection === "skills" && <div className="form-section"><div className="form-title"><h3>Skills</h3><p>Choose skills that are relevant to the role. Be ready to discuss each one.</p></div><div className="guidance-box"><div className="guidance-icon"><Lightbulb size={17} /></div><div><b>Skills to consider for {career}</b><p>{tip.skills}</p><button className="suggest-button" onClick={() => update("skills", tip.skills)}>Use these suggestions <ArrowRight size={13} /></button></div></div><label className="field">Your skills<textarea rows={5} value={data.skills} onChange={(e) => update("skills", e.target.value)} placeholder="Separate skills with commas..." /></label><div className="field-hint"><span>Include tools, technical skills and relevant strengths.</span><span>{data.skills.split(",").filter((s) => s.trim()).length} skills</span></div></div>}
            </div>
            <div className="editor-footer"><span><Check size={14} /> Your work is saved in this session</span><button onClick={goToNextSection}>{currentSectionIndex === sections.length - 1 ? "Go to preview" : "Next section"} <ArrowRight size={15} /></button></div>
          </div>
          <div className="preview-column"><div className="preview-toolbar"><div><span className="live-dot" /> LIVE PREVIEW</div><div className="template-switch"><button className={template === "modern" ? "selected" : ""} onClick={() => setTemplate("modern")}>Modern</button><button className={template === "classic" ? "selected" : ""} onClick={() => setTemplate("classic")}>Classic</button></div></div>
            <div className={template === "modern" ? "resume-paper modern-template" : "resume-paper classic-template"} id="resume-preview">
              <div className="resume-header"><h1>{data.name || "Your Name"}</h1><h2>{(career === "Other" && customCareer.trim()) || data.title || "Professional Title"}</h2><p>{[data.email, data.phone, data.location, data.website].filter(Boolean).join("  ·  ")}</p></div>
              {data.summary && <section className="resume-block"><h3>Profile</h3><p>{data.summary}</p></section>}
              {data.experience.some((item) => item.role || item.company || item.details) && <section className="resume-block"><h3>Experience</h3>{data.experience.filter((item) => item.role || item.company || item.details).map((item, i) => <div className="resume-entry" key={i}><div className="resume-entry-head"><b>{item.role}</b><span>{item.dates}</span></div><div className="resume-company">{item.company}</div>{item.details && <p>{item.details}</p>}</div>)}</section>}
              {data.education.some((item) => item.degree || item.school) && <section className="resume-block"><h3>Education</h3>{data.education.filter((item) => item.degree || item.school).map((item, i) => <div className="resume-entry" key={i}><div className="resume-entry-head"><b>{item.degree}</b><span>{item.dates}</span></div><div className="resume-company">{item.school}</div></div>)}</section>}
              {data.skills && <section className="resume-block"><h3>Skills</h3><p>{data.skills.split(",").map((s) => s.trim()).filter(Boolean).join("  ·  ")}</p></section>}
            </div>
            <div className="download-actions"><button className="download-word" onClick={downloadDocx}><FileText size={16} /> Download Word <span>.docx</span></button><button className="download-pdf" onClick={downloadPdf}><Download size={16} /> Download PDF <span>.pdf</span></button></div>
            {notice && <div className="notice"><Check size={14} /> {notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={13} /></button></div>}
            <p className="privacy-note"><span className="privacy-lock">◇</span> Your resume stays in this browser session. Nothing is uploaded.</p>
          </div>
        </div>
      </section>

      <section className="guidance-section" id="guidance"><div className="guidance-visual"><div className="guidance-paper"><div className="guide-line wide" /><div className="guide-line" /><div className="guide-highlight"><Sparkles size={14} /> Your strengths, clearly told</div><div className="guide-line wide" /><div className="guide-line" /><div className="guide-line short" /><div className="guide-check"><Check size={15} /> Clear, relevant, authentic</div></div></div><div className="guidance-copy"><div className="eyebrow"><span className="eyebrow-line" /> MORE THAN A TEMPLATE</div><h2>Not sure what to write? <span>We’ll help you find the words.</span></h2><p>A good resume looks different in every field. Our career-specific prompts help you understand what employers look for and how to describe your own experience honestly.</p><ul><li><Check size={16} /> Examples tailored to your career path</li><li><Check size={16} /> Tips for students and career changers</li><li><Check size={16} /> Clear prompts for every resume section</li></ul><a href="#builder" className="text-button">Try the guided builder <ArrowRight size={15} /></a></div></section>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark"><FileText size={17} /></span><span>resume<span className="brand-accent">maker</span></span></a><span>Make your next move a confident one.</span><span>© 2025 ResumeMaker</span></footer>
    </main>
  );
}
