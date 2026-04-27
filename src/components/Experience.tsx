import React from 'react'

interface ExperienceItem {
  title: string
  institution: string
  period: string
  location: string
  advisor?: string
  advisorUrl?: string
  topic: string
  logo: string
  logoAlt: string
}

const Experience: React.FC = () => {
  const experienceItems: ExperienceItem[] = [
    // {
    //   title: 'R&D Data Scientist',
    //   institution: 'Sandia National Laboratories',
    //   period: '5/2026 - current',
    //   location: 'Albuquerque, New Mexico',
    //   // advisor: 'Dr. Yasuhiro Hasegawa',
    //   // advisorUrl: 'https://science.jpl.nasa.gov/people/hasegawa/',
    //   topic: 'Data Science for Genesis Project (US Gov.)',
    //   logo: '/assets/Sandia_National_Laboratories_logo.svg.png',
    //   logoAlt: 'Sandia National Laboratories Logo'
    // },
    {
      title: 'Software Intern',
      institution: 'NASA - Jet Propulsion Laboratory',
      period: '05/2025 - 09/2025',
      location: 'Los Angeles, California',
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
      location: 'Pune, India',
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
      location: 'Pune, India',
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
              <p className="experience-period">{item.location}</p>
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