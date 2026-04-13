import "../styles/index.css";
import "../styles/projets.css";
import { Link } from 'react-router-dom';
import SplitText from "../components/SplitText/SplitText.jsx";
import ShinyText from '../components/ShinyText/ShinyText.jsx';
import ThreeSpans from '../components/ThreeSpans/ThreeSpans.jsx';


import Back from "../assets/back.png";
import SnowAngel from "../assets/snowangel.png";

export default function SnowAngelPage() {
    // handler required par <SplitText />. Défini ici pour éviter une ReferenceError qui empêche le rendu.
    const handleAnimationComplete = () => {
        // no-op for now — put analytics / state changes here if needed
        // console.log('SplitText animation complete');
    };

    return (
        <main className="page-snow-angel">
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
                    text="Snow Angel"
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
            <section className="project-image-section">
                <img src={SnowAngel} alt="Snow Angel" className="project-image" />
            </section>
            <section className="project-description">
                <ThreeSpans
                        texts={[
                          "Ce projet visuel s’inspire de la chanson Snow Angel de JustB en traduisant son atmosphère mélancolique et introspective en une esthétique hybride entre pureté et altération.",
                          "La figure ailée évoque un ange fragile, presque artificiel, suspendu entre humanité et virtualité. L’ensemble explore ainsi la tension entre innocence, douleur et reconstruction, au cœur de l’univers de la chanson."
                        ]}
                        fontSizeClass="text-sm sm:text-base"
                      />
            </section>
            <section className="project-nav">
                <Link to="/galerie/photoshoot" className="shiny-link">
                    <ShinyText
                        text="Projet précédent"
                        disabled={false}
                        speed={3}
                        className='custom-class'
                    />
                </Link>
                <Link to="/galerie/visualizer" className="shiny-link">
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