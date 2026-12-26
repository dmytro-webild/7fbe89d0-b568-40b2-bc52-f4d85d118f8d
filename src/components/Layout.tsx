import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import TopTrainingBanner from "@/components/navbars/TopTrainingBanner";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="plain" data-pattern="columns">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
        <div
          className="absolute -left-[12%] top-[8%] size-[42vw] min-w-[18rem] max-w-[44rem] rounded-full opacity-55 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(57, 255, 20, 0.34) 0%, rgba(16, 92, 8, 0.16) 45%, transparent 72%)" }}
        />
        <div
          className="absolute -right-[14%] top-[42%] size-[46vw] min-w-[20rem] max-w-[48rem] rounded-full opacity-50 blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(57, 255, 20, 0.28) 0%, rgba(14, 80, 10, 0.14) 48%, transparent 74%)" }}
        />
        <div
          className="absolute bottom-[-12%] left-[22%] size-[40vw] min-w-[18rem] max-w-[42rem] rounded-full opacity-45 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(57, 255, 20, 0.26) 0%, rgba(12, 70, 8, 0.12) 50%, transparent 74%)" }}
        />
        <div className="glass-orb left-[6%] top-[24%] size-[clamp(7rem,13vw,13rem)] opacity-70" />
        <div className="glass-orb right-[7%] top-[62%] size-[clamp(9rem,16vw,17rem)] opacity-60 [animation-delay:-4s]" />
        <div className="glass-ring-3d -right-[4rem] top-[14%] size-[clamp(14rem,28vw,28rem)] opacity-45" />
      </div>
      <header data-webild-section="Header">
        <TopTrainingBanner
          text="Entrena conmigo 1 a 1"
          ctaText="Ir a sesiones"
          href="#entrena"
        />
        <NavbarYellowTile
          brand="Tala Millán"
          navItems={[
            {
              name: "Inicio",
              href: "#home"
            },
            {
              name: "Biografía",
              href: "#biografia"
            },
            {
              name: "Trayectoria",
              href: "#trayectoria"
            },
            {
              name: "Referentes",
              href: "#referentes"
            },
            {
              name: "Galería",
              href: "#galeria"
            },
            {
              name: "Citas",
              href: "#citas"
            },
            {
              name: "Ficha",
              href: "#preguntas"
            },
            {
              name: "Sedes",
              href: "#sedes"
            },
            {
              name: "Entrena 1a1",
              href: "#entrena"
            }
          ]}
          cta={{
            text: "Instagram »",
            href: "#contacto"
          }}
          socials={[
            {
              text: "Instagram",
              href: "https://www.instagram.com/talamillans/"
            },
            {
              text: "Millán Academy",
              href: "https://millanacademy.com"
            },
            {
              text: "AS México",
              href: "https://mexico.as.com/futbol/futbol-mexicano/tala-millan-el-portero-tricampeon-con-america-que-dejo-el-futbol-para-convertirse-en-empresario-internacional-f202605-n/"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="Daniel «Tala» Millán"
          columns={[
            {
              title: "Sitio",
              links: [
                {
                  text: "Inicio",
                  href: "#home"
                },
                {
                  text: "Biografía",
                  href: "#biografia"
                },
                {
                  text: "Trayectoria",
                  href: "#trayectoria"
                },
                {
                  text: "Referentes",
                  href: "#referentes"
                },
                {
                  text: "Galería",
                  href: "#galeria"
                },
                {
                  text: "En sus palabras",
                  href: "#citas"
                },
                {
                  text: "Ficha técnica",
                  href: "#preguntas"
                },
                {
                  text: "Sedes",
                  href: "#sedes"
                },
                {
                  text: "Entrena 1a1",
                  href: "#entrena"
                }
              ]
            },
            {
              title: "Enlaces",
              links: [
                {
                  text: "Instagram @talamillans",
                  href: "https://www.instagram.com/talamillans/"
                },
                {
                  text: "Millán Academy",
                  href: "https://millanacademy.com"
                },
                {
                  text: "Transfermarkt",
                  href: "https://www.transfermarkt.mx/daniel-millan/profil/spieler/1132526"
                },
                {
                  text: "Ex embajador Voit",
                  href: "https://mx.voit.com/embajadores/daniel-millan"
                }
              ]
            },
            {
              title: "Contacto",
              links: [
                {
                  text: "millanacademymx@gmail.com",
                  href: "mailto:millanacademymx@gmail.com"
                },
                {
                  text: "+52 722 240 4771",
                  href: "tel:+527222404771"
                },
                {
                  text: "WhatsApp 1a1",
                  href: "https://wa.me/527222404771?text=Hola%20Tala%2C%20quiero%20entrenar%20contigo%201a1."
                },
                {
                  text: "Toluca, Edo. Méx.",
                  href: "#contacto"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 Daniel «Tala» Millán · Perfil biográfico y deportivo.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "@talamillans",
              href: "https://www.instagram.com/talamillans/"
            },
            {
              text: "AS México",
              href: "https://mexico.as.com/futbol/futbol-mexicano/tala-millan-el-portero-tricampeon-con-america-que-dejo-el-futbol-para-convertirse-en-empresario-internacional-f202605-n/"
            }
          ]}
        />
      </footer>
    </div>
  );
}
