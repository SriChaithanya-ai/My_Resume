import React from 'react';

const Projects = () => {
  const projectList = [
    {
      title: 'Face Forgery Detection',
      period: '2026',
      summary:
        'An IDP project that detects real and fake faces using computer vision and machine learning analysis.',
      highlights: [
        'Developed a face forgery detection workflow for identifying manipulated images.',
        'Built a user interface to display detection results clearly with confidence indicators.',
        'Applied preprocessing techniques and model integration for better accuracy.',
      ],
      stack: ['React', 'Python', 'Machine Learning'],
    },
    {
      title: 'Student Assistant AI',
      period: '2026',
      summary:
        'An AI assistant that supports students with chat, quizzes, summaries, and key concept extraction from PDFs and files.',
      highlights: [
        'Enabled students to upload files and receive study summaries, concept notes, and quizzes.',
        'Created conversational support for exam preparation and learning insights.',
        'Designed dynamic responses that adapt to student needs and uploaded content.',
      ],
      stack: ['React', 'JavaScript', 'AI'],
    },
    {
      title: 'Open Weather API App',
      period: '2025',
      summary:
        'A React application that presents weather data from the OpenWeather API with current conditions and forecasts.',
      highlights: [
        'Integrated OpenWeather API data into a responsive dashboard.',
        'Added search functionality for city-based weather lookup.',
        'Focused on clear UI layout and mobile-friendly display.',
      ],
      stack: ['React', 'REST API', 'CSS'],
    },
    {
      title: 'Fruit Store Basket',
      period: '2025',
      summary:
        'A shopping basket demo that lets users select fruit products, update quantities, and manage their cart.',
      highlights: [
        'Built a shopping cart with item selection and quantity controls.',
        'Handled dynamic pricing updates and basket state management.',
        'Designed clean product cards and checkout-ready experience.',
      ],
      stack: ['React', 'JavaScript', 'CSS'],
    },
  ];

  return (
    <section className="page">
      <article className="card">
        <div className="project-heading">
          <div>
            <p className="section-kicker">Project Experience</p>
            <h1>Projects</h1>
          </div>
          <p>
            Selected work that demonstrates AI-aware solutions, frontend development, and strong product thinking.
          </p>
        </div>
      </article>

      <div className="stacked-cards">
        {projectList.map((project) => (
          <article className="card" key={project.title}>
            <div className="card-heading">
              <h2>{project.title}</h2>
              <span>{project.period}</span>
            </div>
            <p>{project.summary}</p>
            <ul className="point-list">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <ul className="tag-list">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
