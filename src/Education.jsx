import React from 'react';

const Education = () => {
  return (
    <section className="page">
      <article className="card">
        <p className="section-kicker">Education</p>
        <h1>Academic Background</h1>
        <ul className="timeline-list">
          <li className="timeline-item">
            <h3>B.Tech - Artificial Intelligence & Machine Learning</h3>
            <p>Vignan's Foundation for Science, Technology & Research</p>
            <p>2023 – 2027 | Vadlamudi</p>
          </li>
          <li className="timeline-item">
            <h3>Intermediate - MPC</h3>
            <p>Gravity Junior College</p>
            <p>2021 – 2023 | Vuyyuru</p>
          </li>
          <li className="timeline-item">
            <h3>Secondary School Education (CBSE)</h3>
            <p>Sri Sadineni Chowdaraiah Residential Public School</p>
            <p>2020 – 2021 | Chilakaluripeta</p>
          </li>
        </ul>
      </article>
    </section>
  );
};

export default Education;
