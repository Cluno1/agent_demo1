import type { Route } from "../+types/home";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Agent demo" },
    { name: "description", content: "Welcome to Agent Demo Learn Day1!" },
  ];
}

export default function Home() {
  return <h1>你好</h1>;
}
