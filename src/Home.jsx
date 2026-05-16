import React from 'react';

const profileImage = '/Screenshot (136).png';

const Home = () => {
  return (
    <section className="page home-page">
      <div className="home-card">
        <img className="profile-photo" src={profileImage} alt="Profile" />
        <div className="home-copy">
          <p className="section-kicker">AI/ML Engineer</p>
          <h1>Hi, I'm M. Srichaithanya</h1>
          <p className="hero-text">
            Computer Science graduate building intelligent systems and modern web applications with React,
            PyTorch, Streamlit, and AI-powered workflows.
          </p>

          <div className="hero-badges">
            <span>PyTorch</span>
            <span>Streamlit</span>
            <span>ReactJS</span>
            <span>Machine Learning</span>
            <span>Data Structures</span>
          </div>

          <div className="hero-actions">
            <a className="button primary" href="#/projects">View Projects</a>
            <a className="button secondary" href="#/profile">About Me</a>
          </div>
        </div>
      </div>

      <div className="home-highlights">
        <article className="stat-card">
          <h3>Face Forgery Detection</h3>
          <p>Built a model-driven interface to detect real and fake faces using computer vision.</p>
        </article>
        <article className="stat-card">
          <h3>Student Assistant AI</h3>
          <p>Created an AI tool for study support, summaries, quizzes and PDF-based concept extraction.</p>
        </article>
        <article className="stat-card">
          <h3>Open Weather & Fruit Store</h3>
          <p>Delivered React-based apps with API integration, cart management, and responsive UI.</p>
        </article>
      </div>
    </section>
  );
};

export default Home;
