import React from 'react';

const navLinks = [
  { path: '#/', label: 'Home' },
  { path: '#/profile', label: 'Profile' },
  { path: '#/projects', label: 'Projects' },
  { path: '#/education', label: 'Education' },
  { path: '#/internship', label: 'Internship' },
  { path: '#/part-time-job', label: 'Roles' },
];

const Header = ({ currentPath }) => {
  return (
    <header className="site-header">
      <div className="brand">
        <div className="brand-mark">SC</div>
        <div>
          <p className="brand-name">SriChaithanya Maddi</p>
          <p className="brand-tag">AI/ML Innovator & React Developer</p>
        </div>
      </div>

      <nav className="site-nav">
        <ul>
          {navLinks.map((link) => {
            const linkPath = link.path.slice(1);
            return (
              <li key={link.path}>
                <a className={currentPath === linkPath ? 'active' : ''} href={link.path}>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
