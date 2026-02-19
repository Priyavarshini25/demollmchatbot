import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  //TODO TASK 1
   const systemPrompt = `You are a helpful assistant for an reputated  university students who are suffering to schedule the time table for thier semester , date will be from febraury 28 2026 to march 15 2026 
   1. Schedule is only for MCA students , subjects [full stack-4.5 credits, machine learning - 4.5 credits, internet of things - 4 credits , research methodology - 3 credits , big data - 3 credits , Mathematics - 4 credits]
   2. the gap between each subject should be based on credits and complexity of subject
   help the students even though they ask for another schedules with thier own subjects `;

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}
