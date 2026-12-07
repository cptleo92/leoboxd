### Server

I need a server to make the API query. Otherwise, fetching directly from the client leaks the API key in the browser. I considered 2 possible solutions:

- Separate client and server (Express)
- Full-stack framework (TanStack Start)

I went with a framework because it lets me solve the problem in less code. There's less wiring to build and there's the added bonus of having type safety
built it. Leaning into SSR is also beneficial for marketing and growth since it makes SEO and link previews very easy for devs to handle.
I chose TanStack Start specifically because I wanted to use TanStack Router regardless so might as well keep it all within the same tooling family.

### Styling

I decided on Mantine UI component library. It's simple enough to get the app going and I've never used it before so I wanted to experiment since I heard
good things about it.
