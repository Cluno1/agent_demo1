import type { Tool } from "@modelcontextprotocol/sdk/types.js";
import OpenAI from "openai";
import { logTitle } from ".";

export default class ChatOpenAI {
  private llm: OpenAI;
  private model: string;
  private messages: OpenAI.Chat.ChatCompletionMessageParam[] = [];
  private tools: Tool[];
  private openTools:OpenAI.Chat.Completions.ChatCompletionTool[]=[];
  constructor(
    model: string,
    systemPrompt: string = "",
    tools: Tool[] = [],
    context: string = ""
  ) {
    this.llm = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL,
    });
    this.model = model;
    this.tools = tools;
    if (systemPrompt)
      this.messages.push({ role: "system", content: systemPrompt });
    if (context) this.messages.push({ role: "user", content: context });
  }

  async chat(prompt?: string) {
    logTitle("CHAT");
    if (prompt) this.messages.push({ role: "user", content: prompt });
    const stream = await this.llm.chat.completions.create({
      model: this.model,
      messages: this.messages,
      stream: true,
      tools: this.tools,
    });
  }
}
