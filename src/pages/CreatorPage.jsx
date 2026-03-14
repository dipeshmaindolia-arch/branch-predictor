import { AlertTriangle, ExternalLink, Instagram, ShieldAlert, GraduationCap, Clock, Youtube, MessageCircle } from 'lucide-react';
import './CreatorPage.css';

const CreatorPage = () => {
  return (
    <div className="creator-page container padding-y-lg animate-fade-in-up">
      <div className="creator-header text-center">
        <h2>Mentorship</h2>
        <p className="subtitle">Pantnagar University Senior • GBPUAT Guidance | Admissions • Branch Selection • Hostel Life • Placements • Honest Campus Insights</p>
      </div>

      <section className="mentorship-container">
        {/* Warning Header */}
        <div className="warning-banner">
          <ShieldAlert size={28} className="warning-icon-large pulse-animation" />
          <h2>Before You Choose Pantnagar University&hellip; Read This First</h2>
          <div className="urgent-line">
            <AlertTriangle size={18} />
            <p>Choosing a college based only on cutoffs can be a costly mistake. Know the reality before you lock Pantnagar in your counseling.</p>
          </div>
        </div>

        {/* Hook Message */}
        <div className="hook-message glass-panel-dark animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <p className="lead-text">
            Every year, hundreds of students choose Pantnagar University (GBPUAT) based <strong>only on cutoff ranks, YouTube videos, and assumptions.</strong>
          </p>
          <p>
            But after joining, many realize that the reality of branches, placements, opportunities, and campus life is different from what they expected.
          </p>
          <p className="highlight-text">
            Some students wish someone had told them the actual truth before they locked their choice.
          </p>
          
          <div className="problem-statement">
            <h4>The problem is&hellip;</h4>
            <p>
              Certain things about College of Technology Pantnagar <strong>cannot be openly discussed on public platforms.</strong>
            </p>
            <p className="italic">If you understand what that means, you already know why.</p>
            <p className="consequence">
              <Clock size={16} className="inline-icon" />
              Choosing the wrong college or branch can affect your next 4 years, your career direction, and your opportunities.
            </p>
            <p className="solution-text">
              Before making your final decision, it's better to hear from someone currently studying inside the campus.
            </p>
          </div>
        </div>

        {/* Profile and Cards Layout */}
        <div className="mentorship-grid">
          
          {/* Detailed Profile Highlight */}
          <div className="profile-card glass-panel-dark animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="profile-header">
              <div className="profile-avatar">
                <span className="avatar-initials">DM</span>
              </div>
              <div>
                <h3 className="profile-name">Dipesh Maindolia</h3>
                <p className="profile-title">
                  <GraduationCap size={14} className="inline-icon" />
                  Final Year IT Student at COT, Pantnagar
                </p>
              </div>
            </div>
            
            <div className="profile-body">
              <p className="extended-bio">
                Hi, I'm a final year student at Pantnagar University (GBPUAT), currently pursuing B.Tech in Information Technology. 
                I've spent years understanding the real campus life here — academics, placements, hostel culture, societies, and the challenges students face.
              </p>
              <br />
              <p className="extended-bio">
                If you are planning to join Pantnagar, I can help you with honest guidance about admissions, branch selection, campus life, and career opportunities. 
                I'll share both the positives and the realities so you can make an informed decision before joining.
              </p>
              <br />
              <p className="extended-bio highlight"><strong>Feel free to ask anything — no filters, just real experiences.</strong></p>
            </div>
          </div>

          {/* CTA Actions */}
          <div className="action-cards-container custom-scrollbar">
            
            <a 
              href="https://topmate.io/dipeshmaindolia" 
              target="_blank" 
              rel="noopener noreferrer"
              className="action-card topmate-card glass-panel-dark animate-fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="card-badge">1-to-1 Session</div>
              <h4>Talk Before You Decide</h4>
              <p>Get honest guidance about Pantnagar before locking your counseling choice.</p>
              <div className="btn btn-warning">
                Book a Session
                <ExternalLink size={16} className="btn-icon" />
              </div>
            </a>

            <a 
              href="https://chat.whatsapp.com/Ly5p9Kouo8zHyz3lVqgatq" 
              target="_blank" 
              rel="noopener noreferrer"
              className="action-card whatsapp-card glass-panel-dark animate-fade-in-up"
              style={{ animationDelay: '0.35s' }}
            >
              <div className="card-badge whatsapp-badge">Community</div>
              <h4>Counseling Group</h4>
              <p>Join our active WhatsApp community for realtime counseling updates and doubts.</p>
              <div className="btn btn-whatsapp">
                <MessageCircle size={18} className="btn-icon-left" />
                Join WhatsApp
                <ExternalLink size={16} className="btn-icon" />
              </div>
            </a>

            <a 
              href="https://www.youtube.com/@dipeshmaindolia" 
              target="_blank" 
              rel="noopener noreferrer"
              className="action-card youtube-card glass-panel-dark animate-fade-in-up"
              style={{ animationDelay: '0.4s' }}
            >
              <div className="card-badge youtube-badge">Video</div>
              <h4>Watch Campus Tours</h4>
              <p>Detailed vlogs covering hostels, fests, and deep-dive college reviews.</p>
              <div className="btn btn-youtube">
                <Youtube size={18} className="btn-icon-left" />
                Subscribe on YouTube
                <ExternalLink size={16} className="btn-icon" />
              </div>
            </a>

            <a 
              href="https://www.instagram.com/dipesh.maindolia/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="action-card insta-card glass-panel-dark animate-fade-in-up"
              style={{ animationDelay: '0.45s' }}
            >
              <div className="card-badge insta-badge">Social</div>
              <h4>Follow for Real Insights</h4>
              <p>See the actual campus life, experiences, and insights.</p>
              <div className="btn btn-insta">
                <Instagram size={18} className="btn-icon-left" />
                Follow on Instagram
                <ExternalLink size={16} className="btn-icon" />
              </div>
            </a>
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default CreatorPage;
