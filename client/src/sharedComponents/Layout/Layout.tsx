import type { FC } from "react";
import styles from "./Layout.module.scss";

type Props = {
  children: React.ReactNode;
};
export const Layout: FC<Props> = ({ children }) => {
  return <div className={styles.container}>{children}</div>;
};
