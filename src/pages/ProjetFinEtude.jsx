import "../styles/index.css";
import "../styles/projets.css";
import { Link } from 'react-router-dom';
import SplitText from "../components/SplitText/SplitText.jsx";
import ShinyText from '../components/ShinyText/ShinyText.jsx';


import Back from "../assets/back.png";
import Poster from "../assets/poster-video-fin-etudes.png";

export default function SugaSuga() {
    // handler required par <SplitText />. Défini ici pour éviter une ReferenceError qui empêche le rendu.
    const handleAnimationComplete = () => {
        // no-op for now — put analytics / state changes here if needed
        // console.log('SplitText animation complete');
    };

    return (
        <main className="page projet fin d'études">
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
                    text="Projet de fin d'étude"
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
                    Cette vidéo a été réalisé dans le cadre de la réflexion autour de mon projet de fin d’étude. Elle explore la tension entre sacré et culture populaire à travers une silhouette dansante, à la fois anonyme et habitée.
                </p>
            </section>
            <section className="project-video">
                <video
                  className="project-video-player"
                  src="https://res.cloudinary.com/dfjeo3mz0/video/upload/q_auto/f_auto/v1775776604/vid%C3%A9o_fin_d_%C3%A9tude_ypw14x.mov"
                  volume={0.25}
                  poster={Poster}
                  controls
                  preload="none"
                  playsInline
                >
                  Votre navigateur ne prend pas en charge la balise vidéo.
                </video>
            </section>
            <section className="video-description">
                <p className="text">
                    Les versets bibliques, utilisés comme matière sonore, instaurent une dimension rituelle et introspective, tandis que les illustrations de Death Note viennent injecter une esthétique sombre et symbolique, déjà imprégnée de références religieuses (justice divine, jugement, dualité entre bien et mal). La danse devient alors un langage intermédiaire : un corps en mouvement qui oscille entre foi, doute et pouvoir, traduisant visuellement des conflits intérieurs et des imaginaires collectifs. Ce projet interroge ainsi la manière dont les mythes anciens persistent et se transforment dans les narrations contemporaines.
                </p>
            </section>

            <section className="project-nav">
                <Link to="/galerie/visualizer" className="shiny-link">
                    <ShinyText
                        text="Projet précédent"
                        disabled={false}
                        speed={3}
                        className='custom-class'
                    />
                </Link>
                <Link to="/galerie/book-covers" className="shiny-link">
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