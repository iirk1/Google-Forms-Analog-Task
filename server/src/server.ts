import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

const forms = [
  {
    id: "sxnj2k2m3kl3",
    title: "Favorite Food Survey",
    description:
      "This survey helps us learn about your favorite foods and eating habits. It only takes a minute to complete.",
    questions: [
      {
        id: "asd1",
        type: "TEXT",
        title: "What is your favorite dish?",
        options: [],
      },
      {
        id: "asd12",
        type: "MULTIPLE_CHOICE",
        title: "What meal do you enjoy the most?",
        options: ["Breakfast", "Lunch", "Dinner", "Snacks"],
      },
      {
        id: "asd14",
        type: "CHECKBOX",
        title: "Which of these foods do you like?",
        options: ["Pizza", "Sushi", "Burgers", "Pasta", "Salad"],
      },
      {
        id: "asd1d",
        type: "MULTIPLE_CHOICE",
        title: "How often do you eat fast food?",
        options: [
          "Every day",
          "A few times a week",
          "Once a week",
          "Rarely",
          "Never",
        ],
      },
      {
        id: "asd1sc",
        type: "TEXT",
        title: "What food would you like to try in the future?",
        options: [],
      },
    ],
  },
];
const responses = [];

const typeDefs = `#graphql
  enum QuestionType {
    TEXT
    MULTIPLE_CHOICE
    CHECKBOX
    DATE
  }

  type Question {
    id: ID!
    type: QuestionType!
    title: String!
    options: [String]
  }

  type Form {
    id: ID!
    title: String!
    description: String
    questions: [Question]
  }

  type Answer {
    questionId: ID!
    value: String
  }

  type Response {
    id: ID!
    formId: ID!
    answers: [Answer]
  }

  type Query {
    forms: [Form]
    form(id: ID!): Form
    answers(formId: ID!): [Response]
  }

  input QuestionInput {
    type: QuestionType!
    title: String!
    options: [String]
  }

  input AnswerInput {
    questionId: ID!
    value: String!
  }

  type Mutation {
    createForm(
      title: String!,
      description: String,
      questions: [QuestionInput]
    ): Form

    submitResponse(formId: ID!, answers: [AnswerInput]): Response
  }
`;

const resolvers = {
  Query: {
    forms() {
      return forms;
    },
    form(_, { id }) {
      return forms.find((form) => form.id === id);
    },
    answers(_, { formId }) {
      return responses.filter((r) => String(r.formId) === String(formId));
    },
  },
  Mutation: {
    createForm(_, args) {
      const newForm = {
        id: String(forms.length + 1),
        title: args.title,
        description: args.description,
        questions: (args.questions || []).map((q, i) => ({
          ...q,
          id: `q${i}`,
        })),
      };
      forms.push(newForm);

      return newForm;
    },

    submitResponse(_, args) {
      const newResponse = {
        id: String(responses.length + 1),
        formId: args.formId,
        answers: args.answers,
      };

      responses.push(newResponse);

      return newResponse;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(url);
