import { Layout } from "../../sharedComponents/Layout";
import { useGetFormsQuery } from "../../services/api/graphqlApi";
import type { Form } from "../../types/Form";
import styles from "./HomePage.module.scss";
import { Link } from "react-router-dom";
import { Loader } from "../../sharedComponents/Loader";

export const HomePage = () => {
  const { data: forms, isLoading, error } = useGetFormsQuery();

  if (isLoading) return <Loader />;
  if (error) return <Layout>Failed to load forms</Layout>;
  if (!forms || forms.length === 0) return <Layout>No forms available</Layout>;

  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.content}>
          {forms.map((form: Form) => (
            <div key={form.id} className={styles.form__card}>
              <h2 className={styles.title}>{form.title}</h2>
              <p className={styles.desc}>{form.description}</p>
              <div className={styles.buttons}>
                <Link to={`/forms/${form.id}/fill`} className={styles.btn}>
                  Fill out the form
                </Link>
                <Link to={`/forms/${form.id}/responses`} className={styles.btn}>
                  View answers
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};
