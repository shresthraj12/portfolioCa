import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa'
import AnimatedSection from '../components/AnimatedSection'

const projectsData = [
  {
    id: 4,
    title: 'Crop Yield Prediction & Analysis System',
    description: 'Worked on a crop yield prediction project where I analyzed agricultural datasets to understand the factors affecting crop production. Performed data cleaning and preprocessing to handle missing values and improve data quality. Applied machine learning techniques to build prediction models and studied relationships between different features and crop yield. Created visualizations such as heatmaps and graphs to clearly present patterns and insights for better understanding.',
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/shresthraj12/Crop-Yield-python-project',
    live: 'https://www.linkedin.com/feed/update/urn:li:activity:7316827974522007552/',
    category: 'Machine Learning',
    featured: true,
    emoji: '🌾',
  },
  {
    id: 1,
    title: 'Expense Tracker',
    description: 'Worked on an Expense Tracker project where I created a simple application using Python to manage daily expenses. I added features to add, view, update, and delete expense records, making it easy to track spending. I used JSON/file storage to save the data. I also used Git and GitHub to manage the project and track changes. In this project, I applied basic DevOps concepts by using a CI/CD pipeline to automatically check whether the code is working correctly or not whenever changes are made. This helped me understand how real-world development and deployment processes work together.',
    tags: ['Python', 'Git', 'GitHub', 'CI/CD', 'DevOps'],
    github: 'https://github.com/shresthraj12/expense-tracker',
    live: 'https://www.linkedin.com/feed/update/urn:li:activity:7410378076632711168/',
    category: 'DevOps',
    featured: true,
    emoji: '💰',
  },
  {
    id: 2,
    title: 'Crime Data Dashboard Power BI',
    description: 'Worked on a crime data dashboard project where I analyzed crime-related datasets to understand patterns and trends over time. Cleaned and organized the data to ensure accurate analysis and better insights. Used Power BI to create interactive visualizations such as charts and reports to highlight key observations and comparisons. The dashboard helps in understanding crime patterns more clearly and supports better analysis through simple and effective visuals.',
    tags: ['PowerBI', 'Excel', 'Data Visualization',],
    github: 'https://github.com/shresthraj12/crime-data-dashboard',
    live: 'https://www.linkedin.com/feed/update/urn:li:activity:7410378076632711168/',
    category: 'Data Analytics',
    featured: true,
    emoji: '📈',
  },



]

const categories = ['All', 'Data Analytics', 'Data Science', 'Machine Learning']

const tagColors = {
  React: '#61DAFB', 'Node.js': '#339933', MongoDB: '#47A248',
  Python: '#3776AB', 'Next.js': '#ffffff', GraphQL: '#E10098',
  Redux: '#764ABC', TensorFlow: '#FF6F00', Flask: '#ffffff',
  Pandas: '#150458', NumPy: '#013243', 'Scikit-learn': '#F7931E', Matplotlib: '#11557C', Seaborn: '#4C72B0',
  default: '#6366f1',
}

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? projectsData : projectsData.filter(p => p.category === filter)

  return (
    <section id="projects" className="section">
      <div className="container">
        <AnimatedSection>
          <div className="section-line">
            <span className="badge">03. Projects</span>
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">A curated selection of work I'm proud of</p>
        </AnimatedSection>

        {/* Filters */}
        <AnimatedSection style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 48 }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '8px 20px', borderRadius: 50,
                border: filter === cat ? '1px solid #6366f1' : '1px solid rgba(99,102,241,0.3)',
                background: filter === cat ? 'rgba(99,102,241,0.2)' : 'transparent',
                color: filter === cat ? '#6366f1' : '#94a3b8',
                fontSize: '0.85rem', fontWeight: 500, cursor: 'pointer',
                transition: 'all 0.25s', fontFamily: 'Fira Code, monospace',
              }}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Projects Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="glow-card"
              style={{ padding: 28, display: 'flex', flexDirection: 'column', position: 'relative' }}
            >
              {project.featured && (
                <div style={{
                  position: 'absolute', top: 16, right: 16,
                  background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
                  color: 'white', fontSize: '0.68rem', fontWeight: 700,
                  padding: '3px 10px', borderRadius: 50, textTransform: 'uppercase', letterSpacing: 1,
                }}>
                  ⭐ Featured
                </div>
              )}

              <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{project.emoji}</div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 10, color: '#f1f5f9' }}>
                {project.title}
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.7, flex: 1, marginBottom: 20 }}>
                {project.description}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '3px 10px',
                    background: `${tagColors[tag] || tagColors.default}15`,
                    border: `1px solid ${tagColors[tag] || tagColors.default}40`,
                    borderRadius: 6,
                    fontSize: '0.75rem',
                    color: tagColors[tag] || tagColors.default,
                    fontFamily: 'Fira Code, monospace',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <a href={project.github} target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  color: '#94a3b8', fontSize: '0.85rem', textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = '#6366f1'}
                  onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
                >
                  <FaGithub /> Code
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  color: '#94a3b8', fontSize: '0.85rem', textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = '#06b6d4'}
                  onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4, color: '#f59e0b', fontSize: '0.8rem' }}>
                  <FaStar /> {project.stars}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <AnimatedSection style={{ textAlign: 'center', marginTop: 48 }}>
          <a href="https://github.com/shresthraj12" target="_blank" rel="noopener noreferrer" className="btn-outline">
            <FaGithub /> View All Projects on GitHub
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
