import React, { forwardRef } from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import { Github, Telegram } from '../Icons/Icons';
import profilePhoto from '../../assets/Meng.png';
import styles from './CVTemplate.module.css';

const CVTemplate = forwardRef(({ language = 'en', isPreview = false }, ref) => {
  const isKhmer = language === 'km';

  return (
    <div className={isPreview ? styles.cvPreviewWrapper : styles.cvWrapper}>
      <div ref={ref} className={`${styles.cvContainer} ${isKhmer ? styles.khmerFont : ''}`}>
        
        {/* ================= LEFT SIDEBAR ================= */}
        <aside className={styles.sidebar}>
          {/* Avatar with White Border & Oval Shape */}
          <div className={styles.avatarWrapper}>
            <div className={styles.avatarOval}>
              <img src={profilePhoto} alt="Yim Lemeng" className={styles.avatarImg} />
            </div>
          </div>

          {/* Contact Section */}
          <div className={styles.sideSection}>
            <h3 className={styles.sideTitle}>{isKhmer ? 'ទំនាក់ទំនង' : 'CONTACT'}</h3>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <span className={styles.iconBox}><Phone size={13} /></span>
                <a href="tel:+85569232123" className={styles.contactLink}>+855 (69) 232-123</a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.iconBox}><Telegram size={13} /></span>
                <a
                  href="https://t.me/YIM_LEMENG"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.contactLink}
                >
                  t.me/YIM_LEMENG
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.iconBox}><Mail size={13} /></span>
                <a href="mailto:yimlemeng.ym@gmail.com" className={`${styles.contactLink} ${styles.emailText}`}>yimlemeng.ym@gmail.com</a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.iconBox}><Github size={13} /></span>
                <a
                  href="https://github.com/YimLemeng"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.contactLink}
                >
                  github.com/YimLemeng
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.iconBox}><Globe size={13} /></span>
                <a
                  href="https://yimlemeng-portfolio.yimlemeng.workers.dev"
                  target="_blank"
                  rel="noreferrer"
                  className={`${styles.contactLink} ${styles.portfolioText}`}
                >
                  yimlemeng-portfolio.<br />yimlemeng.workers.dev
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.iconBox}><MapPin size={13} /></span>
                <span>{isKhmer ? 'រាជធានីភ្នំពេញ, កម្ពុជា' : 'Phnom Penh, Cambodia'}</span>
              </li>
            </ul>
          </div>

          {/* Personal Information Section */}
          <div className={styles.sideSection}>
            <h3 className={styles.sideTitle}>{isKhmer ? 'ព័ត៌មានផ្ទាល់ខ្លួន' : 'PERSONAL DETAILS'}</h3>
            <div className={styles.personalList}>
              <div className={styles.personalRow}>
                <span className={styles.personalLabel}>{isKhmer ? 'ភេទ' : 'Sex'}:</span>
                <span className={styles.personalValue}>{isKhmer ? 'ប្រុស' : 'Male'}</span>
              </div>
              <div className={styles.personalRow}>
                <span className={styles.personalLabel}>{isKhmer ? 'ថ្ងៃកំណើត' : 'Date of Birth'}:</span>
                <span className={styles.personalValue}>12-05-2000</span>
              </div>
              <div className={styles.personalRow}>
                <span className={styles.personalLabel}>{isKhmer ? 'សញ្ជាតិ' : 'Nationality'}:</span>
                <span className={styles.personalValue}>{isKhmer ? 'កម្ពុជា' : 'Cambodian'}</span>
              </div>
              <div className={styles.personalPlace}>
                <span className={styles.personalLabel}>{isKhmer ? 'ទីកន្លែងកំណើត' : 'Place of Birth'}:</span>
                <span className={styles.personalPlaceVal}>
                  {isKhmer ? 'ក្រុងបាត់ដំបង ខេត្តបាត់ដំបង' : 'Battambang City, Battambang Province'}
                </span>
              </div>
            </div>
          </div>

          {/* Languages Section */}
          <div className={styles.sideSection}>
            <h3 className={styles.sideTitle}>{isKhmer ? 'ភាសា' : 'LANGUAGES'}</h3>
            <div className={styles.langItem}>
              <div className={styles.langHeader}>
                <span>{isKhmer ? 'ភាសាខ្មែរ' : 'Khmer (Native)'}</span>
                <span className={styles.langLevel}>100%</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: '100%' }} />
              </div>
            </div>
            <div className={styles.langItem}>
              <div className={styles.langHeader}>
                <span>{isKhmer ? 'ភាសាអង់គ្លេស' : 'English (Working)'}</span>
                <span className={styles.langLevel}>70%</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: '70%' }} />
              </div>
            </div>
          </div>

          {/* Technical Skills Section */}
          <div className={styles.sideSection}>
            <h3 className={styles.sideTitle}>{isKhmer ? 'ជំនាញបច្ចេកទេស' : 'TECHNICAL SKILLS'}</h3>
            <div className={styles.skillGroup}>
              <h4 className={styles.skillLabel}>Backend</h4>
              <p className={styles.skillDesc}>Java, Spring Boot, Spring Security, JWT, REST APIs, OOP</p>
            </div>
            <div className={styles.skillGroup}>
              <h4 className={styles.skillLabel}>Desktop</h4>
              <p className={styles.skillDesc}>C#, .NET Windows Forms, ADO.NET</p>
            </div>
            <div className={styles.skillGroup}>
              <h4 className={styles.skillLabel}>Database</h4>
              <p className={styles.skillDesc}>PostgreSQL, SQL Server, Flyway</p>
            </div>
            <div className={styles.skillGroup}>
              <h4 className={styles.skillLabel}>Tools</h4>
              <p className={styles.skillDesc}>Git, GitHub, VS Code, IntelliJ IDEA</p>
            </div>
          </div>

          {/* Key Strengths */}
          <div className={styles.sideSection}>
            <h3 className={styles.sideTitle}>{isKhmer ? 'ចំណុចខ្លាំង' : 'KEY STRENGTHS'}</h3>
            <ul className={styles.sideBullets}>
              <li>Clean Code & Layered Architecture</li>
              <li>Problem Solving & Algorithmic Logic</li>
              <li>Team Collaboration & Reliability</li>
              <li>Fast Learner & Adaptability</li>
            </ul>
          </div>
        </aside>

        {/* ================= RIGHT MAIN CONTENT ================= */}
        <main className={styles.mainContent}>
          
          {/* Header */}
          <header className={styles.header}>
            <h1 className={styles.name}>{isKhmer ? 'យឹម លីម៉េង' : 'YIM LEMENG'}</h1>
            <h2 className={styles.jobTitle}>
              Software Developer Internship
            </h2>
            <p className={styles.summaryText}>
              {isKhmer
                ? 'និស្សិតឆ្នាំទី ៣(ឆមាសទី ២) ផ្នែក IT ដែលមានចំណង់ចំណូលចិត្តខ្ពស់លើការអភិវឌ្ឍ Backend និង Desktop Applications។ មានមូលដ្ឋានគ្រឹះលើ Java (Spring Boot) និង C# (.NET WinForms) ជាមួយបទពិសោធន៍ជាក់ស្តែងក្នុងការរចនា Database (SQL Server, PostgreSQL) និង RESTful APIs។ ត្រៀមខ្លួនជាស្រេចក្នុងការចូលរួមចំណែកបង្កើត Software ប្រកបដោយគុណភាពខ្ពស់។'
                : 'Dedicated third-year (semester 2) IT student specializing in Backend and Desktop Application Development. Practical foundation in Java (Spring Boot), C# (.NET WinForms), and relational databases (SQL Server, PostgreSQL). Passionate about building clean, well-architected software solutions and eager to contribute to innovative engineering teams.'}
            </p>
          </header>

          {/* Timeline Wrapper with Continuous Left Axis Line */}
          <div className={styles.timelineBody}>
            <div className={styles.verticalTrack} />

            {/* ===== EDUCATION ===== */}
            <div className={styles.timelineSection}>
              <div className={styles.sectionHeaderRow}>
                <div className={styles.sectionDot} />
                <h3 className={styles.sectionHeading}>{isKhmer ? 'ការអប់រំ និងបណ្តុះបណ្តាល' : 'EDUCATION'}</h3>
              </div>

              <div className={styles.entryBlock}>
                <div className={styles.entryDot} />
                <div className={styles.entryContent}>
                  <div className={styles.entryTopRow}>
                    <h4 className={styles.entryRole}>
                      {isKhmer ? 'បរិញ្ញាបត្រ វិទ្យាសាស្ត្រព័ត៌មានវិទ្យា (IT) — ឆ្នាំទី ៣(ឆមាសទី ២)' : 'Bachelor of Science in Information Technology (Year 3 Semester 2)'}
                    </h4>
                    <span className={styles.entryDate}>2024 – Present</span>
                  </div>
                  <p className={styles.entrySub}>
                    {isKhmer ? 'សាកលវិទ្យាល័យ បៀលប្រាយ (BBU) — រាជធានីភ្នំពេញ' : 'Build Bright University — Phnom Penh, Cambodia'}
                  </p>
                  <ul className={styles.bulletList}>
                    <li>
                      {isKhmer
                        ? 'ផ្តោតលើ Software Engineering, Database Systems, Object-Oriented Programming (OOP) និង Web Services។'
                        : 'Core coursework: Software Engineering, Database Management Systems, Object-Oriented Programming, and Web APIs.'}
                    </li>
                  </ul>
                </div>
              </div>

              <div className={styles.entryBlock}>
                <div className={styles.entryDot} />
                <div className={styles.entryContent}>
                  <div className={styles.entryTopRow}>
                    <h4 className={styles.entryRole}>
                      {isKhmer ? 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប)' : 'High School Diploma (BacII)'}
                    </h4>
                    <span className={styles.entryDate}>2015 – 2018</span>
                  </div>
                  <p className={styles.entrySub}>
                    {isKhmer ? 'វិទ្យាល័យ ព្រះមុនីវង្ស — ខេត្តបាត់ដំបង' : 'Preah Monivong High School — Battambang, Cambodia'}
                  </p>
                  <ul className={styles.bulletList}>
                    <li>
                      {isKhmer
                        ? 'បានបញ្ចប់ការប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិថ្នាក់ជាតិ (បាក់ឌុប) ផ្នែកវិទ្យាសាស្ត្រពិត។'
                        : 'Graduated with National High School Examination Certification (BacII) in Science.'}
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* ===== FEATURED PROJECTS ===== */}
            <div className={styles.timelineSection}>
              <div className={styles.sectionHeaderRow}>
                <div className={styles.sectionDot} />
                <h3 className={styles.sectionHeading}>{isKhmer ? 'គម្រោងស្នាដៃសំខាន់ៗ' : 'FEATURED PROJECTS'}</h3>
              </div>

              {/* Project 1: HR & Payroll System */}
              <div className={styles.entryBlock}>
                <div className={styles.entryDot} />
                <div className={styles.entryContent}>
                  <div className={styles.entryTopRow}>
                    <div className={styles.projectHeaderLeft}>
                      <h4 className={styles.entryRole}>
                        <a
                          href="https://hr-payroll.yimlemeng.workers.dev/"
                          target="_blank"
                          rel="noreferrer"
                          className={styles.projectTitleLink}
                        >
                          HR & Payroll System
                        </a>
                      </h4>
                      <span className={styles.projectMetaLinks}>
                        <a
                          href="https://hr-payroll.yimlemeng.workers.dev/"
                          target="_blank"
                          rel="noreferrer"
                          className={styles.projectMicroLink}
                        >
                          Live Demo <ExternalLink size={8} />
                        </a>
                        <span className={styles.linkSep}>•</span>
                        <a
                          href="https://github.com/YimLemeng/HR-payroll-system"
                          target="_blank"
                          rel="noreferrer"
                          className={styles.projectMicroLink}
                        >
                          GitHub <ExternalLink size={8} />
                        </a>
                      </span>
                    </div>
                    <span className={styles.techBadge}>Spring Boot | PostgreSQL</span>
                  </div>
                  <p className={styles.entrySub}>
                    {isKhmer ? 'ប្រព័ន្ធគ្រប់គ្រងបុគ្គលិក និងបើកប្រាក់បៀវត្សរ៍ HR & Payroll System' : 'Web-Based HR, Attendance & Payroll System'}
                  </p>
                  <ul className={styles.bulletList}>
                    <li>
                      {isKhmer 
                        ? 'បង្កើតប្រព័ន្ធ HR & Payroll ជាមួយ JWT/Redis, តាមដានវត្តមាន, អនុម័តច្បាប់ឈប់សម្រាក, គណនាប្រាក់បៀវត្សរ៍ស្វ័យប្រវត្តិ (BigDecimal) និង PostgreSQL។'
                        : 'Engineered web-based HR portal with RBAC (JWT/Redis), attendance logs, leave approvals, automated BigDecimal payroll engine, and PostgreSQL.'}
                    </li>
                  </ul>
                </div>
              </div>

              {/* Project 2: Banking System */}
              <div className={styles.entryBlock}>
                <div className={styles.entryDot} />
                <div className={styles.entryContent}>
                  <div className={styles.entryTopRow}>
                    <div className={styles.projectHeaderLeft}>
                      <h4 className={styles.entryRole}>
                        <a
                          href="https://banking-system.yimlemeng.workers.dev"
                          target="_blank"
                          rel="noreferrer"
                          className={styles.projectTitleLink}
                        >
                          Banking System
                        </a>
                      </h4>
                      <span className={styles.projectMetaLinks}>
                        <a
                          href="https://banking-system.yimlemeng.workers.dev"
                          target="_blank"
                          rel="noreferrer"
                          className={styles.projectMicroLink}
                        >
                          Live Demo <ExternalLink size={8} />
                        </a>
                        <span className={styles.linkSep}>•</span>
                        <a
                          href="https://github.com/YimLemeng/Banking-system"
                          target="_blank"
                          rel="noreferrer"
                          className={styles.projectMicroLink}
                        >
                          GitHub <ExternalLink size={8} />
                        </a>
                      </span>
                    </div>
                    <span className={styles.techBadge}>Spring Boot | PostgreSQL</span>
                  </div>
                  <p className={styles.entrySub}>
                    {isKhmer ? 'ប្រព័ន្ធគ្រប់គ្រងធនាគារ Core Banking Web Application' : 'Core Banking Web Application'}
                  </p>
                  <ul className={styles.bulletList}>
                    <li>
                      {isKhmer 
                        ? 'បង្កើតប្រព័ន្ធ Core Banking ជាមួយ JWT, Spring Security, ប្រតិបត្តិការផ្ទេរ/ដក/ដាក់ប្រាក់ Real-time, PostgreSQL និង Flyway។'
                        : 'Architected core banking backend with role-based security (JWT), real-time transaction processing, PostgreSQL, and Flyway.'}
                    </li>
                  </ul>
                </div>
              </div>

              {/* Project 3: School Management System */}
              <div className={styles.entryBlock}>
                <div className={styles.entryDot} />
                <div className={styles.entryContent}>
                  <div className={styles.entryTopRow}>
                    <div className={styles.projectHeaderLeft}>
                      <h4 className={styles.entryRole}>
                        <a
                          href="https://school-management-system-web.yimlemeng.workers.dev"
                          target="_blank"
                          rel="noreferrer"
                          className={styles.projectTitleLink}
                        >
                          School Management System
                        </a>
                      </h4>
                      <span className={styles.projectMetaLinks}>
                        <a
                          href="https://school-management-system-web.yimlemeng.workers.dev"
                          target="_blank"
                          rel="noreferrer"
                          className={styles.projectMicroLink}
                        >
                          Live Demo <ExternalLink size={8} />
                        </a>
                        <span className={styles.linkSep}>•</span>
                        <a
                          href="https://github.com/YimLemeng/School-management-system"
                          target="_blank"
                          rel="noreferrer"
                          className={styles.projectMicroLink}
                        >
                          GitHub <ExternalLink size={8} />
                        </a>
                      </span>
                    </div>
                    <span className={styles.techBadge}>Spring Boot | PostgreSQL</span>
                  </div>
                  <p className={styles.entrySub}>
                    {isKhmer ? 'ប្រព័ន្ធគ្រប់គ្រងសាលារៀន Web Management System' : 'Web-Based Academic Management System'}
                  </p>
                  <ul className={styles.bulletList}>
                    <li>
                      {isKhmer 
                        ? 'បង្កើតប្រព័ន្ធគ្រប់គ្រងសាលារៀនជាមួយ JWT, Spring Security, ការចុះឈ្មោះចូលរៀន, PostgreSQL និង Flyway។'
                        : 'Developed academic backend portal with role-based access control (JWT/Spring Security), course enrollments, PostgreSQL, and Flyway.'}
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* ===== WORK EXPERIENCE ===== */}
            <div className={styles.timelineSection}>
              <div className={styles.sectionHeaderRow}>
                <div className={styles.sectionDot} />
                <h3 className={styles.sectionHeading}>{isKhmer ? 'បទពិសោធន៍ការងារ' : 'WORK EXPERIENCE'}</h3>
              </div>

              <div className={styles.entryBlock}>
                <div className={styles.entryDot} />
                <div className={styles.entryContent}>
                  <div className={styles.entryTopRow}>
                    <h4 className={styles.entryRole}>{isKhmer ? 'អ្នកបើកបររថយន្ត (Driver)' : 'Driver'}</h4>
                    <span className={styles.entryDate}>2023 – 2024</span>
                  </div>
                  <p className={styles.entrySub}>Nham 24 — Phnom Penh, Cambodia</p>
                  <ul className={styles.bulletList}>
                    <li>
                      {isKhmer
                        ? 'ផ្តល់សេវាកម្មបើកបររថយន្តប្រកបដោយសុវត្ថិភាពខ្ពស់ គោរពច្បាប់ចរាចរណ៍យ៉ាងម៉ឺងម៉ាត់ និងធានាការធ្វើដំណើរទាន់ពេលវេលា។'
                        : 'Provided safe and punctual driving services, strictly adhering to traffic safety regulations and schedules.'}
                    </li>
                    <li>
                      {isKhmer
                        ? 'ប្រើប្រាស់ប្រព័ន្ធផែនទីឌីជីថល (GPS Navigation) ដើម្បីរៀបចំផ្លូវធ្វើដំណើរបានរហ័ស ថែទាំយានយន្ត និងប្រាស្រ័យទាក់ទងល្អជាមួយអតិថិជន។'
                        : 'Leveraged GPS navigation tools to optimize travel routes across Phnom Penh, maintained vehicle condition, and ensured high customer satisfaction.'}
                    </li>
                  </ul>
                </div>
              </div>

              <div className={styles.entryBlock}>
                <div className={styles.entryDot} />
                <div className={styles.entryContent}>
                  <div className={styles.entryTopRow}>
                    <h4 className={styles.entryRole}>{isKhmer ? 'បុគ្គលិកដឹកជញ្ជូនកញ្ចប់ទំនិញ (Delivery)' : 'Delivery Driver'}</h4>
                    <span className={styles.entryDate}>2020 – 2023</span>
                  </div>
                  <p className={styles.entrySub}>J&T Express — Phnom Penh, Cambodia</p>
                  <ul className={styles.bulletList}>
                    <li>
                      {isKhmer
                        ? 'គ្រប់គ្រងការបែងចែកកញ្ចប់ទំនិញប្រចាំថ្ងៃ និងចែកចាយតាមតំបន់ទទួលខុសត្រូវដោយគ្មានការបាត់បង់ ឬខូចខាត។'
                        : 'Managed daily parcel sorting, route distribution, and safe door-to-door delivery across assigned districts.'}
                    </li>
                    <li>
                      {isKhmer
                        ? 'ទូទាត់ប្រាក់ និងបញ្ជីទំនិញ COD (Cash on Delivery) ប្រកបដោយភាពត្រឹមត្រូវ ១០០% ជាមួយផ្នែកគណនេយ្យ។'
                        : 'Processed cash-on-delivery (COD) collections with 100% financial accuracy and strict audit compliance.'}
                    </li>
                  </ul>
                </div>
              </div>

              <div className={styles.entryBlock}>
                <div className={styles.entryDot} />
                <div className={styles.entryContent}>
                  <div className={styles.entryTopRow}>
                    <h4 className={styles.entryRole}>{isKhmer ? 'បុគ្គលិកទទួលភ្ញៀវសណ្ឋាគារ (Receptionist)' : 'Front Desk Receptionist'}</h4>
                    <span className={styles.entryDate}>2019 – 2020</span>
                  </div>
                  <p className={styles.entrySub}>Jasmine Hotel — Phnom Penh, Cambodia</p>
                  <ul className={styles.bulletList}>
                    <li>
                      {isKhmer
                        ? 'ទទួលស្វាគមន៍ភ្ញៀវជាតិ និងអន្តរជាតិ រៀបចំការចុះឈ្មោះ Check-in/Check-out និងដោះស្រាយសំណូមពរភ្ញៀវ។'
                        : 'Welcomed local and international guests, executed seamless check-ins/check-outs, and resolved guest requests.'}
                    </li>
                    <li>
                      {isKhmer
                        ? 'គ្រប់គ្រងកាលវិភាគបន្ទប់ និងសហការជាមួយផ្នែកពាក់ព័ន្ធដើម្បីធានាសេវាកម្មប្រកបដោយស្តង់ដារ។'
                        : 'Maintained room reservation schedules and collaborated with housekeeping and operations teams.'}
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
});

export default CVTemplate;
