import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import StatementHighlightQuote from "@/components/sections/statement/StatementHighlightQuote";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import TeamSaturateCards from "@/components/sections/team/TeamSaturateCards";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="Formando a los Porteros del Mañana"
          description="Entrenamiento de élite con metodología europea para porteros que buscan dar el salto al fútbol profesional internacional."
          stats={[
            {
              value: "45+",
              label: "Ligas Pro"
            },
            {
              value: "500+",
              label: "Alumnos"
            },
            {
              value: "12",
              label: "Países"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/football-background-with-tactics-concept_23-2147832058.jpg"
          imageAlt="soccer tactics board with magnets"
          primaryButton={{
            text: "Únete hoy",
            href: "#cta-checker-flag-1"
          }}
          secondaryButton={{
            text: "Ver programas",
            href: "#services"
          }}
        />
      </div>

      <div id="statement-highlight-quote-1" data-webild-section="StatementHighlightQuote" data-webild-section-id="StatementHighlightQuote-1" data-section="statement-highlight-quote-1">
        <StatementHighlightQuote
          parts={[
            {
              text: "En Elite Keepers, creemos que un portero moderno es mucho más que reflejos; es "
            },
            {
              text: "inteligencia táctica, fuerza mental y liderazgo",
              highlight: true
            },
            {
              text: " bajo los tres palos. Nuestro método combina tecnología de punta con la "
            },
            {
              text: "experiencia de entrenadores que han formado a guardametas en las mejores ligas del mundo.",
              highlight: true
            }
          ]}
          author={{
            name: "Diego Sánchez",
            role: "Director Técnico"
          }}
          photos={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/soccer-players-action-professional-stadium_654080-1261.jpg?_wi=1",
              imageAlt: "Soccer players in action on professional stadium"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/soccer-players-action-professional-stadium_654080-1255.jpg?_wi=1",
              imageAlt: "Soccer players in action on professional stadium"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Servicios Especializados"
          items={[
            {
              title: "Técnica Profesional",
              description: "Dominio absoluto del juego aéreo, blocajes y posicionamiento.",
              meta: "Alto Rendimiento",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-women-playing-football_23-2150629653.jpg?_wi=1",
              imageAlt: "Full shot women playing football"
            },
            {
              title: "Preparación Física",
              description: "Entrenamiento funcional enfocado en la explosividad y velocidad de reacción.",
              meta: "Alto Rendimiento",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/football-player-training_23-2147813188.jpg?_wi=1",
              imageAlt: "Football player training"
            },
            {
              title: "Coaching Mental",
              description: "Gestión de presión y resiliencia en situaciones de alto impacto.",
              meta: "Formación Élite",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/football-trainer-teaching-his-pupils_23-2149708033.jpg?_wi=1",
              imageAlt: "Football trainer teaching his pupils"
            },
            {
              title: "Reacción y Agilidad",
              description: "Ejercicios específicos para mejorar la respuesta ante remates cercanos.",
              meta: "Formación Élite",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/football-player-doing-bicycle-kick_23-2147813172.jpg?_wi=1",
              imageAlt: "Football player doing bicycle kick"
            },
            {
              title: "Video Análisis",
              description: "Sesiones tácticas para identificar errores y optimizar la toma de decisiones.",
              meta: "Análisis Táctico",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-man-holding-tablet_23-2149743726.jpg",
              imageAlt: "Side view man holding tablet"
            },
            {
              title: "Simulación de Match",
              description: "Entornos de entrenamiento reales para preparar el debut profesional.",
              meta: "Nivel Pro",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/sporty-girl-scores-goal-into-goal-football-concept-girl-football-field_169016-67786.jpg?_wi=1",
              imageAlt: "Sporty girl scores a goal into the goal football concept girl on the football field"
            }
          ]}
          viewText="Ver"
        />
      </div>

      <div id="team-saturate-cards" data-webild-section="TeamSaturateCards" data-webild-section-id="TeamSaturateCards-1" data-section="team-saturate-cards">
        <TeamSaturateCards
          title="Entrenadores de Elite"
          ariaLabel="Nuestro equipo de entrenadores"
          items={[
            {
              name: "Carlos Méndez",
              role: "Director Técnico",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-holding-ball_23-2149271024.jpg",
              imageAlt: "Medium shot man holding ball"
            },
            {
              name: "Elena Torres",
              role: "Coach de Agilidad",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-goalkeeper_23-2148930258.jpg",
              imageAlt: "Medium shot woman goalkeeper"
            },
            {
              name: "David Ruiz",
              role: "Psicólogo Deportivo",
              imageSrc: "https://img.b2bpic.net/free-photo/football-trainer-teaching-his-pupils_23-2149707973.jpg",
              imageAlt: "Football trainer teaching his pupils"
            },
            {
              name: "Ana Gómez",
              role: "Analista de Video",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-posing-with-crossed-arms_23-2148930202.jpg",
              imageAlt: "Medium shot woman posing with crossed arms"
            },
            {
              name: "Diego Sánchez",
              role: "Entrenador de Porteros",
              imageSrc: "https://img.b2bpic.net/free-photo/studio-portrait-handball-player_23-2151155955.jpg",
              imageAlt: "Studio portrait  of handball player"
            },
            {
              name: "Carmen Morales",
              role: "Preparadora Física",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-exercising-gym-medium-shot_23-2148795175.jpg",
              imageAlt: "Young woman exercising at the gym medium shot"
            }
          ]}
        />
      </div>

      <div id="galeria" data-webild-section="LiquidGlassCarousel" data-webild-section-id="LiquidGlassCarousel-1" data-section="galeria">
        <LiquidGlassCarousel
          title="En Acción"
          ariaLabel="Galería de entrenamientos de la academia Elite Keepers"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/soccer-players-action-professional-stadium_654080-1261.jpg?_wi=2",
              imageAlt: "Jugadores de fútbol en acción en un estadio profesional",
              title: "Estadio Profesional",
              subtitle: "Sesiones de partido real"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/football-player-training_23-2147813188.jpg?_wi=2",
              imageAlt: "Jugador de fútbol realizando entrenamiento físico en campo",
              title: "Preparación Física",
              subtitle: "Explosividad y velocidad de reacción"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/football-trainer-teaching-his-pupils_23-2149708033.jpg?_wi=2",
              imageAlt: "Entrenador de fútbol guiando a sus alumnos durante una sesión",
              title: "Dirección Técnica",
              subtitle: "Corrección táctica en campo"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/football-player-doing-bicycle-kick_23-2147813172.jpg?_wi=2",
              imageAlt: "Acción aérea de remate en sesión de entrenamiento",
              title: "Reacción y Agilidad",
              subtitle: "Respuesta ante remates cercanos"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/soccer-players-action-professional-stadium_654080-1255.jpg?_wi=2",
              imageAlt: "Entrenamiento de alta competencia en estadio profesional",
              title: "Alta Competencia",
              subtitle: "Ritmo de juego internacional"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-women-playing-football_23-2150629653.jpg?_wi=2",
              imageAlt: "Jugadoras practicando técnica y posicionamiento en el campo",
              title: "Técnica Profesional",
              subtitle: "Juego aéreo y posicionamiento"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/sporty-girl-scores-goal-into-goal-football-concept-girl-football-field_169016-67786.jpg?_wi=2",
              imageAlt: "Simulación de partido frente a portería en campo de fútbol",
              title: "Simulación de Match",
              subtitle: "Escenarios reales bajo presión"
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="Historias de éxito"
          items={[
            {
              quote: "Elite Keepers cambió mi carrera por completo, *la metodología* es otro nivel.",
              name: "Javier P.",
              role: "Portero Pro"
            },
            {
              quote: "El enfoque en la *resiliencia mental* me ayudó a superar mis miedos.",
              name: "Sofia L.",
              role: "Seleccionada Nacional"
            },
            {
              quote: "Los mejores *entrenamientos técnicos* que he recibido nunca.",
              name: "Mateo R.",
              role: "Alumno"
            },
            {
              quote: "Gracias a los coaches estoy hoy en un *club de primera división*.",
              name: "Lucia M.",
              role: "Portera Elite"
            },
            {
              quote: "Un ambiente increíble para aprender y *crecer como atleta*.",
              name: "Diego F.",
              role: "Alumno"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Dudas frecuentes"
          items={[
            {
              title: "¿A qué edad puedo inscribirme?",
              description: "Recibimos porteros desde los 10 años hasta nivel profesional."
            },
            {
              title: "¿Tienen programas internacionales?",
              description: "Sí, organizamos stages intensivos con clubes aliados alrededor del mundo."
            },
            {
              title: "¿Cómo son las sesiones?",
              description: "Sesiones de alta intensidad combinando técnica específica y trabajo físico."
            },
            {
              title: "¿Necesito equipo propio?",
              description: "Te recomendamos traer tus guantes y ropa de entrenamiento habitual."
            },
            {
              title: "¿Cómo evaluamos el progreso?",
              description: "Realizamos evaluaciones técnicas y físicas periódicas para registrar la evolución de cada arquero hacia el profesionalismo."
            }
          ]}
          ariaLabel="Preguntas frecuentes sobre la academia Elite Keepers"
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="¿Listo para dar el salto al fútbol profesional?"
          primaryCta={{
            text: "Contactar ahora",
            href: "#cta-checker-flag-1"
          }}
          secondaryCta={{
            text: "Más información",
            href: "#services"
          }}
        />
      </div>
    </>
  );
}
