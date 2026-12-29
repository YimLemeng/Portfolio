import React, { useState } from 'react';
import { ExternalLink, CheckCircle2, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { Github } from '../Icons/Icons';
import { useLanguage } from '../../context/LanguageContext';
import styles from './ProjectCard.module.css';

export default function ProjectCard({
  id,
  title,
  description,
  features = [],
  tags = [],
  image,
  githubUrl,
  demoUrl,
}) {
  const { t, language } = useLanguage();
  const [showFeatures, setShowFeatures] = useState(false);
  const isFeatured = id === 'hr-payroll-system' || id === 'banking-system';

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img 
          src={image} 
          alt={title} 
          className={styles.image} 
          loading="lazy" 
          decoding="async" 
        />
        
        {isFeatured && (
          <div className={styles.featuredBadge}>
            <Sparkles size={11} className={styles.sparkleIcon} />
            <span>{language === 'km' ? 'គម្រោងស្នូល' : 'Featured'}</span>
          </div>
        )}

        <div className={styles.overlay}>
          <div className={styles.overlayLinks}>
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconLink}
                aria-label={`View ${title} source on GitHub`}
              >
                <Github size={18} />
              </a>
            )}
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconLink}
                aria-label={`View live demo of ${title}`}
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={showFeatures ? styles.descriptionExpanded : styles.description}>
          {description}
        </p>

        {features.length > 0 && (
          <div className={styles.featuresSection}>
            <button
              type="button"
              onClick={() => setShowFeatures((prev) => !prev)}
              className={styles.featuresToggle}
              aria-expanded={showFeatures}
            >
              <span className={styles.featuresTitle}>
                {t.projects.keyFeatures} ({features.length})
              </span>
              {showFeatures ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>

            {showFeatures && (
              <ul className={styles.featuresList}>
                {features.map((feature, idx) => (
                  <li key={idx} className={styles.featureItem}>
                    <CheckCircle2 size={14} className={styles.checkIcon} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className={styles.tagsContainer}>
          {tags.slice(0, showFeatures ? tags.length : 4).map((tag, index) => (
            <span key={index} className={styles.tag}>
              {tag}
            </span>
          ))}
          {!showFeatures && tags.length > 4 && (
            <button
              type="button"
              onClick={() => setShowFeatures(true)}
              className={`${styles.tag} ${styles.moreTag}`}
            >
              +{tags.length - 4}
            </button>
          )}
        </div>
        
        <div className={styles.actions}>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.actionBtnSecondary}
            >
              <Github size={14} /> <span>{t.projects.codeBtn}</span>
            </a>
          )}
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.actionBtnPrimary}
            >
              <span>{t.projects.demoBtn}</span>
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
