import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/confidentialite")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Confidentialité et sécurité — Mascartube" },
      { name: "description", content: "Comment Mascartube collecte, utilise et protège les données de ses utilisateurs." },
    ],
  }),
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="font-display text-lg font-bold text-primary">{title}</h2>
      <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <div className="space-y-6 px-5 pb-10 pt-8">
      <header className="space-y-2">
        <ShieldCheck className="h-8 w-8 text-primary" />
        <h1 className="font-display text-2xl font-bold">Politique de confidentialité et de sécurité</h1>
        <p className="text-xs text-muted-foreground">Dernière mise à jour : 7 décembre 2026</p>
      </header>

      <Section title="1. Qui sommes-nous">
        <p>Mascartube est une application gratuite de streaming musical et de réseau social dédiée à la musique malgache. Cette page explique quelles données nous utilisons et comment nous les protégeons.</p>
      </Section>

      <Section title="2. Données que vous nous confiez">
        <ul className="list-disc space-y-1 pl-5">
          <li>Compte : adresse e-mail, mot de passe, nom affiché et pays.</li>
          <li>Profil : photo, biographie et liens que vous choisissez d'ajouter.</li>
          <li>Contenus : publications, réels, stories, commentaires, morceaux et albums que vous partagez.</li>
          <li>Messages et appels échangés avec d'autres membres.</li>
          <li>Achats d'albums : les informations nécessaires au paiement Mobile Money et au reversement aux artistes.</li>
        </ul>
      </Section>

      <Section title="3. Ce qui est public">
        <p>Votre nom affiché, votre photo, votre biographie, vos publications, réels et morceaux publiés sont visibles par les autres visiteurs. Votre adresse e-mail et votre mot de passe ne sont jamais affichés publiquement. Vos messages privés ne sont visibles que par les participants de la conversation.</p>
      </Section>

      <Section title="4. Pourquoi nous utilisons ces données">
        <ul className="list-disc space-y-1 pl-5">
          <li>Faire fonctionner votre compte, l'écoute, le fil d'actualité et la messagerie.</li>
          <li>Afficher le nombre d'écoutes et de téléchargements aux artistes.</li>
          <li>Traiter les achats et payer les artistes.</li>
          <li>Lutter contre les abus et assurer la sécurité de la communauté.</li>
        </ul>
        <p>Nous ne vendons pas vos données personnelles.</p>
      </Section>

      <Section title="5. Statistiques de visite">
        <p>Pour comprendre l'utilisation du site, nous comptons les pages visitées, la provenance des visiteurs, leur pays, navigateur, système et type d'appareil, le temps passé, la vitesse des pages, les erreurs, les clics sur les boutons et liens, ainsi que certaines actions comme l'écoute d'un morceau.</p>
        <p>Ces statistiques n'utilisent aucun cookie, ne stockent rien sur votre appareil, ne conservent pas votre adresse IP et ne vous identifient pas. Nous enregistrons les clics et autres actions pour chaque visiteur, sauf si votre navigateur envoie un signal Global Privacy Control. Les données détaillées sont gardées 90 jours, les résumés quotidiens un an.</p>
        <p>Lovable collecte ces données pour nous. <a className="text-primary underline" href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">La politique de confidentialité de Lovable</a> explique comment elle les traite.</p>
      </Section>

      <Section title="6. Cookies et stockage sur votre appareil">
        <p>Notre hébergeur dépose un seul cookie strictement nécessaire. Il garantit que chaque page chargée provient de la même version du site. Il ne contient aucune information sur vous et expire sous 7 jours.</p>
        <p>Quand vous êtes connecté, l'application garde votre session dans votre navigateur pour vous éviter de vous reconnecter. Elle peut aussi enregistrer vos préférences (mode économie de données) et les morceaux que vous gardez hors ligne.</p>
      </Section>

      <Section title="7. Sécurité de votre compte">
        <ul className="list-disc space-y-1 pl-5">
          <li>Choisissez un mot de passe unique et ne le partagez jamais.</li>
          <li>Mascartube ne vous demandera jamais votre mot de passe ni votre code Mobile Money par message.</li>
          <li>Déconnectez-vous sur les appareils partagés.</li>
          <li>Téléchargez l'application Android uniquement depuis le lien officiel de la page <Link to="/installer" className="text-primary underline">Installer</Link>.</li>
          <li>Signalez tout contenu ou comportement suspect à l'équipe.</li>
        </ul>
      </Section>

      <Section title="8. Vos droits">
        <p>Vous pouvez modifier votre profil à tout moment, supprimer vos publications, et demander l'accès à vos données ou la suppression de votre compte en contactant l'équipe Mascartube.</p>
      </Section>

      <Section title="9. Modifications">
        <p>Nous pouvons mettre à jour cette politique. La date en haut de la page indique la dernière version.</p>
      </Section>
    </div>
  );
}
