import { ChatOllama } from "@langchain/ollama";
import { AgentExecutor, createToolCallingAgent } from "langchain/agents";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { systemPrompt } from "../llm/prompt.builder";
import { agentTools } from "./tools";

export async function createAgent(ollama: ChatOllama) {
  const prompt = ChatPromptTemplate.fromMessages([
    ["system", systemPrompt],
    ["placeholder", "{chat_history}"],
    ["human", "{input}"],
    ["placeholder", "{agent_scratchpad}"],
  ]);

  const agent = createToolCallingAgent({
    llm: ollama,
    tools: agentTools,
    prompt,
  });

  const agentExecutor = new AgentExecutor({
    agent,
    tools: agentTools,
  });

  return agentExecutor;
}
