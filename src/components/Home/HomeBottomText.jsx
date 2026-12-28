import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="home-bottom">
      <p className="home-description font-[font1]">
        K72 est une agence qui pense chaque action pour nourrir la marque.
        Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée
        l’étincelle pour générer de l’émotion. Pour assurer une relation
        honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui
        doit être fait.
      </p>

      <div className="home-links font-[font2]">
        <Link to="/projects" className="home-btn">
          Projects
        </Link>

        <Link to="/agence" className="home-btn">
          Agence
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
