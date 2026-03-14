import { useState } from "react";
import { Layout } from "../../sharedComponents/Layout";
import { QuestionType, type Question } from "../../types/Question";
import styles from "./CreateFormPage.module.scss";
import { useCreateFormMutation } from "../../services/api/graphqlApi";

export const CreateFormPage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [createForm, { isLoading }] = useCreateFormMutation();

  const addQuestion = () => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      type: QuestionType.TEXT,
      title: "",
      options: [],
    };

    setQuestions((prev) => [...prev, newQuestion]);
  };

  const deleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const updateQuestion = (
    index: number,
    field: keyof Question,
    value: string
  ) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const addOption = (qIndex: number) => {
    const updated = [...questions];
    updated[qIndex].options = [...updated[qIndex].options, ""];
    setQuestions(updated);
  };

  const updateOption = (qIndex: number, optIndex: number, value: string) => {
    const updated = [...questions];
    const options = [...updated[qIndex].options];
    options[optIndex] = value;

    updated[qIndex].options = options;
    setQuestions(updated);
  };

  const isFormValid = () => {
    if (!title.trim()) return false;
    if (!description.trim()) return false;

    for (const q of questions) {
      if (!q.title.trim()) return false;

      if (
        q.type === QuestionType.MULTIPLE_CHOICE ||
        q.type === QuestionType.CHECKBOX
      ) {
        if (q.options.some((opt) => !opt.trim())) {
          return false;
        }
      }
    }

    return true;
  };

  const handleSave = async () => {
    setIsSubmitted(true);

    if (!isFormValid()) return;

    const questionsForServer = questions.map(({ id, ...rest }) => rest);

    try {
      await createForm({
        title,
        description,
        questions: questionsForServer,
      }).unwrap();

      setTitle("");
      setDescription("");
      setQuestions([]);
      setIsSubmitted(false);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <Layout>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Create a new Form</h1>

        <div className={styles.main__form}>
          <input
            className={isSubmitted && !title.trim() ? styles.invalid : ""}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Name of form"
          />

          <textarea
            className={isSubmitted && !description.trim() ? styles.invalid : ""}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
          />
        </div>

        <div className={styles.questions__list}>
          {questions.map((q, index) => (
            <div key={q.id} className={styles.question__card}>
              <div className={styles.question__row}>
                <input
                  className={
                    isSubmitted && !q.title.trim() ? styles.invalid : ""
                  }
                  type="text"
                  placeholder="Question text"
                  value={q.title}
                  onChange={(e) =>
                    updateQuestion(index, "title", e.target.value)
                  }
                />

                <select
                  value={q.type}
                  onChange={(e) =>
                    updateQuestion(
                      index,
                      "type",
                      e.target.value as QuestionType
                    )
                  }
                >
                  {Object.values(QuestionType).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>

                <button
                  className={styles.delete}
                  onClick={() => deleteQuestion(q.id)}
                >
                  X
                </button>
              </div>

              {(q.type === QuestionType.MULTIPLE_CHOICE ||
                q.type === QuestionType.CHECKBOX) && (
                <div className={styles.options__section}>
                  {q.options.map((opt, optIndex) => (
                    <input
                      key={optIndex}
                      className={
                        isSubmitted && !opt.trim() ? styles.invalid : ""
                      }
                      type="text"
                      placeholder={`Option ${optIndex + 1}`}
                      value={opt}
                      onChange={(e) =>
                        updateOption(index, optIndex, e.target.value)
                      }
                    />
                  ))}

                  <button onClick={() => addOption(index)}>+ Add Option</button>
                </div>
              )}
            </div>
          ))}
        </div>

        <button className={styles.addQuestion} onClick={addQuestion}>
          Add question
        </button>

        <div className={styles.form__footer}>
          <button
            disabled={isLoading}
            className={styles.saveForm}
            onClick={handleSave}
          >
            Save Form
          </button>
        </div>
      </div>
    </Layout>
  );
};
