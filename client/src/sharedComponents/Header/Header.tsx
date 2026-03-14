import { NavLink } from "react-router-dom";
import styles from "./Header.module.scss";
import { Layout } from "../Layout";

export const Header = () => {
  const isActiveLink = ({ isActive }) => {
    return `${styles.link} ${isActive ? styles.active : ""}`;
  };
  return (
    <header className={styles.header}>
      <Layout>
        <div>
          <nav className={styles.content}>
            <NavLink to="/" className={isActiveLink}>
              All forms
            </NavLink>
            <NavLink to="create" className={isActiveLink}>
              Create a new form
            </NavLink>
          </nav>
        </div>
      </Layout>
    </header>
  );
};
