import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="plain" data-pattern="columns">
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
