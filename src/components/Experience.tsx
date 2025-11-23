import React from 'react'

interface ExperienceItem {
  title: string
  institution: string
  period: string
  advisor?: string
  advisorUrl?: string
  topic: string
  logo: string
  logoAlt: string
}

const Experience: React.FC = () => {
  const experienceItems: ExperienceItem[] = [
    {
      title: 'Software Intern',
      institution: 'NASA - Jet Propulsion Laboratory',
      period: '05/2025 - 09/2025',
      advisor: 'Dr. Yasuhiro Hasegawa',
      advisorUrl: 'https://science.jpl.nasa.gov/people/hasegawa/',
      topic: 'Exoplanet Formation Simulations',
      logo: '/assets/NASAJPL.webp',
      logoAlt: 'NASA JPL Logo'
    },
    {
      title: 'Research & Project Intern',
      institution: 'L3Cube Labs - (PICT Linux User group) ',
      period: '08/2023 - 08/2024',
      advisor: 'Raviraj Joshi',
      advisorUrl: 'https://www.linkedin.com/in/ravirajoshi/',
      topic: 'Indic NLP - Finetuning LLMs for low-resource languages',
      logo: '/assets/pict.png',
      logoAlt: 'PICT Logo'
    },
    {
      title: 'Software Intern',
      institution: 'Periwinkle Technologies Pvt. Ltd.',
      period: '01/2023 - 06/2023',
      topic: 'ML models for scratch detection',
      logo: '/assets/periwinkle.png',
      logoAlt: 'Periwinkle Logo'
    }
  ]

  return (
    <div className="card">
      <h2 className="section-title">Experience</h2>
      <div className="section-divider"></div>
      
      <div>
        {experienceItems.map((item, index) => (
          <div key={index} className="experience-item">
            <div className="experience-content">
              <h3 className="experience-title">
                {item.title}
              </h3>
              <p className='experience-period'>{item.institution}</p>
              <p className="experience-period">{item.period}</p>
              {item.advisor && item.advisor.trim() !== "" && (
                <p className="education-extra-details">
                  Advisor:{' '}
                  {item.advisorUrl ? (
                    <a 
                      href={item.advisorUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{fontSize:"0.875rem"}}
                    >
                      {item.advisor}
                    </a>
                  ) : (
                    item.advisor
                  )}
                </p>
              )}
              {/* <p className="experience-details">
                Topic: {item.topic}
              </p> */}
            </div>
            <img 
              src={item.logo} 
              alt={item.logoAlt} 
              className="institution-logo"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience 