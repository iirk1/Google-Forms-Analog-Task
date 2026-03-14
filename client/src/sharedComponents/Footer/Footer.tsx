import styles from "./Footer.module.scss";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>© 2026 Created by Iryna Kohut</p>

      <div className={styles.footer__links}>
        <a
          href="https://github.com/iirk1"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="https:/www.linkedin.com/in/iryna-kohut-555b671bb"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
};
