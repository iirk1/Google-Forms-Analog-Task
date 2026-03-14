import { Layout } from "../Layout";
import styles from "./Loader.module.scss";

export const Loader = () => {
  return (
    <Layout>
      <div className={styles.wrapper}>
        <div className={styles.spinner}></div>
      </div>
    </Layout>
  );
};
