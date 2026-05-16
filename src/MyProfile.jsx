import React from 'react';

const MyProfile = () => {
  return (
    <section className="page profile-page">
      <article className="card spotlight-card">
        <p className="section-kicker">Profile</p>
        <h1>AI/ML Engineer</h1>
        <p>
          AI/ML Engineer and Computer Science graduate with expertise in Python, Machine Learning,
          Deep Learning, Data Structures, SQL, and full-stack web development. I build practical
          applications that combine intelligent models with polished user experiences.
        </p>
      </article>

      <div className="stacked-cards two-column">
        <article className="card">
          <h2>Contact</h2>
          <ul className="info-list">
            <li>Name: <strong>M. Srichaithanya</strong></li>
            <li>Phone: <strong>+91 84990 94128</strong></li>
            <li>Email: <strong>maddisrichaithanya@gmail.com</strong></li>
            <li>
              GitHub: <a href="https://github.com/SriChaithanya-ai" target="_blank" rel="noreferrer">SriChaithanya-ai</a>
            </li>
            <li>
              LinkedIn: <a href="https://www.linkedin.com/in/srichaithanya-maddi-7aa17b28a" target="_blank" rel="noreferrer">Sri Chaithanya Maddi</a>
            </li>
          </ul>
        </article>

        <article className="card">
          <h2>Core Skills</h2>
          <ul className="tag-list">
            <li>Python</li>
            <li>PyTorch</li>
            <li>Machine Learning</li>
            <li>Deep Learning</li>
            <li>SQL</li>
            <li>ReactJS</li>
            <li>Streamlit</li>
            <li>Data Structures</li>
          </ul>
        </article>
      </div>

      <article className="card">
        <h2>Professional Summary</h2>
        <p>
          Quick learner with strong problem-solving and analytical capabilities. I deliver innovative,
          business-focused solutions by combining AI models, frontend development, and responsive design.
        </p>
      </article>
    </section>
  );
};

export default MyProfile;
