import { useParams } from "react-router-dom";
import { Layout } from "../../sharedComponents/Layout";
import styles from "./FormResponsesPage.module.scss";
import { useGetFormResponsesQuery } from "../../services/api/graphqlApi";
import { Loader } from "../../sharedComponents/Loader";
import type { Answer, UserResponse } from "../../types/Response";

export const FormResponsesPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: form, isLoading } = useGetFormResponsesQuery(id!);

  if (isLoading) return <Loader />;
  if (!form || !form.responses) return <p>No replies yet.</p>;

  return (
    <Layout>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Results for: {form.title}</h1>

        {form.responses.map((resp: UserResponse, index: number) => (
          <div key={resp.id} className={styles.responseCard}>
            <h3 className={styles.answerNumber}>Answer №{index + 1}</h3>
            <hr />
            {resp.answers.map((answer: Answer) => {
              const questionText =
                form.questions.find((q) => q.id === answer.questionId)?.title ||
                "Question deleted";

              return (
                <div key={answer.questionId} className={styles.answerRow}>
                  <span className={styles.questionLabel}>{questionText}:</span>
                  <span className={styles.answerValue}>{answer.value}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </Layout>
  );
};
