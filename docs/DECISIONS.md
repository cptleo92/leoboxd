### Server Framework

I need a server to make the API query. Otherwise, fetching directly from the client leaks the API key in the browser. I considered 2 possible solutions:

- Separate client and server (Express)
- Full-stack framework (TanStack Start)

I went with a framework because it lets me solve the problem in less code. There's less wiring to build and there's the added bonus of having type safety
built it. Leaning into SSR is also beneficial for marketing and growth since it makes SEO and link previews very easy for devs to handle.
I chose TanStack Start specifically because I wanted to use TanStack Router regardless so might as well keep it all within the same tooling family.

That said, the API key provided can only be accepted as a query param, which means it's still technically visible in server logs.

### UI

I decided on Mantine UI component library. It's simple enough to get the app going and I've never used it before so I wanted to experiment since I've heard
good things about it.

Since we need filtering and sorting, we need components to support that fetch. I chose filtering by genre (multi-select with AND) and sorting by popularity. My agent
made a suggestion I liked to hide movies under a certain vote count to avoid obscure or unknown listings, so I decided to include that.

Filter state goes in the URL. TanStack Router supports that fairly easily and it allows users to share specific searches.

I won't worry too much about the component tree and folder structure in this project, but it's something I would consider in larger projects.
