import React from 'react';
import { Code, BookOpen, Brain, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import styles from './About.module.css';

const VALUE_ICONS = [Code, BookOpen, Brain, Users];

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className={`${styles.about} section-padding`}>
      <div className="container">
        <SectionHeader title={t.about.title} subtitle={t.about.subtitle} />

        <div className={styles.bentoLayout}>
          {/* Top Row: Two Balanced Bento Cards */}
          <div className={styles.storyRow}>
            <div className={`${styles.storyCard} ${styles.storyWide}`}>
              <h3 className={styles.subHeading}>{t.about.whoIAm}</h3>
              <p className={styles.paragraph}>{t.about.paragraph1}</p>
              <p className={styles.paragraph}>{t.about.paragraph2}</p>
            </div>

            <div className={styles.storyCard}>
              <h3 className={styles.subHeading}>{t.about.careerObjective}</h3>
              <p className={styles.paragraph}>{t.about.objectiveParagraph}</p>
            </div>
          </div>

          {/* Bottom Row: 4-Column Core Values Strip */}
          <div className={styles.valuesRow}>
            {t.about.values.map((val, idx) => {
              const Icon = VALUE_ICONS[idx] || Code;
              return (
                <div key={idx} className={styles.valueCard}>
                  <div className={styles.iconContainer}>
                    <Icon size={18} />
                  </div>
                  <h4 className={styles.valueTitle}>{val.title}</h4>
                  <p className={styles.valueDesc}>{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
