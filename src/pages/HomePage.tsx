import LaptopScroll from "@/components/showcase/LaptopScroll";
import SkewMarqueeCta from "@/components/library/scenes/cta/SkewMarqueeCta";
import PhotoArcStats from "@/components/showcase/PhotoArcStats";
import DirectionalListHover from "@/components/library/osmo/hover/DirectionalListHover";
import PerspectiveTiles from "@/components/showcase/PerspectiveTiles";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import TiltedQuoteDrift from "@/components/showcase/TiltedQuoteDrift";
import ExpandingQuoteCards from "@/components/showcase/ExpandingQuoteCards";
import GlobeLocation from "@/components/showcase/GlobeLocation";
import PhotoOrbitCta from "@/components/showcase/PhotoOrbitCta";
import TrainingGlassCta from "@/components/showcase/TrainingGlassCta";
import TopTrainingBanner from "@/components/navbars/TopTrainingBanner";
import MorphingDockMenu from "@/components/showcase/MorphingDockMenu";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="LaptopScroll" data-webild-section-id="LaptopScroll-1" data-section="home">
        <LaptopScroll
          brand="Tala Millán"
          title="Daniel «Tala» Millán"
          description={"Portero · Tricampeón Club América · Empresario · Atleta · Toluca FC\nEntrenador · Fundador · Millán Academy"}
          stats={[
            { value: "23", label: "Años" },
            { value: "1.87", label: "Estatura (m)" },
            { value: "7", label: "Sedes Globales" }
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798254845742-hvi508od.jpg"
          imageAlt="Daniel Tala Millán sosteniendo la medalla de campeón de la Liga MX"
          primaryButton={{ text: "Trayectoria", href: "#trayectoria" }}
          secondaryButton={{ text: "Sedes", href: "#sedes" }}
          trainingBanner={{
            text: "Entrena conmigo 1 a 1",
            ctaText: "Ir a sesiones",
            href: "#entrena"
          }}
          ariaLabel="Daniel Tala Millán, portero profesional"
        />
      </div>

      <div id="ticker" data-webild-section="SkewMarqueeCta" data-webild-section-id="SkewMarqueeCta-1" data-section="ticker">
        <SkewMarqueeCta
          text="TRICAMPEÓN AMÉRICA · SUB-20 2023 · EX EMBAJADOR VOIT"
          secondaryText="TOLUCA · CDMX · MIAMI · DALLAS · LA · NY · PARÍS"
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
            { value: "1.87 m", label: "Estatura", detail: "Portero · Perfil ambidiestro" },
            { value: "3×", label: "Tricampeón", detail: "Club América · Liga MX · Primera División de México" },
            { value: "2", label: "Formación", detail: "Deportivo Toluca y Club América" },
            { value: "7", label: "Sedes", detail: "México · EE. UU. · Francia" },
            { value: "2025", label: "Nueva etapa", detail: "Entrenador · Ex embajador Voit" }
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

      <div id="sedes" data-webild-section="GlobeLocation" data-webild-section-id="GlobeLocation-1" data-section="sedes">
        <GlobeLocation
          title="Sedes Internacionales"
          description="7 sedes · 3 países · Próximo destino: Dubái."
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
              lat: 32.7767,
              lng: -96.797,
              label: "EE. UU.",
              title: "Dallas",
              lines: ["Texas"],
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

      <div id="trayectoria" data-webild-section="DirectionalListHover" data-webild-section-id="DirectionalListHover-1" data-section="trayectoria">
        <DirectionalListHover
          title="Trayectoria"
          ariaLabel="Trayectoria deportiva y empresarial de Daniel Tala Millán"
          headers={["Etapa", "Club / Proyecto", "Periodo"]}
          type="y"
          className="pb-[clamp(1.5rem,3vw,2.5rem)]"
          items={[
            { stage: "Inicios en el arco", club: "Toluca", period: "4 años" },
            { stage: "Fuerzas básicas", club: "Deportivo Toluca · Sub-17", period: "13 a 17 años" },
            { stage: "Fuerzas básicas", club: "Club América", period: "17 a 22 años", href: "#galeria" },
            { stage: "Préstamos", club: "2.ª y 3.ª División", period: "Liga Premier" },
            { stage: "Formación", club: "Deportivo Toluca y Club América", period: "Desde los 3 años hasta la actualidad", href: "#galeria" },
            { stage: "Etapa tricampeona", club: "Club América · 3.er portero · Primera División de México", period: "Liga MX", href: "#galeria" },
            { stage: "Ex embajador oficial", club: "Voit México", period: "Etapa previa", href: "https://mx.voit.com/embajadores/daniel-millan" },
            { stage: "Fundador", club: "Millán Academy · 7 sedes", period: "3 países", href: "https://millanacademy.com" },
            { stage: "Entrenador y expansión", club: "Toluca · Visión Dubái", period: "2025–2026", href: "#sedes" }
          ]}
        />
      </div>

      <div id="entrena-banner" data-webild-section="TopTrainingBanner" data-webild-section-id="TopTrainingBanner-1" data-section="entrena-banner">
        <TopTrainingBanner
          text="Entrena conmigo 1 a 1"
          ctaText="Ir a sesiones"
          href="#entrena"
        />
      </div>

      <div id="referentes" data-webild-section="PerspectiveTiles" data-webild-section-id="PerspectiveTiles-1" data-section="referentes">
        <PerspectiveTiles
          heading="Referentes y Élite"
          ariaLabel="Referentes y etapa profesional de Daniel Tala Millán"
          moveDuration={1.5}
          pauseDuration={0.9}
          tilt={8}
          items={[
            {
              title: "Daniel «Tala» Millán",
              role: "Portero · Fundador",
              imageSrc: "https://millanacademy.com/assets/img/gallery/daniel-perfil.jpg?_wi=3",
              imageAlt: "Retrato de Daniel Tala Millán"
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
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798260160952-oe7tcowy.jpg",
              imageAlt: "Daniel Tala Millán junto a Miguel Layún en visión empresarial"
            },
            {
              title: "Entrevistas con Presidentes Municipales",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798260348264-tczbyzna.jpg",
              imageAlt: "Daniel Tala Millán estrechando la mano en una entrevista con un presidente municipal",
              imagePosition: "50% 42%"
            },
            {
              title: "Entrenador de Porteros Toluca FC",
              role: "Toluca FC",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798261250730-rheco21l.jpg?_wi=1",
              imageAlt: "Daniel Tala Millán en cancha como entrenador de porteros del Toluca FC",
              imagePosition: "50% 28%"
            },
            {
              title: "Entrenador de Porteros Toluca FC",
              role: "Toluca FC · Cancha",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798261250732-n1ymdhod.jpg?_wi=1",
              imageAlt: "Daniel Tala Millán junto a un guardameta del Toluca FC frente a la portería",
              imagePosition: "50% 60%"
            },
            {
              title: "Experiencia con porteros de talla mundial",
              role: "Como Jorge Campos y Ochoa",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798262138405-02k5qczy.jpg?_wi=1",
              imageAlt: "Daniel Tala Millán junto a Jorge Campos y cuerpo técnico",
              imagePosition: "50% 22%"
            },
            {
              title: "Vivencias con la élite",
              role: "Memo Ochoa",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798262305314-vjdz7kra.jpg?_wi=1",
              imageAlt: "Daniel Tala Millán en entrenamiento junto a Memo Ochoa en Club América",
              imagePosition: "50% 18%"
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
              imagePosition: "50% 45%",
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
              imagePosition: "50% 45%",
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
              imagePosition: "50% 88%",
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
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798261250730-rheco21l.jpg?_wi=2",
              imageAlt: "Daniel Tala Millán en cancha como entrenador de porteros del Toluca FC",
              imagePosition: "50% 28%",
              title: "Entrenador de Porteros Toluca FC",
              subtitle: "Trabajo en cancha · Toluca FC"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798261250732-n1ymdhod.jpg?_wi=2",
              imageAlt: "Daniel Tala Millán junto a un guardameta del Toluca FC frente a la portería",
              imagePosition: "50% 60%",
              title: "Entrenador de Porteros Toluca FC",
              subtitle: "Portería · Toluca FC"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798262138405-02k5qczy.jpg?_wi=2",
              imageAlt: "Daniel Tala Millán junto a Jorge Campos y cuerpo técnico",
              imagePosition: "50% 22%",
              title: "Experiencia con porteros de talla mundial",
              subtitle: "Como Jorge Campos y Ochoa"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NzXlWDjuJWFRxKdQbyrXw9LhMH/uploaded-1798262305314-vjdz7kra.jpg?_wi=2",
              imageAlt: "Daniel Tala Millán en entrenamiento junto a Memo Ochoa en Club América",
              imagePosition: "50% 18%",
              title: "Vivencias con la élite",
              subtitle: "Memo Ochoa"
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
                "1.87 m",
                "Portero",
                "23 años"
              ]
            },
            {
              tag: "02 · Clubes",
              title: "De Toluca a Coapa",
              description: "Liga MX · Sub-20",
              facts: [
                "Deportivo Toluca Sub-17 (13–17 años)",
                "2.ª y 3.ª División",
                "Club América (17–22 años)",
                "Club América Sub-20",
                "Club América Sub-23",
                "Tricampeón · Primera División de México (3.er portero)",
                "Hasta 1 jul 2025"
              ]
            },
            {
              tag: "03 · Proyecto",
              title: "Millán Academy",
              description: "7 sedes · 3 países",
              facts: [
                "Polanco · Metepec",
                "Miami · Dallas · Los Ángeles · NY",
                "París",
                "Meta: Dubái",
                "Ex embajador Voit México"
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
              imageSrc: "https://millanacademy.com/assets/img/gallery/seleccion.jpg?_wi=3",
              imageAlt: "Dominio aéreo"
            }
          ]}
        />
      </div>

      <div id="entrena" data-webild-section="TrainingGlassCta" data-webild-section-id="TrainingGlassCta-1" data-section="entrena">
        <TrainingGlassCta
          eyebrow="Sesiones 1a1"
          title="Entrena conmigo 1a1"
          description="Escríbeme directo por WhatsApp para agendar tu entrenamiento personalizado."
          phoneDisplay="+52 722 240 4771"
          whatsappHref="https://wa.me/527222404771?text=Hola%20Tala%2C%20quiero%20entrenar%20contigo%201a1."
          ctaLabel="Enviar WhatsApp"
          ariaLabel="Entrena conmigo 1a1 por WhatsApp"
        />
      </div>

      <div id="menu-inferior" data-webild-section="MorphingDockMenu" data-webild-section-id="MorphingDockMenu-1" data-section="menu-inferior">
        <MorphingDockMenu
          brandName="Tala Millán"
          homeHref="#home"
          openLabel="Menú"
          closeLabel="Cerrar"
          ariaLabel="Menú inferior de navegación"
          pages={[
            { label: "Inicio", href: "#home" },
            { label: "Biografía", href: "#biografia" },
            { label: "Sedes", href: "#sedes" },
            { label: "Trayectoria", href: "#trayectoria" },
            { label: "Referentes", href: "#referentes" },
            { label: "Galería", href: "#galeria" },
            { label: "Citas", href: "#citas" },
            { label: "Ficha", href: "#preguntas" },
            { label: "Entrena 1a1", href: "#entrena" }
          ]}
          socials={[
            { label: "Instagram", href: "https://www.instagram.com/talamillans/" },
            { label: "Millán Academy", href: "https://millanacademy.com" },
            { label: "AS México", href: "https://mexico.as.com/futbol/futbol-mexicano/tala-millan-el-portero-tricampeon-con-america-que-dejo-el-futbol-para-convertirse-en-empresario-internacional-f202605-n/" }
          ]}
        />
      </div>
    </>
  );
}
