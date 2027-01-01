import RefonteShell from "@/components/RefonteShell";
import styles from "../conditions-generales/conditions.module.css";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Mentions légales",
  description:
    "Mentions légales du site Kaza — Valentin Verdon, aménagement intérieur Côte Basque.",
  path: "/mentions-legales",
  index: false,
});

function MentionsLegalesPage() {
  return (
    <div className="bg-white">
      <article className={`${styles.document} ${styles.legalText}`}>
        <header className={styles.intro}>
          <h1>
            Mentions légales
          </h1>
        </header>

        <section className={styles.section}>
          <h2>
            Éditeur du site
          </h2>
          <p>
            Valentin Verdon — Kaza
            <br />
            Entreprise individuelle (auto-entrepreneur)
            <br />
            6 allée du Professeur Henri Gavel, 64600 Anglet, France
            <br />
            SIRET : 901 380 246 00032
            <br />
            Téléphone : 05 59 56 19 46
            <br />
            Email :{" "}
            <a
              href="mailto:contact@kaza-interieur.fr"
            >
              contact@kaza-interieur.fr
            </a>
          </p>
        </section>

        <section className={styles.section}>
          <h2>
            Directeur de la publication
          </h2>
          <p>
            Valentin Verdon
          </p>
        </section>

        <section className={styles.section}>
          <h2>
            TVA
          </h2>
          <p>
            TVA non applicable, article 293 B du Code général des impôts.
          </p>
        </section>

        <section className={styles.section}>
          <h2>
            Hébergement
          </h2>
          <p>
            Le site est hébergé par :
            <br />
            Vercel Inc.
            <br />
            340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis
            <br />
            Site :{" "}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              vercel.com
            </a>
          </p>
        </section>

        <section className={styles.section}>
          <h2>
            Propriété intellectuelle
          </h2>
          <p>
            L&apos;ensemble des contenus présents sur ce site (textes,
            photographies, logo, éléments graphiques) est la propriété exclusive
            de Valentin Verdon, sauf mention contraire. Toute reproduction,
            représentation ou diffusion, totale ou partielle, sans autorisation
            écrite préalable est interdite.
          </p>
        </section>

        <section className={styles.section} id="credits-photos">
          <h2>
            Crédits photographiques
          </h2>
          <p>
            Les photographies d’illustration issues d’Unsplash présentent des ambiances
            d’intérieur et ne constituent pas des réalisations de Kaza Intérieur.
            Les chantiers de Kaza sont présentés dans la rubrique Réalisations.
          </p>
          <ul>
            <li><a href="https://unsplash.com/photos/modern-living-room-with-beige-furniture-BRgyXJDJKBk" target="_blank" rel="noopener noreferrer">Alef Morais / Unsplash</a></li>
            <li><a href="https://unsplash.com/photos/modern-kitchen-with-walnut-cabinets-6nKmXEreRqI" target="_blank" rel="noopener noreferrer">Antoine Pouligny / Unsplash</a></li>
            <li><a href="https://unsplash.com/photos/spacious-living-room-and-kitchen-with-wooden-built-in-shelves-p_9w69xML7o" target="_blank" rel="noopener noreferrer">Clay Banks / Unsplash</a></li>
            <li><a href="https://unsplash.com/photos/walk-in-closet-with-wooden-shelves-eS5kmDAIhbw" target="_blank" rel="noopener noreferrer">PAINTIT / Unsplash</a></li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>
            Assurances
          </h2>
          <p>
            Valentin Verdon dispose d&apos;une assurance responsabilité civile
            professionnelle et d&apos;une garantie décennale pour l&apos;ensemble
            de ses interventions.
          </p>
        </section>

        <section className={styles.section}>
          <h2>
            Médiation de la consommation
          </h2>
          <p>
            Conformément à l&apos;article L.612-1 du Code de la consommation,
            tout consommateur a le droit de recourir gratuitement à un médiateur
            de la consommation en vue de la résolution amiable d&apos;un litige.
            Après une réclamation écrite préalable restée sans solution, le
            consommateur peut saisir le CM2C - Centre de la Médiation de la
            Consommation de Conciliateurs de Justice, 49 rue de Ponthieu, 75008
            Paris, par email à declarer-un-litige@cm2c.net ou sur le site :{" "}
            <a
              href="https://www.cm2c.net"
              target="_blank"
              rel="noopener noreferrer"
            >
              cm2c.net
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2>
            Contact
          </h2>
          <p>
            Pour toute question relative au site :{" "}
            <a
              href="mailto:contact@kaza-interieur.fr"
            >
              contact@kaza-interieur.fr
            </a>
          </p>
        </section>
      </article>
    </div>
  );
}

export default function Page() { return <RefonteShell className="metier-page legacy-page"><MentionsLegalesPage /></RefonteShell>; }
