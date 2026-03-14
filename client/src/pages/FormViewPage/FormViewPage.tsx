import { useParams } from "react-router-dom";
import { useState } from "react";
import {
  useGetFormByIdQuery,
  useSubmitResponseMutation,
} from "../../services/api/graphqlApi";
import { Layout } from "../../sharedComponents/Layout";
import styles from "./FormViewPage.module.scss";
import { Loader } from "../../sharedComponents/Loader";

export const FormViewPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: form, isLoading } = useGetFormByIdQuery(id!);
  const [submitResponse, { isLoading: isSubmitting }] =
    useSubmitResponseMutation();

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showErrors, setShowErrors] = useState(false);

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async () => {
    const allAnswered = form?.questions.every(
      (q) => answers[q.id] && answers[q.id].trim() !== ""
    );

    if (!allAnswered) {
      setShowErrors(true);
      return;
    }

    const formattedAnswers = Object.entries(answers).map(([qId, val]) => ({
      questionId: qId,
      value: val,
    }));

    try {
      await submitResponse({ formId: id!, answers: formattedAnswers }).unwrap();

      setAnswers({});
      setShowErrors(false);
      alert("The response were sent succesfully !");
    } catch (err) {
      console.error("Error during sending:", err);
    }
  };

  if (isLoading) return <Loader />;
  if (!form) return <p>Form not found</p>;

  return (
    <Layout>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>{form.title}</h1>
        <p className={styles.desc}>{form.description}</p>

        {form.questions.map((q) => {
          const isInvalid =
            showErrors && (!answers[q.id] || answers[q.id].trim() === "");

          return (
            <div
              key={q.id}
              className={`${styles.question__block} ${
                isInvalid ? styles.error : ""
              }`}
              style={
                isInvalid
                  ? {
                      border: "1px solid red",
                      padding: "10px",
                    }
                  : {}
              }
            >
              <p>
                <strong>{q.title}</strong>
              </p>

              {q.type === "TEXT" && (
                <input
                  type="text"
                  value={answers[q.id] || ""}
                  placeholder="Write your answer..."
                  onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                />
              )}

              {q.type === "MULTIPLE_CHOICE" && (
                <div>
                  {q.options?.map((opt, i) => (
                    <label key={i} style={{ display: "block" }}>
                      <input
                        type="radio"
                        name={q.id}
                        value={opt}
                        checked={answers[q.id] === opt}
                        onChange={(e) =>
                          handleAnswerChange(q.id, e.target.value)
                        }
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              )}

              {q.type === "CHECKBOX" && (
                <div>
                  {q.options?.map((opt, i) => {
                    const currentArray = answers[q.id]
                      ? answers[q.id].split(", ")
                      : [];
                    return (
                      <label key={i} style={{ display: "block" }}>
                        <input
                          type="checkbox"
                          value={opt}
                          checked={currentArray.includes(opt)}
                          onChange={(e) => {
                            const newAnswers = e.target.checked
                              ? [...currentArray, opt]
                              : currentArray.filter((a) => a !== opt);
                            handleAnswerChange(q.id, newAnswers.join(", "));
                          }}
                        />
                        {opt}
                      </label>
                    );
                  })}
                </div>
              )}

              {q.type === "DATE" && (
                <input
                  type="date"
                  value={answers[q.id] || ""}
                  onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                />
              )}
            </div>
          );
        })}

        <button
          className={styles.submitBtn}
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Submit"}
        </button>
      </div>
    </Layout>
  );
};
