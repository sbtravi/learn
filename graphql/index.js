import {ApolloServer} from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";


const authors = [
  { id: '1', name: 'George Orwell', country: 'UK' },
  { id: '2', name: 'Frank Herbert', country: 'USA' },
];

let books = [
  { id: '101', title: '1984', year: 1949, authorId: '1' },
  { id: '102', title: 'Animal Farm', year: 1945, authorId: '1' },
  { id: '103', title: 'Dune', year: 1965, authorId: '2' },
];


// ---- apollo server setup ----

//1.schema & type

  //object type
const typeDefs = `#graphql 
type Author {
    id: ID!
    name: String!
    country: String!
    books: [Book!]!
  }

  type Book {
    id: ID!
    title: String!
    year: Int!
    author: Author!
  }

  #root query type
  type Query {
    authors: [Author!]!
    author(id: ID!): Author
    books: [Book!]
    book(id: ID!): Book
  }
  #input type 
  input AddBookInput {
    title: String!
    year: Int!
    authorId: ID!
  }
  #root mutation type
  type Mutation {
    addBook(input: AddBookInput!): Book!
  }
  `

  //2. resolver
  const resolvers = {
Query: {
    authors: () => authors,
    author: (parent, args) => authors.find(author => author.id === args.id),
    books: () => books,
    book: (parent, args) => books.find(book => book.id === args.id)
    
  },
Book: {
  author: (parent) => authors.find(author => author.id === parent.authorId) 
} ,
Author: {
  books: (parent) => books.filter(book => book.authorId === parent.id)
},

Mutation: {
  addBook: (parent, { input }) => {
    const newBook = {
      id: (books.length + 101).toString(),
      title: input.title,
      year: input.year,
      authorId: input.authorId
    };
    books.push(newBook);
    return newBook;
  }

}
}


// ---- apollo server start setup ----
const server = new ApolloServer({ typeDefs, resolvers });
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`Server ready at: ${url}`);
