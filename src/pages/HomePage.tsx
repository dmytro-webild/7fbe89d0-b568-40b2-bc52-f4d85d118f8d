import MirrorStage from "@/components/showcase/MirrorStage";
import { buildGoalkeeperBall } from "@/components/models/GoalkeeperBall";
import StatementHighlightQuote from "@/components/sections/statement/StatementHighlightQuote";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import TeamSaturateCards from "@/components/sections/team/TeamSaturateCards";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import GlobeLocation from "@/components/showcase/GlobeLocation";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="MirrorStage" data-webild-section-id="MirrorStage-1" data-section="home">
        <MirrorStage
          buildModel={buildGoalkeeperBall}
          title="Daniel «Tala» Millán"
          description="Portero profesional mexicano, integrante de la etapa tricampeona del Club América, embajador Voit y cofundador de Millán Academy."
          stats={[
            {
              value: "23",
              label: "Años"
            },
            {
              value: "1.83",
              label: "Estatura (m)"
            },
            {
              value: "6",
              label: "Sedes Globales"
            }
          ]}
          imageSrc="https://millanacademy.com/assets/img/gallery/hero-bg.jpg?_wi=1"
          imageAlt="Daniel Tala Millán en acción defendiendo la portería"
          primaryButton={{
            text: "Ver trayectoria",
            href: "#trayectoria"
          }}
          secondaryButton={{
            text: "Su biografía",
            href: "#biografia"
          }}
          glow="#39ff14"
          tilt={8}
          swing={58}
          ariaLabel="Daniel Tala Millán con balón en tres dimensiones sobre superficie reflejante"
        />
      </div>

      <div id="biografia" data-webild-section="StatementHighlightQuote" data-webild-section-id="StatementHighlightQuote-1" data-section="biografia">
        <StatementHighlightQuote
          parts={[
            {
              text: "Nacido el 11 de octubre de 2003 en Toluca de Lerdo, Daniel Millán Santos creció en una dinastía de porteros. Tras salir de Toluca, llegó a Coapa con dos playeras para ser parte de la "
            },
            {
              text: "etapa tricampeona del Club América",
              highlight: true
            },
            {
              text: " junto a Guillermo Ochoa, Luis Malagón y Rodolfo Cota. Hoy lidera un "
            },
            {
              text: "proyecto internacional en seis sedes y tres países",
              highlight: true
            },
            {
              text: " como cofundador de Millán Academy."
            }
          ]}
          author={{
            name: "Daniel «Tala» Millán Santos",
            role: "Toluca de Lerdo, México · Portero (1,83 m)"
          }}
          photos={[
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/daniel-perfil.jpg?_wi=1",
              imageAlt: "Retrato de Daniel Tala Millán"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/retrato-grande.jpg?_wi=1",
              imageAlt: "Daniel Tala Millán con uniforme del Club América en el estadio"
            }
          ]}
        />
      </div>

      <div id="trayectoria" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="trayectoria" data-scene>
        <FeaturesRideAlongRows
          title="Trayectoria y Logros"
          items={[
            {
              title: "Inicios en el Arco",
              description: "Comenzó a atajar desde los 4 años en Toluca de Lerdo, formado por su padre Óscar Millán, ex portero profesional de Potros UAEM.",
              meta: "Desde los 4 años",
              href: "#legado",
              imageSrc: "https://millanacademy.com/assets/img/gallery/familia.jpg?_wi=1",
              imageAlt: "Familia de porteros Millán"
            },
            {
              title: "Fuerzas Básicas Deportivo Toluca",
              description: "Paso formativo por las categorías juveniles de los Diablos Rojos hasta Sub-17; ser cortado convirtió la frustración en combustible.",
              meta: "Sub-17",
              href: "#trayectoria",
              imageSrc: "https://millanacademy.com/assets/img/gallery/concentracion.jpg?_wi=1",
              imageAlt: "Daniel Millán concentrado previo a partido"
            },
            {
              title: "Segunda y Tercera División",
              description: "Etapa a préstamo en divisiones inferiores donde conoció de cerca la exigencia y la realidad económica del fútbol mexicano.",
              meta: "Liga Premier",
              href: "#trayectoria",
              imageSrc: "https://millanacademy.com/assets/img/gallery/seleccion.jpg?_wi=1",
              imageAlt: "Guardameta atrapando el balón en estadio lleno"
            },
            {
              title: "Subcampeón Clausura 2023",
              description: "Portero del Club América en categorías Sub-20 y Sub-23, conquistando el subcampeonato del Torneo Clausura 2023 Sub-20.",
              meta: "Sub-20 · 2023",
              href: "#galeria",
              imageSrc: "https://millanacademy.com/assets/img/gallery/calentamiento.jpg?_wi=1",
              imageAlt: "Porteros del Club América durante el calentamiento"
            },
            {
              title: "Etapa Tricampeona Club América",
              description: "Tercer portero del plantel azulcrema; compartió vestidor con Guillermo Ochoa, Luis Malagón, Rodolfo Cota, Óscar Jiménez y Jorge Campos.",
              meta: "Tricampeón",
              href: "#galeria",
              imageSrc: "https://millanacademy.com/assets/img/gallery/campeones.jpg?_wi=1",
              imageAlt: "Celebración de la generación campeona del Club América"
            },
            {
              title: "Embajador Voit México",
              description: "Destacado por Voit como uno de los guardametas jóvenes mexicanos con mayor carácter, reflejos y proyección dentro del fútbol nacional.",
              meta: "Embajador Oficial",
              href: "https://mx.voit.com/embajadores/daniel-millan",
              imageSrc: "https://millanacademy.com/assets/img/gallery/equipo-porteros.jpg?_wi=1",
              imageAlt: "Daniel Millán junto a porteros del Club América"
            },
            {
              title: "Millán Academy Internacional",
              description: "De impartir clases particulares a consolidar 6 sedes en Polanco, Metepec, Miami, Los Ángeles, Nueva York y París.",
              meta: "3 Países · 6 Sedes",
              href: "https://millanacademy.com",
              imageSrc: "https://img.asmedia.epimg.net/resizer/v2/BO3QX4YEDBBW3L2USEGKD5ZDXI.jpeg?auth=1bd175efd8a46cd0ce68ae98e6d75e5bfd80cf0fd54a13c121531a09220c64dd&width=1472&height=828&focal=1001%2C302&_wi=1",
              imageAlt: "Daniel Tala Millán en perfil de empresario internacional"
            },
            {
              title: "Entrenador en Toluca y Visión Global",
              description: "Tras dejar el profesionalismo en 2025, entrena porteros en Toluca mientras proyecta expandir su academia a Dubái (tercer continente).",
              meta: "2025 – 2026",
              href: "#contacto",
              imageSrc: "https://millanacademy.com/assets/img/gallery/daniel-perfil.jpg?_wi=2",
              imageAlt: "Retrato profesional de Daniel Tala Millán"
            }
          ]}
          viewText="Ver"
        />
      </div>

      <div id="legado" data-webild-section="TeamSaturateCards" data-webild-section-id="TeamSaturateCards-1" data-section="legado">
        <TeamSaturateCards
          title="Dinastía y Referentes"
          ariaLabel="Familia de porteros y momentos clave de Daniel Tala Millán"
          items={[
            {
              name: "Daniel «Tala» Millán",
              role: "Portero · Cofundador Millán Academy",
              imageSrc: "https://millanacademy.com/assets/img/gallery/daniel-perfil.jpg?_wi=3",
              imageAlt: "Retrato de Daniel Tala Millán"
            },
            {
              name: "Eduardo Millán",
              role: "Hermano · Entrenador en Deportivo Toluca",
              imageSrc: "https://millanacademy.com/assets/img/gallery/eduardo-perfil.jpg",
              imageAlt: "Retrato de Eduardo Millán, hermano y entrenador de porteros"
            },
            {
              name: "Óscar Millán y Familia",
              role: "Padre ex Potros UAEM · Herencia en el arco",
              imageSrc: "https://millanacademy.com/assets/img/gallery/familia.jpg?_wi=2",
              imageAlt: "Dinastía familiar de porteros Millán"
            },
            {
              name: "Plantel Tricampeón",
              role: "Club América · Liga MX",
              imageSrc: "https://millanacademy.com/assets/img/gallery/campeones.jpg?_wi=2",
              imageAlt: "Generación tricampeona del Club América celebrando"
            },
            {
              name: "Vestidor de Élite",
              role: "Junto a Ochoa, Malagón, Cota y Jiménez",
              imageSrc: "https://millanacademy.com/assets/img/gallery/equipo-porteros.jpg?_wi=2",
              imageAlt: "Equipo de porteros del Club América"
            },
            {
              name: "Visión Empresarial",
              role: "Inspirado en Miguel Layún · AS México",
              imageSrc: "https://img.asmedia.epimg.net/resizer/v2/BO3QX4YEDBBW3L2USEGKD5ZDXI.jpeg?auth=1bd175efd8a46cd0ce68ae98e6d75e5bfd80cf0fd54a13c121531a09220c64dd&width=1472&height=828&focal=1001%2C302&_wi=2",
              imageAlt: "Daniel Tala Millán en entrevista sobre su transición empresarial"
            }
          ]}
        />
      </div>

      <div id="galeria" data-webild-section="LiquidGlassCarousel" data-webild-section-id="LiquidGlassCarousel-1" data-section="galeria">
        <LiquidGlassCarousel
          title="Momentos en Cancha"
          ariaLabel="Galería de fotos de Daniel Tala Millán"
          items={[
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/hero-bg.jpg?_wi=2",
              imageAlt: "Daniel Tala Millán en posición de atajada con guantes",
              title: "Bajo los Tres Palos",
              subtitle: "Reflejos y presencia en el arco"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/campeones.jpg?_wi=3",
              imageAlt: "Celebración de campeonato con el Club América",
              title: "Generación Tricampeona",
              subtitle: "Club América · Liga MX"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/retrato-grande.jpg?_wi=2",
              imageAlt: "Daniel Tala Millán caminando en cancha con uniforme azulcrema",
              title: "Con el Escudo Azulcrema",
              subtitle: "Estadio y competencia de alto nivel"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/equipo-porteros.jpg?_wi=3",
              imageAlt: "Grupo de porteros sonriendo durante entrenamiento en América",
              title: "Vestidor de Gigantes",
              subtitle: "Entrenando junto a referentes de México"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/calentamiento.jpg?_wi=2",
              imageAlt: "Calentamiento de porteros del Club América",
              title: "Trabajo Diario en Coapa",
              subtitle: "Técnica específica y disciplina"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/concentracion.jpg?_wi=2",
              imageAlt: "Concentración del equipo en sesión de entrenamiento",
              title: "Foco Total",
              subtitle: "Preparación previa a la competencia"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/seleccion.jpg?_wi=2",
              imageAlt: "Portero dominando un balón aéreo frente a la afición",
              title: "Dominio Aéreo",
              subtitle: "Autoridad en el área con estadio lleno"
            }
          ]}
        />
      </div>

      <div id="citas" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="citas">
        <TestimonialHighlightSkip
          title="En sus palabras"
          ariaLabel="Citas de Daniel Tala Millán publicadas en AS México"
          items={[
            {
              quote: "¿Cómo pasé de que me corrieran en Toluca a estar con *Memo Ochoa* en la misma cancha y el mismo vestidor?",
              name: "Daniel «Tala» Millán",
              role: "Sobre su llegada al Club América · AS México"
            },
            {
              quote: "Me aventé de cara, no me pegó en la cara, pero fue un *atajadón* que me cambió la vida.",
              name: "Daniel «Tala» Millán",
              role: "Su prueba en Coapa · AS México"
            },
            {
              quote: "Algo que me inspiró muchísimo fue *Miguel Layún*: siempre supe que tenía más cosas fuera de la cancha.",
              name: "Daniel «Tala» Millán",
              role: "Visión empresarial · AS México"
            },
            {
              quote: "Exportar jugadores, ayudar a la gente y que personas de *todo el mundo* vengan y entrenen acá.",
              name: "Daniel «Tala» Millán",
              role: "Propósito de Millán Academy · AS México"
            }
          ]}
        />
      </div>

      <div id="preguntas" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="preguntas">
        <FaqHighlightRows
          title="Ficha y datos clave"
          items={[
            {
              title: "¿Quién es Daniel «Tala» Millán?",
              description: "Daniel Millán Santos, nacido el 11 de octubre de 2003 en Toluca de Lerdo, Estado de México. Portero profesional mexicano de 1,83 m, exintegrante de la etapa tricampeona del Club América, embajador Voit, entrenador de porteros en Toluca y cofundador de Millán Academy."
            },
            {
              title: "¿En qué clubes y categorías jugó?",
              description: "Inició en fuerzas básicas del Deportivo Toluca (hasta Sub-17), jugó a préstamo en Segunda y Tercera División, y llegó al Club América, donde militó en Sub-20 (subcampeón Clausura 2023), Sub-23 y entrenó con el primer equipo hasta el 1 de julio de 2025."
            },
            {
              title: "¿Cuáles son sus principales logros?",
              description: "Formó parte del plantel tricampeón del Club América como tercer portero, fue subcampeón del Torneo Clausura 2023 Sub-20, es embajador oficial de Voit México y ha levantado seis sedes internacionales de Millán Academy en tres países antes de cumplir los 23 años."
            },
            {
              title: "¿Quiénes integran su familia futbolística?",
              description: "Creció rodeado de guardametas profesionales: su padre Óscar Millán (ex Potros UAEM), su hermano Eduardo Millán (ex Deportivo Toluca, campeón con Potros UAEM y entrenador certificado en México y EE. UU.) y familiares como Juan Carlos, Erasmo y Héctor Millán."
            },
            {
              title: "¿Por qué decidió emprender fuera de la cancha?",
              description: "Inspirado por la visión de negocios de Miguel Layún y tras experimentar la falta de estabilidad económica en Segunda División, apostó por construir independencia financiera. Rechazó incluso una oferta del Atlante en la Liga de Expansión MX para expandir su academia."
            },
            {
              title: "¿Dónde está presente Millán Academy?",
              description: "Cuenta con seis sedes internacionales en tres países: Polanco (Ciudad de México), Metepec (Estado de México), Miami, Los Ángeles, Nueva York y París, con planes de llegar a Dubái."
            }
          ]}
          ariaLabel="Ficha técnica y preguntas frecuentes sobre Daniel Tala Millán"
        />
      </div>

      <div id="sedes" data-webild-section="GlobeLocation" data-webild-section-id="GlobeLocation-1" data-section="sedes">
        <GlobeLocation
          title="Sedes Internacionales"
          description="Seis sedes de Millán Academy en tres países, con expansión proyectada hacia Dubái."
          ariaLabel="Sedes internacionales de Millán Academy"
          linkLabel="Cómo llegar"
          secondaryLink={{
            text: "Millán Academy",
            href: "https://millanacademy.com"
          }}
          locations={[
            {
              lat: 19.4336,
              lng: -99.1904,
              label: "México · Sede",
              title: "Polanco",
              lines: [
                "Ciudad de México, México",
                "Sede oficial de Millán Academy"
              ],
              rows: [
                { label: "País", value: "México" },
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Teléfono", value: "+52 722 240 4771" }
              ]
            },
            {
              lat: 19.2519,
              lng: -99.6048,
              label: "México · Sede",
              title: "Metepec",
              lines: [
                "Estado de México, México",
                "Sede oficial junto a Toluca"
              ],
              rows: [
                { label: "País", value: "México" },
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Teléfono", value: "+52 722 240 4771" }
              ]
            },
            {
              lat: 25.7617,
              lng: -80.1918,
              label: "Estados Unidos · Sede",
              title: "Miami",
              lines: [
                "Florida, Estados Unidos",
                "Sede internacional de Millán Academy"
              ],
              rows: [
                { label: "País", value: "Estados Unidos" },
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Sitio", value: "millanacademy.com" }
              ]
            },
            {
              lat: 34.0522,
              lng: -118.2437,
              label: "Estados Unidos · Sede",
              title: "Los Ángeles",
              lines: [
                "California, Estados Unidos",
                "Sede internacional de Millán Academy"
              ],
              rows: [
                { label: "País", value: "Estados Unidos" },
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Sitio", value: "millanacademy.com" }
              ]
            },
            {
              lat: 40.7128,
              lng: -74.006,
              label: "Estados Unidos · Sede",
              title: "Nueva York",
              lines: [
                "Nueva York, Estados Unidos",
                "Sede internacional de Millán Academy"
              ],
              rows: [
                { label: "País", value: "Estados Unidos" },
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Sitio", value: "millanacademy.com" }
              ]
            },
            {
              lat: 48.8566,
              lng: 2.3522,
              label: "Francia · Sede",
              title: "París",
              lines: [
                "Île-de-France, Francia",
                "Sede internacional de Millán Academy"
              ],
              rows: [
                { label: "País", value: "Francia" },
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Sitio", value: "millanacademy.com" }
              ]
            }
          ]}
        />
      </div>

      <div id="contacto" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="contacto">
        <CtaCheckerFlag
          title="Sigue el camino de Daniel «Tala» Millán"
          primaryCta={{
            text: "Instagram @talamillans",
            href: "https://www.instagram.com/talamillans/"
          }}
          secondaryCta={{
            text: "Millán Academy",
            href: "https://millanacademy.com"
          }}
        />
      </div>
    </>
  );
}
