import { MapPin, Users, Building, GraduationCap, Briefcase, BookOpen } from 'lucide-react';
import './CollegeInfo.css';

const INFO_CARDS = [
  {
    icon: <MapPin size={24} />,
    title: 'Pantnagar Campus',
    description: 'Located in the foothills of Himalayas, offering a lush 12,661-acre campus.'
  },
  {
    icon: <Users size={24} />,
    title: 'Rich Legacy',
    description: 'Established in 1966, COT is one of the oldest and most prestigious engineering colleges in Uttarakhand.'
  },
  {
    icon: <Building size={24} />,
    title: 'State of Art Labs',
    description: 'Well-equipped laboratories and central workshops supporting practical engineering education.'
  },
  {
    icon: <GraduationCap size={24} />,
    title: 'Alumni Network',
    description: 'Strong alumni base placed in top MNCs, government sectors, and higher education worldwide.'
  },
  {
    icon: <Briefcase size={24} />,
    title: 'Excellent Placements',
    description: 'Consistent placement records with top recruiters including TCS, Infosys, Reliance, and more.'
  },
  {
    icon: <BookOpen size={24} />,
    title: 'Research Culture',
    description: 'Encouraging technical innovation with active student chapters, tech clubs, and national level fests.'
  }
];

const CollegeInfo = () => {
  return (
    <section className="college-info-section container padding-y-lg">
      <div className="section-header text-center animate-fade-in-up">
        <h2>About College of Technology, GBPUAT</h2>
        <p>A premier institute shaping engineering careers</p>
      </div>

      <div className="info-grid">
        {INFO_CARDS.map((card, index) => (
          <div 
            key={index} 
            className="info-card glass-panel animate-fade-in-up" 
            style={{ animationDelay: `${0.1 * index}s` }}
          >
            <div className="card-icon-wrapper">
              {card.icon}
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
      
      {/* Placement Highlight Banner */}
      <div className="placement-banner glass-panel animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <div className="banner-content">
          <h3>Top Recruiters</h3>
          <div className="recruiter-tags">
            <span className="tag">TCS</span>
            <span className="tag">Infosys</span>
            <span className="tag">Cognizant</span>
            <span className="tag">Wipro</span>
            <span className="tag">Reliance</span>
            <span className="tag">L&T</span>
            <span className="tag">Tata Motors</span>
            <span className="tag">Hero</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollegeInfo;
