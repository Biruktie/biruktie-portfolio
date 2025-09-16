import React from 'react';
import './SkillsSection.css';

const skills = [
  { name: 'React', icon: '⚛️' },
  { name: 'JavaScript', icon: '🟨' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'Tailwind CSS', icon: '🌬️' },
  { name: 'Firebase', icon: '🔥' },
  { name: 'UI/UX', icon: '🎨' },
  { name: 'APIs', icon: '🔗' },
];

const SkillsSection: React.FC = () => {
  return (
    <section className="skills">
      <h2 className="skills-title">Skills & Tools</h2>
      <div className="skills-list">
        {skills.map((skill) => (
          <div className="skill-item" key={skill.name}>
            <span className="skill-icon">{skill.icon}</span>
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
