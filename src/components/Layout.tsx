import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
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
        <NavbarYellowTile
          brand="Elite Keepers"
          navItems={[
            {
              name: "Inicio",
              href: "#home"
            },
            {
              name: "Filosofía",
              href: "#statement-highlight-quote-1"
            },
            {
              name: "Servicios",
              href: "#services"
            },
            {
              name: "Entrenadores",
              href: "#team-saturate-cards"
            },
            {
              name: "Galería",
              href: "#galeria"
            },
            {
              name: "Preguntas",
              href: "#faq-highlight-rows"
            }
          ]}
          cta={{
            text: "Únete Ahora »",
            href: "#cta-checker-flag-1"
          }}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="Elite Keepers"
          columns={[
            {
              title: "Academia",
              links: [
                {
                  text: "Inicio",
                  href: "#home"
                },
                {
                  text: "Filosofía",
                  href: "#statement-highlight-quote-1"
                },
                {
                  text: "Servicios",
                  href: "#services"
                },
                {
                  text: "Entrenadores",
                  href: "#team-saturate-cards"
                },
                {
                  text: "Galería",
                  href: "#galeria"
                },
                {
                  text: "Contacto",
                  href: "#cta-checker-flag-1"
                }
              ]
            },
            {
              title: "Síguenos",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "YouTube",
                  href: "#"
                },
                {
                  text: "Twitter",
                  href: "#"
                }
              ]
            },
            {
              title: "Contacto",
              links: [
                {
                  text: "info@elitekeepers.com",
                  href: "mailto:info@elitekeepers.com"
                },
                {
                  text: "Call us",
                  href: "#cta-checker-flag-1"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 Elite Keepers. Todos los derechos reservados.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Política de privacidad",
              href: "#"
            },
            {
              text: "Términos y condiciones",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
