import "../styles/index.css";
import Header from '../components/Header/Header.jsx';
import MarqueeText from '../components/MarqueeText/MarqueeText.jsx';
import ThreeSpans from '../components/ThreeSpans/ThreeSpans.jsx';
import Carousel from '../components/Carousel/Carousel.jsx';
import ShinyText from '../components/ShinyText/ShinyText.jsx';
import { Link } from 'react-router-dom';

// import images depuis src/assets
import headerImg from "../assets/header.png";
import leftDeco from "../assets/decor-left.png";
import rightDeco from "../assets/decor-right.png";
import slide1 from "../assets/domestic-banana.png";
import slide2 from "../assets/jsp3.png";
import slide3 from "../assets/threshold-mockup.png";
import slide4 from "../assets/trajectoire+calque.png";
import slide5 from "../assets/collage-demultiplication.png";
import slide6 from "../assets/packshot-mockup.png";
import slide7 from "../assets/barbie-detournement.png";
import slide8 from "../assets/danielle.png";
import slide9 from "../assets/rubrique-love.png";

export default function App() {
  const headerImage = { src: headerImg, alt: "Portfolio Sabrina Abbaci" };

  // Liste des images du carrousel
  const carouselImages = [
    { title: "slide1", image: slide1 },
    { title: "slide2", image: slide2 },
    { title: "slide3", image: slide3 },
    { title: "slide4", image: slide4 },
    { title: "slide5", image: slide5 },
    { title: "slide6", image: slide6 },
    { title: "slide7", image: slide7 },
    { title: "slide8", image: slide8 },
    { title: "slide9", image: slide9 },
  ];

  const cssVars = {
    "--gap-header-top": "2rem",
    "--gap-header-bottom": "2rem",
  };

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-start text-rose"
      style={cssVars}
    >
      {/* HEADER */}
      <Header image={headerImage} />

      {/* MARQUEE */}
      <section className="w-full overflow-hidden py-2">
        <MarqueeText
          text="SABRINA ABBACI       "
          fontSizeClass="text-2xl sm:text-3xl"
          fontWeightClass="font-semibold"
          speedSeconds={30}
        />
      </section>

      {/* TEXTE INTRO */}
      <ThreeSpans
        texts={[
          "Étudiante en DNMADe Narration et Motion Design, je manie aussi bien les calques Photoshop que les refrains de mes artistes préférés. Mon terrain de jeu : l’image, le son, les univers visuels qui donnent une identité aux artistes.",
          "Ma spécialité ? Créer une narration graphique, un visuel qui fait danser autant qu’un bon drop électro. De la mise en page à mes prémices dans le motion, en passant par la création de chartes graphiques, je construis des passerelles entre la scène et l’écran.",
          "Ce qui me définit ? Un amour sincère pour la musique dans toutes ses diversités (rap, hyperpop, kpop, rnb, rock…), une énergie extravertie, et l’envie de mettre mon design au service de ma passion ; auprès d’artistes émergents comme confirmés.",
          "En résumé : je ne conçois pas de visuels sans bande-son.",
        ]}
        fontSizeClass="text-sm sm:text-base"
      />

     {/* CAROUSEL SECTION */}
      <section className="relative w-full flex justify-center mt-10 mb-20">
        <div className="relative w-full max-w-4xl flex justify-center items-center">
          {/* décor gauche — centré sur le coin haut-gauche, derrière le carrousel */}
          <img
            src={leftDeco}
            alt=""
            className="carousel-decor carousel-decor--left"
            aria-hidden="true"
            style={{ '--decor-offset-x': '2%', '--decor-offset-y': '-30%', zIndex: 5, maxHeight: '100px', width: 'auto' }}
          />

          {/* carrousel (doit rester au-dessus du décor gauche) */}
          <div className="relative z-10 w-full flex justify-center">
            <Carousel items={carouselImages} baseWidth={600} autoplay={false} loop={false} />
          </div>

          {/* décor droite — centré sur le coin bas-droit, au-dessus du carrousel */}
          <img
            src={rightDeco}
            alt=""
            className="carousel-decor carousel-decor--right"
            aria-hidden="true"
            style={{ '--decor-offset-x': '-5%', '--decor-offset-y': '-33%', zIndex: 20, maxHeight: '100px', width: 'auto' }}
          />
        </div>
      </section>
      
      <section className="w-full px-4 mb-20 max-w-3xl text-center">
        <p className="text-sm sm:text-base">
          Pour en découvrir plus sur mes projets et collaborations <b>👇︎</b>
        </p>
      </section>

      {/* Shiny text section */}
      <section className="w-full py-10 flex justify-center">
        <Link to="/galerie" className="shiny-link">
          <ShinyText
            text="Galerie"
            disabled={false}
            speed={3}
            className='custom-class'
          />
        </Link>
      </section>
    </div>
  );
}
