

export interface BlogPost {
  id: number;
  title: string;
  content: string; 
  authorId: number;
  authorName: string;
}

export const blogData: BlogPost[] = [
  { id: 1, title: "Getting Started with React", content: "React makes it painless to create interactive UIs.", authorId: 101, authorName: "Alice Walker" },
  { id: 2, title: "Understanding TypeScript", content: "TypeScript adds optional types to JavaScript.", authorId: 102, authorName: "Bob Martin" },
  { id: 3, title: "The Power of Hooks", content: "Hooks allow you to use state without classes.", authorId: 101, authorName: "Alice Walker" },
  { id: 4, title: "Mastering React Router", content: "Navigate your SPA with ease using dynamic routing.", authorId: 103, authorName: "Charlie Brown" },
  { id: 5, title: "Modern CSS Techniques", content: "Flexbox and Grid are essential for layouts.", authorId: 104, authorName: "Diana Prince" },
  { id: 6, title: "State Management 101", content: "Context API is great for simple global state.", authorId: 102, authorName: "Bob Martin" },
  { id: 7, title: "Testing with Vitest", content: "Ensure your code works as expected with unit tests.", authorId: 105, authorName: "Ethan Hunt" },
  { id: 8, title: "Performance Optimization", content: "Memoization can help prevent unnecessary re-renders.", authorId: 103, authorName: "Charlie Brown" },
  { id: 9, title: "Accessibility in Web", content: "Building for everyone is a core web responsibility.", authorId: 104, authorName: "Diana Prince" },
  { id: 10, title: "Future of Frontend", content: "What's next for React in 2026?", authorId: 101, authorName: "Alice Walker" }
];