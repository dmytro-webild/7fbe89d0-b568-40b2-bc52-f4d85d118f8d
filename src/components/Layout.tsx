import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";
import WindGrassBackground from "@/components/showcase/WindGrassBackground";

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
        <div className="glass-ring-3d -right-[4rem] top-[14%] size-[clamp(14rem,28vw,28rem)] opacity-45" />
        <WindGrassBackground
          colors={["#061007", "#1b441b", "#4d9132"]}
          haze="#000000"
          className="absolute inset-0 h-full w-full bg-transparent"
          ariaLabel="Campo de hierba oscura en el viento"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.16)_45%,rgba(0,0,0,0.42)_100%)]" />
      </div>
      <header data-webild-section="Header">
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
              name: "Sedes",
              href: "#sedes"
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
          className="pb-[5.5rem] min-[880px]:pb-[6.5rem]"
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
                  text: "Sedes",
                  href: "#sedes"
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
