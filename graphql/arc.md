[ Client (Browser / App) ]
                                       │
              Sends EITHER a Read (Query) OR a Write (Mutation)
                 ┌─────────────────────┴─────────────────────┐
                 ▼                                           ▼
     (GET / Read Data)                        (POST / PUT / PATCH / DELETE)
      query {                                   mutation {
        book(id: "101") {                         updateBook(id: "101", ...) {
          title author { name }                     id title year
        }                                         }
      }                                         }
                 │                                           │
                 └─────────────────────┬─────────────────────┘
                                       ▼
┌────────────────────────────────────────────────────────────────────────────┐
│                              GraphQL Server                                │
│                                                                            │
│   1. Schema & Types (typeDefs)                                             │
│   ┌────────────────────────────────────────────────────────────────────┐   │
│   │  • Object Types:  Book, Author                                     │   │
│   │  • Input Types:   AddBookInput, UpdateBookInput                    │   │
│   │  • Root Query:    books, book(id), authors, author(id)             │   │
│   │  • Root Mutation: addBook, updateBook, deleteBook                  │   │
│   └───────────────────┬────────────────────────────┬───────────────────┘   │
│                       │                            │                       │
│                       ▼                            ▼                       │
│   2. Resolvers (Functions)                                                 │
│   ┌───────────────────────────────┐    ┌───────────────────────────────┐   │
│   │       Query Resolvers         │    │      Mutation Resolvers       │   │
│   │  (GET — Reading data only)    │    │  (CREATE / UPDATE / DELETE)   │   │
│   │                               │    │                               │   │
│   │  • Query.books()              │    │  • Mutation.addBook()         │   │
│   │  • Query.book(id)             │    │  • Mutation.updateBook()      │   │
│   │  • Query.authors()            │    │  • Mutation.deleteBook()      │   │
│   │  • Query.author(id)           │    │                               │   │
│   └───────────────┬───────────────┘    └───────────────┬───────────────┘   │
│                   │                                    │                   │
│                   │    ┌──────────────────────────┐    │                   │
│                   └───►│  Field-Level Resolvers   │◄───┘                   │
│                        │  (Resolves nested data)  │                        │
│                        │  • Book.author(parent)   │                        │
│                        │  • Author.books(parent)  │                        │
│                        └────────────┬─────────────┘                        │
└─────────────────────────────────────┼──────────────────────────────────────┘
                                      │
                                      ▼
                     [ Data Source / Database ]
             Reads or modifies 'books' and 'authors'
                                      │
                                      ▼
                        [ JSON Response to Client ]
                  Returns ONLY the fields requested
