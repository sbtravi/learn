

import {ApolloServer} from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
const students = [
  {
    id: "1",
    name: "Rahul",
    age: 21,
    city: "Ahmedabad",
    address: "Navrangpura"
  },
  {
    id: "2",
    name: "Priya",
    age: 22,
    city: "Surat",
    address: "Adajan"
  }
];

const typeDefs = `#graphql
  type Student {
    id: ID!
    name: String!
    age: Int!
    city: String!
    address: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(
      name: String!
      age: Int!
      city: String!
      address: String!
    ): Student!
  }
`;

const resolvers = {
  Query: {
    students: () => students,

    student: (_, { id }) =>
      students.find(s => s.id === id)
  },

  Mutation: {
    addStudent: (_, args) => {
      const student = {
        id: String(students.length + 1),
        ...args
      };

      students.push(student);
      return student;
    }
  }
};

async function startServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
  });

  console.log(`Server running at ${url}`);
}

startServer();
