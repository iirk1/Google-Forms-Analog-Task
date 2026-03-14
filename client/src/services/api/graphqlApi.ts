import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Form, FormResponse } from "../../types/Form";
import type {
  GetFormResponsesServerResponse,
  TransformedFormResponses,
} from "../../types/Response";

export const formsApi = createApi({
  reducerPath: "formsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:4000/" }),
  tagTypes: ["Forms", "Responses"],
  endpoints: (build) => ({
    getForms: build.query<Form[], void>({
      query: () => ({
        url: "graphql",
        method: "POST",
        body: {
          query: `
          query {
            forms {
                id
                title
                description
              }
            }`,
        },
      }),
      transformResponse: (response: FormResponse) => response.data.forms,
      providesTags: ["Forms"],
    }),

    createForm: build.mutation<Form[], Form[]>({
      query: (formData) => ({
        url: "graphql",
        method: "POST",
        body: {
          query: `
            mutation CreateForm($title: String!, $description: String, $questions: [QuestionInput]) {
              createForm(title: $title, description: $description, questions: $questions) {
                id
                title
              }
            }
          `,
          variables: formData,
        },
      }),
      invalidatesTags: ["Forms"],
    }),

    getFormById: build.query<Form, string>({
      query: (id) => ({
        url: "graphql",
        method: "POST",
        body: {
          query: `
          query getForm($id: ID!){
            form(id: $id) {
              id
              title
              description
              questions {
                id
                type
                title
                options
              }
            }
          }`,
          variables: { id },
        },
      }),
      transformResponse: (response: { data: { form: Form } }) =>
        response.data.form,
    }),

    submitResponse: build.mutation<void, { formId: string; answers: object[] }>(
      {
        query: ({ formId, answers }) => ({
          url: "graphql",
          method: "POST",
          body: {
            query: `
        mutation SubmitResponse($fId: ID!, $ans: [AnswerInput]) {
          submitResponse(formId: $fId, answers: $ans) {
            id
          }
        }
      `,
            variables: {
              fId: formId,
              ans: answers,
            },
          },
        }),
        invalidatesTags: ["Responses"],
      }
    ),

    getFormResponses: build.query<TransformedFormResponses, string>({
      query: (formId) => ({
        url: "graphql",
        method: "POST",
        body: {
          query: `
        query GetFormAndAnswers($fId: ID!) {
          form(id: $fId) {
            id
            title
            questions {
              id
              title
            }
          }
          answers(formId: $fId) {
            id
            answers {
              questionId
              value
            }
          }
        }
      `,
          variables: { fId: formId },
        },
      }),
      providesTags: ["Responses"],
      transformResponse: (
        response: GetFormResponsesServerResponse
      ): TransformedFormResponses => {
        console.log("Raw Response:", response);
        return {
          title: response.data?.form?.title || "Without name",
          questions: response.data?.form?.questions || [],
          responses: response.data?.answers || [],
        };
      },
    }),
  }),
});

export const {
  useGetFormsQuery,
  useCreateFormMutation,
  useGetFormByIdQuery,
  useSubmitResponseMutation,
  useGetFormResponsesQuery,
} = formsApi;
