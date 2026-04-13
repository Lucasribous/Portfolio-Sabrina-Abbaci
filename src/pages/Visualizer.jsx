import "../styles/index.css";
import "../styles/projets.css";
import { Link } from 'react-router-dom';
import SplitText from "../components/SplitText/SplitText.jsx";
import ShinyText from '../components/ShinyText/ShinyText.jsx';

import Back from "../assets/back.png";
import VisualizerPoster from "../assets/visualizer.png";

export default function Visualizer() {
    // handler required par <SplitText />. Défini ici pour éviter une ReferenceError qui empêche le rendu.
    const handleAnimationComplete = () => {
        // no-op for now — put analytics / state changes here if needed
        // console.log('SplitText animation complete');
    };

    return (
        <main className="page visualizer">
            <header className="page-header">
                <Link to="/galerie" className="GoBack-link">
                    <img
                        src={Back}
                        alt="back"
                        className="GoBack"
                        style={{ cursor: 'pointer' }}
                    />
                </Link>
            </header>
            <section className="titre">
                <SplitText className="project-title"
                    text="Visualizer"
                    delay={100}
                    duration={0.6}
                    ease="power3.out"
                    splitType="chars"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="center"
                    onLetterAnimationComplete={handleAnimationComplete}
                />
            </section>
            <section className="project-description">
                <p className="text">
                    L'objectif de ce projet est de créer un univers visuel fort, hypnotique et immersif pour accompagner le titre W4nted Pet4sse de 55asky et gu1t4r.
                </p>
            </section>
            <section className="project-video">
                <video
                  className="project-video-player"
                  src="https://res.cloudinary.com/dfjeo3mz0/video/upload/q_auto/f_auto/v1775775860/wanted_petasse_cd_anime%CC%81_wx0qnj.mov"
                  volume={0.25}
                  poster={VisualizerPoster}
                  controls
                  preload="none"
                  playsInline
                >
                  Votre navigateur ne prend pas en charge la balise vidéo.
                </video>
            </section>
            <section className="video-description">
                <p className="text">
                    Plutôt que de partir sur un clip narratif traditionnel, l'idée est de développer un "visualizer" haut de gamme  Le projet repose sur un contraste saisissant : la fusion entre la nostalgie de la culture urbaine/gaming des années 2000 (l'esthétique Y2K, le format disque GameCube) et une direction de la photographie 3D ultra-moderne, presque hyperréaliste.
                </p>
            </section>

            <section className="project-nav">
                <Link to="/galerie/snow-angel" className="shiny-link">
                    <ShinyText
                        text="Projet précédent"
                        disabled={false}
                        speed={3}
                        className='custom-class'
                    />
                </Link>
                <Link to="/galerie/projet-fin-etude" className="shiny-link">
                    <ShinyText
                        text="Projet suivant"
                        disabled={false}
                        speed={3}
                        className='custom-class'
                    />
                </Link>
            </section>
        </main>
  );
}