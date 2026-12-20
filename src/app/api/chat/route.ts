import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { openai } from '@ai-sdk/openai';
import {
  createDataStreamResponse,
  formatDataStreamPart,
  generateId,
  streamText,
} from 'ai';
import { SYSTEM_PROMPT } from './prompt';
import { analyzeJobFit } from './tools/analyzeJobFit';
import { getContact } from './tools/getContact';
import { getCrazy } from './tools/getCrazy';
import { getExperience } from './tools/getExperience';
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
  getExperience,
  analyzeJobFit,
};

type ToolName = keyof typeof tools;
type Language = 'en' | 'es';

interface IncomingMessage {
  role?: string;
  content?: string;
  parts?: Array<{ type?: string; text?: string }>;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const requestTimestampsByIp = new Map<string, number[]>();

function isRateLimited(req: Request): boolean {
  const forwarded = req.headers.get('x-forwarded-for');
  const realIp = req.headers.get('x-real-ip');
  const clientIp =
    forwarded?.split(',')[0]?.trim() || realIp?.trim() || 'anonymous';

  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (requestTimestampsByIp.get(clientIp) || []).filter(
    (t) => t > windowStart
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestTimestampsByIp.set(clientIp, timestamps);
    return true;
  }

  timestamps.push(now);
  requestTimestampsByIp.set(clientIp, timestamps);
  return false;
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

function matchFallbackIntent(
  query: string,
  language: Language
): {
  toolName?: ToolName;
  args?: Record<string, unknown>;
  reply: string;
} {
  const q = query.toLowerCase();
  const isEs = language === 'es' || /[¿¡áéíóúñ]/.test(q);

  if (
    /(job description|job fit|fit for|role fit|match|jd|requirements|vacante|puesto|perfil ideal|encajo|encajas)/.test(
      q
    )
  ) {
    return {
      toolName: 'analyzeJobFit',
      args: {
        targetRole: isEs
          ? 'Ingeniero de Software Full-Stack e IA Aplicada'
          : 'Full-Stack & Applied AI Software Engineer',
        jobSummary: query,
      },
      reply: isEs
        ? 'Aquí tienes cómo encaja mi experiencia con lo que buscas — combinando IA aplicada, ingeniería full-stack, pipelines de datos y automatización empresarial. ¿Quieres revisar algún proyecto en específico?'
        : "Here's a quick breakdown of how my experience maps to what you're looking for — combining applied AI, full-stack web engineering, tested data pipelines, and enterprise automation. Want to dive into any specific project?",
    };
  }

  if (
    /(experience|timeline|work history|career|tenaris|tamsa|tecnosoluciones|cuej|club|experiencia|trayectoria|trabajo actual)/.test(
      q
    )
  ) {
    return {
      toolName: 'getExperience',
      reply: isEs
        ? 'Ahí arriba tienes mi línea de tiempo profesional y liderazgo — desde Tenaris TAMSA y TecnoSoluciones hasta CUEJ y el Club Universitario de Sistemas. ¿Sobre cuál rol te gustaría saber más?'
        : "Check out my work experience and leadership timeline above — from Tenaris TAMSA and TecnoSoluciones to CUEJ and the University Systems Club. Which role would you like to hear more about?",
    };
  }

  if (/(resume|cv|curriculum|currículum|pdf|download|descargar)/.test(q)) {
    return {
      toolName: 'getResume',
      reply: isEs
        ? '¡Ahí tienes mi CV arriba! Haz clic para descargar el PDF. ¿Te gustaría conocer más sobre mi experiencia o proyectos?'
        : "Here's my resume right above! Click it to download the PDF. Want to know more about my experience or projects?",
    };
  }

  if (/(intern|hire|hiring|talent|opportunity|available|talento|contratar|disponib|oportunidad)/.test(q)) {
    return {
      toolName: 'getInternship',
      reply: isEs
        ? '¡Qué genial que preguntes! Actualmente estoy en Tenaris TAMSA en Gestión de Releases y Automatización, y siempre estoy abierto a retos de Full-Stack e IA Aplicada. ¿Qué equipo o proyecto estás construyendo?'
        : "Chido that you're asking! I'm currently working in IT Release Management & Automation at Tenaris TAMSA while staying open to impactful Full-Stack & Applied AI roles. What kind of team or project are you building?",
    };
  }

  if (/(nuclear|outage|arkham|duckdb|parquet)/.test(q)) {
    return {
      toolName: 'getProjects',
      reply: isEs
        ? '¡Nuclear Outages Pipeline lo construí en 4 días (17–20 mar 2026)! Extrae 7,018 registros de la EIA API a Parquet, los consulta con DuckDB (predicate pushdown), expone 4 endpoints en FastAPI (incluyendo POST /refresh con 202 Accepted) y cuenta con 63 tests en pytest (respx + DuckDB real sobre Parquet temporal) y CI en verde con ruff y mypy. Abre la tarjeta de arriba para ver los detalles y capturas.'
        : 'I built Nuclear Outages Pipeline in 4 days (Mar 17–20, 2026)! It extracts 7,018 EIA API records to Parquet, queries them with DuckDB predicate pushdown, serves 4 FastAPI endpoints (including 202 Accepted background refresh), and ships with 63 pytest tests (respx + real DuckDB over temp Parquet) and green ruff/mypy CI. Click the card above to inspect the full engineering highlights and screenshots!',
    };
  }

  if (
    /(project|proyecto|portfolio|portafolio|built|working on|narrative forge|canvas journal|model librarian|defai|datai|rrate|minishell|pong|youbot)/.test(
      q
    )
  ) {
    return {
      toolName: 'getProjects',
      reply: isEs
        ? '¡Checa mis proyectos arriba — incluyendo Nuclear Outages Pipeline, Model Librarian, DEFAI y Canvas Journal! Haz clic en cualquier tarjeta para ver el detalle y su GitHub. ¿Cuál te llamó más la atención?'
        : "Check out my projects above — including Nuclear Outages Pipeline, Model Librarian, DEFAI, and Canvas Journal! Click any card for the full breakdown and GitHub links. Which one caught your eye?",
    };
  }

  if (/(skill|stack|tech|language|framework|tool|habilidad|tecnolog|universidad|oriente)/.test(q)) {
    return {
      toolName: 'getSkills',
      reply: isEs
        ? 'Ahí arriba está mi stack completo — desde Python, TypeScript, React y FastAPI hasta Azure DevOps, Power Automate, DuckDB e IA aplicada. ¿Qué área te interesa más?'
        : "There's my full stack above — from Python, TypeScript, React, and FastAPI to Azure DevOps, Power Automate, DuckDB, and applied AI. Which part of the stack are you most interested in?",
    };
  }

  if (/(contact|reach|email|linkedin|github|social|discord|twitter|x\.com|contacto|correo)/.test(q)) {
    return {
      toolName: 'getContact',
      reply: isEs
        ? 'Puedes contactarme por cualquiera de los enlaces de arriba — correo o LinkedIn son los más rápidos. ¿En qué podemos colaborar?'
        : "You can reach me through any of the links above — email or LinkedIn are fastest. What are you looking to build together?",
    };
  }

  if (/(craziest|crazy|stadium|pirata|parkour|loco|locura|estadio)/.test(q)) {
    return {
      toolName: 'getCrazy',
      reply: isEs
        ? '¡Subir al estadio Pirata Fuente de noche con amigos definitivamente se lleva el premio! Puro parkour improvisado. ¿Y tú tienes alguna historia parecida?'
        : 'Climbing onto the Pirata Fuente stadium at night with friends has to take the crown! Pure improvised parkour. What about you — got a wild story to top that?',
    };
  }

  if (/(hobby|hobbies|sport|basketball|gym|movie|lucha|free time|fun|pasatiempo|deporte|diversión)/.test(q)) {
    return {
      toolName: 'getSports',
      reply: isEs
        ? 'Cuando dejo el teclado, me encanta jugar básquetbol, ir al gym, ver películas y seguir la Lucha Libre. ¿Tú qué haces para desconectarte?'
        : 'When I step away from the keyboard, I love playing basketball, hitting the gym, watching movies, and following Lucha Libre. What do you do to unwind?',
    };
  }

  if (/(who are you|about you|yourself|present|background|haziel|quién eres|sobre ti)/.test(q)) {
    return {
      toolName: 'getPresentation',
      reply: isEs
        ? '¡Hola! Soy Haziel Cancino, ingeniero de software de Veracruz, México, especializado en desarrollo Full-Stack, IA aplicada y automatización empresarial. ¿Qué te gustaría explorar primero?'
        : "Hey! I'm Haziel Cancino, a software engineer from Veracruz, Mexico specializing in Full-Stack development, Applied AI, and Enterprise Automation. What would you like to check out first?",
    };
  }

  return {
    toolName: 'getPresentation',
    reply: isEs
      ? '¡Hola! Ahora estoy en modo sin conexión, pero puedes preguntarme por mis **proyectos**, **experiencia**, **habilidades**, **CV** o **contacto** usando los botones de abajo. ¿Qué quieres ver primero?'
      : "Hey! I'm currently replying in offline mode, but you can still ask me about my **projects**, **experience**, **skills**, **resume/CV**, or **contact info** using the quick buttons below! What would you like to see?",
  };
}

function createFallbackResponse(
  userQuery: string,
  language: Language,
  rateLimited = false
): Response {
  const { toolName, args, reply } = matchFallbackIntent(userQuery, language);
  const finalReply = rateLimited
    ? language === 'es'
      ? `(Límite temporal de mensajes alcanzado — mostrando respuesta rápida)\n\n${reply}`
      : `(Rate limit reached — showing quick offline response)\n\n${reply}`
    : reply;

  return createDataStreamResponse({
    execute: async (dataStream) => {
      if (toolName) {
        const toolCallId = `fallback_${generateId()}`;
        const toolArgs = args || {};
        dataStream.write(
          formatDataStreamPart('tool_call', {
            toolCallId,
            toolName,
            args: toolArgs as never,
          })
        );

        const selectedTool = tools[toolName];
        const result = await selectedTool.execute(toolArgs as never, {
          toolCallId,
          messages: [],
        });

        dataStream.write(
          formatDataStreamPart('tool_result', {
            toolCallId,
            result: result as never,
          })
        );
      }

      dataStream.write(formatDataStreamPart('text', finalReply));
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
    const language: Language = body?.language === 'es' ? 'es' : 'en';

    if (!messages || messages.length === 0) {
      return new Response('Missing messages array', { status: 400 });
    }

    const lastUserText = extractLastUserText(messages);

    if (isRateLimited(req)) {
      return createFallbackResponse(lastUserText, language, true);
    }

    const model = getConfiguredModel();
    if (!model) {
      return createFallbackResponse(lastUserText, language);
    }

    const languageDirective =
      language === 'es'
        ? '\n\n## Current UI Language\nThe visitor has selected Spanish (ES). Reply in natural Mexican Spanish unless the user explicitly writes in another language.'
        : '';

    const result = streamText({
      model,
      system: `${SYSTEM_PROMPT.content}${languageDirective}`,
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
