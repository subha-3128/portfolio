import React from "react";
import "./ExperienceCard.scss";

export default function ExperienceCard({cardInfo, isDark}) {
  const GetDescBullets = ({descBullets, isDark}) => {
    return descBullets
      ? descBullets.map((item, i) => (
          <li
            key={i}
            className={isDark ? "subTitle dark-mode-text" : "subTitle"}
          >
            {item}
          </li>
        ))
      : null;
  };

  return (
    <div className={isDark ? "experience-card-dark" : "experience-card"}>
      <div className="experience-card-header">
        <div className="experience-card-logo-container">
          <img
            className="experience-card-logo"
            src={cardInfo.companylogo}
            alt={cardInfo.company}
          />
        </div>
        <div className="experience-card-heading">
          <h3 className={isDark ? "experience-role dark-mode-text" : "experience-role"}>
            {cardInfo.role}
          </h3>
          <h4 className={isDark ? "experience-company dark-mode-text" : "experience-company"}>
            {cardInfo.company}
          </h4>
        </div>
        <div className="experience-card-date">
          <p className={isDark ? "experience-date dark-mode-text" : "experience-date"}>
            {cardInfo.date}
          </p>
        </div>
      </div>

      <div className="experience-card-body">
        <p
          className={
            isDark
              ? "subTitle experience-desc dark-mode-text"
              : "subTitle experience-desc"
          }
        >
          {cardInfo.desc}
        </p>
        <ul className="experience-desc-bullets">
          <GetDescBullets descBullets={cardInfo.descBullets} isDark={isDark} />
        </ul>
      </div>
    </div>
  );
}
