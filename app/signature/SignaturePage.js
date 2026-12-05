import Image from "next/image";
import Link from "next/link";
import styles from "./Signature.module.css";

const messages = {
  success: {
    icon: "✓",
    fr: {
      title: "Signature effectuée",
      text: "Vous avez terminé votre étape de signature électronique. Nous vous remercions pour votre confiance et votre collaboration."
    },
    en: {
      title: "Signature completed",
      text: "You have completed your electronic signing step. Thank you for your trust and cooperation."
    }
  },
  declined: {
    icon: "×",
    fr: {
      title: "Signature refusée",
      text: "Vous avez refusé de signer le document. Notre équipe reste à votre disposition pour toute clarification."
    },
    en: {
      title: "Signature declined",
      text: "You have declined to sign the document. Our team remains available should you require any clarification."
    }
  },
  pending: {
    icon: "…",
    fr: {
      title: "Signature reportée",
      text: "Vous avez choisi de signer le document ultérieurement. Vous pourrez reprendre la procédure depuis votre invitation Zoho Sign, tant qu'elle reste valide."
    },
    en: {
      title: "Signature postponed",
      text: "You have chosen to sign the document later. You may resume the process using your Zoho Sign invitation while it remains valid."
    }
  }
};

export function SignaturePage({ status }) {
  const message = messages[status];

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <Image
          src="/brand/entities/gk-global-group-sarlu.png"
          alt="GK GLOBAL GROUP"
          width={240}
          height={180}
          className={styles.logo}
          priority
        />

        <div className={styles.line} />

        <div
          className={`${styles.icon} ${styles[status]}`}
          aria-hidden="true"
        >
          {message.icon}
        </div>

        <section lang="fr" className={styles.message}>
          <h1>{message.fr.title}</h1>
          <p>{message.fr.text}</p>
        </section>

        <div className={styles.separator} />

        <section lang="en" className={styles.message}>
          <h2>{message.en.title}</h2>
          <p>{message.en.text}</p>
        </section>

        <div className={styles.actions}>
          <Link href="/?lang=fr" className={styles.button}>
            Retour à l'accueil
          </Link>

          <Link href="/?lang=en" className={styles.button}>
            Back to homepage
          </Link>
        </div>

        <a
          href="mailto:gk.contactus@gkgroup.app"
          className={styles.contact}
        >
          gk.contactus@gkgroup.app
        </a>

        <footer className={styles.footer}>
          <strong>GK GLOBAL GROUP</strong>
          <span>Global Business Without Borders</span>
        </footer>
      </section>
    </main>
  );
}