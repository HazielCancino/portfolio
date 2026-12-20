import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { openai } from '@ai-sdk/openai';
import {
  createDataStreamResponse,
  formatDataStreamPart,
  generateId,
  streamText,
} from 'ai';
import { SYSTEM_PROMPT } from './prompt';
import { getContact } from './tools/getContact';
import { getCrazy } from './tools/getCrazy';
import { getInternship } from './tools/getIntership';
import { getPresentation } from './tools/getPresentation';
import { getProjects } from './tools/getProjects';
import { getResume } from './tools/getResume';
import { getSkills } from './tools/getSkills';
import { getSports } from './tools/getSport';

export const maxDuration = 30;

const tools = {
  getProjects,
  getPresentation,
  getResume,
  getContact,
  getSkills,
  getSports,
  getCrazy,
  getInternship,
};

type ToolName = keyof typeof tools;

interface IncomingMessage {
  role?: string;
  content?: string;
  parts?: Array<{ type?: string; text?: string }>;
}

function errorHandler(error: unknown) {
  if (error == null) {
    return 'Unknown error';
  }
  if (typeof error === 'string') {
    return error;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return JSON.stringify(error);
}

function extractLastUserText(messages: IncomingMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    if (msg?.role !== 'user') continue;
    if (typeof msg.content === 'string' && msg.content.trim()) {
      return msg.content;
    }
    if (Array.isArray(msg.parts)) {
      const text = msg.parts
        .filter((p) => p?.type === 'text' && typeof p.text === 'string')
        .map((p) => p.text)
        .join(' ')
        .trim();
      if (text) return text;
    }
  }
  return '';
}

function matchFallbackIntent(query: string): {
  toolName?: ToolName;
  reply: string;
} {
  const q = query.toLowerCase();

  if (/(resume|cv|curriculum|pdf|download)/.test(q)) {
    return {
      toolName: 'getResume',
      reply:
        "Here's my resume right above! Click it to download the PDF. Want to know more about my experience or projects?",
    };
  }

  if (
    /(intern|hire|hiring|talent|opportunity|job|work with|available|tenaris|tamsa|tecnosoluciones|experience)/.test(
      q
    )
  ) {
    return {
      toolName: 'getInternship',
      reply:
        "Chido that you're asking! I'm currently working in IT Release Management & Automation at Tenaris TAMSA while staying open to impactful Full-Stack & Applied AI roles. Check out the details above and reach out anytime — what kind of team or project are you building?",
    };
  }

  if (
    /(project|portfolio|built|working on|nuclear|outage|narrative forge|canvas journal|model librarian|defai|datai|rrate|minishell|pong|youbot)/.test(
      q
    )
  ) {
    return {
      toolName: 'getProjects',
      reply:
        "Check out my projects above — including Canvas Journal, Nuclear Outages Pipeline, Narrative Forge, Model Librarian, DEFAI, and DATAI! Click any card for the full breakdown and GitHub links. Which one caught your eye?",
    };
  }

  if (/(skill|stack|tech|language|framework|tool|universidad|oriente)/.test(q)) {
    return {
      toolName: 'getSkills',
      reply:
        "There's my full stack above — from Python, TypeScript, Next.js, and React to AI agents, RAG, and systems work in C/Unix. Which part of the stack are you most interested in?",
    };
  }

  if (/(contact|reach|email|linkedin|github|social|discord|twitter|x\.com)/.test(q)) {
    return {
      toolName: 'getContact',
      reply:
        "You can reach me through any of the links above — email or LinkedIn are fastest. What are you looking to build together?",
    };
  }

  if (/(craziest|crazy|stadium|pirata|parkour)/.test(q)) {
    return {
      toolName: 'getCrazy',
      reply:
        'Climbing onto the Pirata Fuente stadium at night with friends has to take the crown! Pure improvised parkour. What about you — got a wild story to top that?',
    };
  }

  if (/(hobby|hobbies|sport|basketball|gym|movie|lucha|free time|fun)/.test(q)) {
    return {
      toolName: 'getSports',
      reply:
        'When I step away from the keyboard, I love playing basketball, hitting the gym, watching movies, and following Lucha Libre. What do you do to unwind?',
    };
  }

  if (/(who are you|about you|yourself|present|background|haziel)/.test(q)) {
    return {
      toolName: 'getPresentation',
      reply:
        "Hey! I'm Haziel Cancino, a full-stack developer from Veracruz, Mexico specializing in AI tools and practical SaaS products. Ask me about my projects, skills, or resume — what would you like to check out first?",
    };
  }

  return {
    toolName: 'getPresentation',
    reply:
      "Hey! My live AI model isn't connected right now, so I'm running in offline mode — but you can still ask me about my **projects**, **skills**, **resume/CV**, **hobbies**, or **contact info** using the quick buttons below! What would you like to see?",
  };
}

function createFallbackResponse(userQuery: string): Response {
  const { toolName, reply } = matchFallbackIntent(userQuery);

  return createDataStreamResponse({
    execute: async (dataStream) => {
      if (toolName) {
        const toolCallId = `fallback_${generateId()}`;
        dataStream.write(
          formatDataStreamPart('tool_call', {
            toolCallId,
            toolName,
            args: {},
          })
        );

        const selectedTool = tools[toolName];
        const result = await selectedTool.execute(
          {},
          { toolCallId, messages: [] }
        );

        dataStream.write(
          formatDataStreamPart('tool_result', {
            toolCallId,
            result: result as never,
          })
        );
      }

      dataStream.write(formatDataStreamPart('text', reply));
      dataStream.write(
        formatDataStreamPart('finish_step', {
          finishReason: 'stop',
          isContinued: false,
        })
      );
      dataStream.write(
        formatDataStreamPart('finish_message', {
          finishReason: 'stop',
        })
      );
    },
    onError: errorHandler,
  });
}

/**
 * Wraps the Google provider's fetch so Gemini 3.x tool calls preserve or supply
 * required `thoughtSignature` fields across multi-step tool invocations.
 */
function createGeminiProvider() {
  const capturedSignatures: string[] = [];

  return createGoogleGenerativeAI({
    fetch: async (url, init) => {
      let nextInit = init;
      if (init?.body) {
        const rawBody =
          typeof init.body === 'string'
            ? init.body
            : init.body instanceof Uint8Array
              ? new TextDecoder().decode(init.body)
              : null;

        if (rawBody) {
          try {
            const parsed = JSON.parse(rawBody);
            if (Array.isArray(parsed.contents)) {
              let sigIndex = 0;
              for (const content of parsed.contents) {
                if (!Array.isArray(content?.parts)) continue;
                for (const part of content.parts) {
                  if (part?.functionCall && !part.thoughtSignature) {
                    part.thoughtSignature =
                      capturedSignatures[sigIndex] ||
                      'skip_thought_signature_validator';
                    sigIndex += 1;
                  }
                }
              }
              nextInit = { ...init, body: JSON.stringify(parsed) };
            }
          } catch {
            // Leave non-JSON request bodies untouched
          }
        }
      }

      const res = await fetch(url, nextInit);
      if (!res.body) return res;

      const decoder = new TextDecoder();
      let buffer = '';

      const extractSignatures = (chunkText: string) => {
        buffer += chunkText;
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const jsonStr = trimmed.slice(5).trim();
          if (!jsonStr || jsonStr === '[DONE]') continue;
          try {
            const payload = JSON.parse(jsonStr);
            const parts = payload?.candidates?.[0]?.content?.parts || [];
            for (const part of parts) {
              if (part?.functionCall && part?.thoughtSignature) {
                capturedSignatures.push(part.thoughtSignature);
              }
            }
          } catch {
            // Ignore partial or non-JSON SSE lines
          }
        }
      };

      const transform = new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          extractSignatures(decoder.decode(chunk, { stream: true }));
          controller.enqueue(chunk);
        },
        flush() {
          const tail = decoder.decode();
          if (tail || buffer) {
            extractSignatures(`${tail}\n`);
          }
        },
      });

      return new Response(res.body.pipeThrough(transform), {
        status: res.status,
        statusText: res.statusText,
        headers: res.headers,
      });
    },
  });
}

function getConfiguredModel() {
  if (process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim()) {
    const gemini = createGeminiProvider();
    return gemini(process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite');
  }
  if (process.env.OPENAI_API_KEY?.trim()) {
    return openai('gpt-4o-mini');
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages = Array.isArray(body?.messages) ? body.messages : null;

    if (!messages || messages.length === 0) {
      return new Response('Missing messages array', { status: 400 });
    }

    const model = getConfiguredModel();
    if (!model) {
      const lastUserText = extractLastUserText(messages);
      return createFallbackResponse(lastUserText);
    }

    const result = streamText({
      model,
      system: SYSTEM_PROMPT.content,
      messages,
      toolCallStreaming: true,
      tools,
      maxSteps: 2,
    });

    return result.toDataStreamResponse({
      getErrorMessage: errorHandler,
    });
  } catch (err) {
    console.error('Global error:', err);
    const errorMessage = errorHandler(err);
    return new Response(errorMessage, { status: 500 });
  }
}
