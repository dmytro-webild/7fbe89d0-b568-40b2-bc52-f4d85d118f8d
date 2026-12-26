import MirrorStage from "@/components/showcase/MirrorStage";
import { buildGoalkeeperBall } from "@/components/models/GoalkeeperBall";
import SkewMarqueeCta from "@/components/library/scenes/cta/SkewMarqueeCta";
import PhotoArcStats from "@/components/showcase/PhotoArcStats";
import DirectionalListHover from "@/components/library/osmo/hover/DirectionalListHover";
import PerspectiveTiles from "@/components/showcase/PerspectiveTiles";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import TiltedQuoteDrift from "@/components/showcase/TiltedQuoteDrift";
import ExpandingQuoteCards from "@/components/showcase/ExpandingQuoteCards";
import GlobeLocation from "@/components/showcase/GlobeLocation";
import PhotoOrbitCta from "@/components/showcase/PhotoOrbitCta";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="MirrorStage" data-webild-section-id="MirrorStage-1" data-section="home">
        <MirrorStage
          buildModel={buildGoalkeeperBall}
          title="Daniel «Tala» Millán"
          description="Portero · Tricampeón Club América · Embajador Voit · Millán Academy"
          stats={[
            { value: "23", label: "Años" },
            { value: "1.83", label: "Estatura (m)" },
            { value: "6", label: "Sedes Globales" }
          ]}
          imageSrc="https://millanacademy.com/assets/img/gallery/hero-bg.jpg?_wi=1"
          imageAlt="Daniel Tala Millán en acción defendiendo la portería"
          primaryButton={{ text: "Trayectoria", href: "#trayectoria" }}
          secondaryButton={{ text: "Sedes", href: "#sedes" }}
          glow="#39ff14"
          tilt={8}
          swing={58}
          ariaLabel="Daniel Tala Millán con balón en tres dimensiones sobre superficie reflejante"
        />
      </div>

      <div id="ticker" data-webild-section="SkewMarqueeCta" data-webild-section-id="SkewMarqueeCta-1" data-section="ticker">
        <SkewMarqueeCta
          text="TRICAMPEÓN AMÉRICA · SUB-20 2023 · VOIT MÉXICO"
          secondaryText="TOLUCA · CDMX · MIAMI · LA · NY · PARÍS"
          speed={2.8}
          secondSpeed={0.85}
          scrollBoost={1.35}
        />
      </div>

      <div id="biografia" data-webild-section="PhotoArcStats" data-webild-section-id="PhotoArcStats-1" data-section="biografia">
        <PhotoArcStats
          ariaLabel="Datos concretos de Daniel Tala Millán"
          stats={[
            { value: "2003", label: "Nacimiento", detail: "11 Oct · Toluca de Lerdo" },
            { value: "1.83 m", label: "Estatura", detail: "Portero · Perfil derecho" },
            { value: "3×", label: "Tricampeón", detail: "Club América · Liga MX" },
            { value: "2023", label: "Subcampeón", detail: "Clausura Sub-20" },
            { value: "6", label: "Sedes", detail: "México · EE. UU. · Francia" },
            { value: "2025", label: "Nueva etapa", detail: "Entrenador · Embajador Voit" }
          ]}
          photos={[
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/daniel-perfil.jpg?_wi=1",
              imageAlt: "Retrato de Daniel Tala Millán"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/retrato-grande.jpg?_wi=1",
              imageAlt: "Daniel Tala Millán con uniforme del Club América"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/campeones.jpg?_wi=1",
              imageAlt: "Celebración de campeonato con el Club América"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/hero-bg.jpg?_wi=3",
              imageAlt: "Daniel Tala Millán defendiendo el arco"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/seleccion.jpg?_wi=1",
              imageAlt: "Guardameta atrapando el balón en estadio"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/calentamiento.jpg?_wi=1",
              imageAlt: "Porteros del Club América en calentamiento"
            }
          ]}
        />
      </div>

      <div id="trayectoria" data-webild-section="DirectionalListHover" data-webild-section-id="DirectionalListHover-1" data-section="trayectoria">
        <DirectionalListHover
          title="Trayectoria"
          ariaLabel="Trayectoria deportiva y empresarial de Daniel Tala Millán"
          headers={["Etapa", "Club / Proyecto", "Periodo"]}
          type="y"
          items={[
            { stage: "Inicios en el arco", club: "Toluca · Formación familiar", period: "4 años", href: "#legado" },
            { stage: "Fuerzas básicas", club: "Deportivo Toluca", period: "Sub-17" },
            { stage: "Préstamos", club: "2.ª y 3.ª División", period: "Liga Premier" },
            { stage: "Subcampeón nacional", club: "Club América", period: "Sub-20 · 2023", href: "#galeria" },
            { stage: "Etapa tricampeona", club: "Club América · 3.er portero", period: "Liga MX", href: "#galeria" },
            { stage: "Embajador oficial", club: "Voit México", period: "Oficial", href: "https://mx.voit.com/embajadores/daniel-millan" },
            { stage: "Cofundador", club: "Millán Academy · 6 sedes", period: "3 países", href: "https://millanacademy.com" },
            { stage: "Entrenador y expansión", club: "Toluca · Visión Dubái", period: "2025–2026", href: "#sedes" }
          ]}
        />
      </div>

      <div id="legado" data-webild-section="PerspectiveTiles" data-webild-section-id="PerspectiveTiles-1" data-section="legado">
        <PerspectiveTiles
          heading="Dinastía y Referentes"
          ariaLabel="Familia de porteros y referentes de Daniel Tala Millán"
          moveDuration={1.5}
          pauseDuration={0.9}
          tilt={8}
          items={[
            {
              title: "Daniel «Tala» Millán",
              role: "Portero · Cofundador",
              imageSrc: "https://millanacademy.com/assets/img/gallery/daniel-perfil.jpg?_wi=3",
              imageAlt: "Retrato de Daniel Tala Millán"
            },
            {
              title: "Eduardo Millán",
              role: "Hermano · Entrenador Toluca",
              imageSrc: "https://millanacademy.com/assets/img/gallery/eduardo-perfil.jpg",
              imageAlt: "Retrato de Eduardo Millán, entrenador de porteros"
            },
            {
              title: "Óscar Millán",
              role: "Padre · Ex Potros UAEM",
              imageSrc: "https://millanacademy.com/assets/img/gallery/familia.jpg?_wi=2",
              imageAlt: "Dinastía familiar de porteros Millán"
            },
            {
              title: "Plantel Tricampeón",
              role: "Club América · Liga MX",
              imageSrc: "https://millanacademy.com/assets/img/gallery/campeones.jpg?_wi=2",
              imageAlt: "Generación tricampeona del Club América celebrando"
            },
            {
              title: "Vestidor de Élite",
              role: "Ochoa · Malagón · Cota · Jiménez",
              imageSrc: "https://millanacademy.com/assets/img/gallery/equipo-porteros.jpg?_wi=2",
              imageAlt: "Equipo de porteros del Club América"
            },
            {
              title: "Visión Empresarial",
              role: "Referente: Miguel Layún",
              imageSrc: "https://img.asmedia.epimg.net/resizer/v2/BO3QX4YEDBBW3L2USEGKD5ZDXI.jpeg?auth=1bd175efd8a46cd0ce68ae98e6d75e5bfd80cf0fd54a13c121531a09220c64dd&width=1472&height=828&focal=1001%2C302&_wi=2",
              imageAlt: "Daniel Tala Millán en perfil empresarial"
            }
          ]}
        />
      </div>

      <div id="galeria" data-webild-section="LiquidGlassCarousel" data-webild-section-id="LiquidGlassCarousel-1" data-section="galeria">
        <LiquidGlassCarousel
          title="Momentos en Cancha"
          ariaLabel="Galería en tres dimensiones de Daniel Tala Millán"
          items={[
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/hero-bg.jpg?_wi=2",
              imageAlt: "Daniel Tala Millán en posición de atajada con guantes",
              title: "Bajo los tres palos",
              subtitle: "Reflejos · Portería"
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
              title: "Escudo Azulcrema",
              subtitle: "Estadio · Primera división"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/equipo-porteros.jpg?_wi=3",
              imageAlt: "Grupo de porteros durante entrenamiento en América",
              title: "Vestidor de gigantes",
              subtitle: "Coapa · CDMX"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/calentamiento.jpg?_wi=2",
              imageAlt: "Calentamiento de porteros del Club América",
              title: "Trabajo en Coapa",
              subtitle: "Técnica · Disciplina"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/concentracion.jpg?_wi=2",
              imageAlt: "Concentración del equipo en sesión de entrenamiento",
              title: "Foco total",
              subtitle: "Previo a partido"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/seleccion.jpg?_wi=2",
              imageAlt: "Portero dominando un balón aéreo frente a la afición",
              title: "Dominio aéreo",
              subtitle: "Área · Presencia"
            }
          ]}
        />
      </div>

      <div id="citas" data-webild-section="TiltedQuoteDrift" data-webild-section-id="TiltedQuoteDrift-1" data-section="citas">
        <TiltedQuoteDrift
          title="En sus"
          titleAccent="palabras"
          ariaLabel="Citas cortas de Daniel Tala Millán"
          items={[
            {
              quote: "«De Toluca al mismo vestidor que Memo Ochoa»",
              name: "Tala Millán",
              role: "Club América · AS México",
              tone: "solid"
            },
            {
              quote: "«Un atajadón que me cambió la vida»",
              name: "Tala Millán",
              role: "Prueba en Coapa · AS México",
              tone: "glass"
            },
            {
              quote: "«Inspirado en Miguel Layún fuera de la cancha»",
              name: "Tala Millán",
              role: "Visión empresarial · AS México",
              tone: "solid"
            },
            {
              quote: "«Exportar jugadores y entrenar talento global»",
              name: "Tala Millán",
              role: "Millán Academy · AS México",
              tone: "glass"
            }
          ]}
        />
      </div>

      <div id="preguntas" data-webild-section="ExpandingQuoteCards" data-webild-section-id="ExpandingQuoteCards-1" data-section="preguntas">
        <ExpandingQuoteCards
          heading="Ficha Técnica"
          ariaLabel="Datos concretos de Daniel Tala Millán"
          initialIndex={0}
          items={[
            {
              tag: "01 · Perfil",
              title: "Daniel Millán Santos",
              description: "Portero · Toluca",
              facts: [
                "11 octubre 2003",
                "Toluca de Lerdo, Méx.",
                "1.83 m",
                "Portero",
                "23 años"
              ]
            },
            {
              tag: "02 · Clubes",
              title: "De Toluca a Coapa",
              description: "Liga MX · Sub-20",
              facts: [
                "Deportivo Toluca Sub-17",
                "2.ª y 3.ª División",
                "Club América Sub-20",
                "Club América Sub-23",
                "Tricampeón (3.er portero)",
                "Hasta 1 jul 2025"
              ]
            },
            {
              tag: "03 · Familia",
              title: "Dinastía en el arco",
              description: "Herencia Millán",
              facts: [
                "Óscar Millán (padre)",
                "Eduardo Millán (hermano)",
                "Potros UAEM",
                "Juan Carlos · Erasmo · Héctor"
              ]
            },
            {
              tag: "04 · Proyecto",
              title: "Millán Academy",
              description: "6 sedes · 3 países",
              facts: [
                "Polanco · Metepec",
                "Miami · Los Ángeles · NY",
                "París",
                "Meta: Dubái",
                "Embajador Voit México"
              ]
            }
          ]}
        />
      </div>

      <div id="sedes" data-webild-section="GlobeLocation" data-webild-section-id="GlobeLocation-1" data-section="sedes">
        <GlobeLocation
          title="Sedes Internacionales"
          description="6 sedes · 3 países · Próximo destino: Dubái."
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
              label: "México",
              title: "Polanco",
              lines: ["Ciudad de México"],
              rows: [
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Tel.", value: "+52 722 240 4771" }
              ]
            },
            {
              lat: 19.2519,
              lng: -99.6048,
              label: "México",
              title: "Metepec",
              lines: ["Estado de México"],
              rows: [
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Tel.", value: "+52 722 240 4771" }
              ]
            },
            {
              lat: 25.7617,
              lng: -80.1918,
              label: "EE. UU.",
              title: "Miami",
              lines: ["Florida"],
              rows: [
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Web", value: "millanacademy.com" }
              ]
            },
            {
              lat: 34.0522,
              lng: -118.2437,
              label: "EE. UU.",
              title: "Los Ángeles",
              lines: ["California"],
              rows: [
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Web", value: "millanacademy.com" }
              ]
            },
            {
              lat: 40.7128,
              lng: -74.006,
              label: "EE. UU.",
              title: "Nueva York",
              lines: ["Nueva York"],
              rows: [
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Web", value: "millanacademy.com" }
              ]
            },
            {
              lat: 48.8566,
              lng: 2.3522,
              label: "Francia",
              title: "París",
              lines: ["Île-de-France"],
              rows: [
                { label: "Correo", value: "millanacademymx@gmail.com" },
                { label: "Web", value: "millanacademy.com" }
              ]
            }
          ]}
        />
      </div>

      <div id="contacto" data-webild-section="PhotoOrbitCta" data-webild-section-id="PhotoOrbitCta-1" data-section="contacto">
        <PhotoOrbitCta
          title="Daniel «Tala» Millán"
          ariaLabel="Contacto y redes de Daniel Tala Millán"
          cta={{
            label: "Instagram @talamillans",
            href: "https://www.instagram.com/talamillans/"
          }}
          secondaryCta={{
            label: "Millán Academy",
            href: "https://millanacademy.com"
          }}
          images={[
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/daniel-perfil.jpg?_wi=2",
              imageAlt: "Daniel Tala Millán"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/campeones.jpg?_wi=4",
              imageAlt: "Club América Tricampeón"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/hero-bg.jpg?_wi=4",
              imageAlt: "Daniel Millán en portería"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/retrato-grande.jpg?_wi=3",
              imageAlt: "Retrato con uniforme azulcrema"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/equipo-porteros.jpg?_wi=4",
              imageAlt: "Porteros del Club América"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/eduardo-perfil.jpg?_wi=2",
              imageAlt: "Eduardo Millán"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/seleccion.jpg?_wi=3",
              imageAlt: "Dominio aéreo"
            },
            {
              imageSrc: "https://millanacademy.com/assets/img/gallery/familia.jpg?_wi=3",
              imageAlt: "Familia Millán"
            }
          ]}
        />
      </div>
    </>
  );
}
