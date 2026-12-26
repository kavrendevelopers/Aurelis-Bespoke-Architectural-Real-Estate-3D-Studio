import { type FormEvent, useEffect, useRef, useState } from 'react';
import { MessageSquare, X, Send, ArrowUpRight, Box } from 'lucide-react';
import { PROPERTIES, type Property } from '../data/properties';
import {
  type ConfiguratorState,
  calculateConfiguredPrice,
  MODEL_OPTIONS,
} from '../types/configurator';

interface AIChatbotProps {
  config: ConfiguratorState;
  onUpdateConfig: (next: ConfiguratorState) => void;
  onSelectProperty: (property: Property) => void;
}

interface ChatAction {
  label: string;
  onClick: () => void;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  actions?: ChatAction[];
}

const QUICK_PROMPTS = [
  'Show villas under $5M',
  'Switch 3D to Night & Cedar',
  'Estimate monthly payment',
  'How does 3D Studio work?',
];

export function AIChatbot({ config, onUpdateConfig, onSelectProperty }: AIChatbotProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Welcome to Aurelis. I am your architectural concierge—ask me to recommend residences, estimate payments, or update the 3D Configurator live.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, open]);

  const generateReply = (query: string): ChatMessage => {
    const q = query.toLowerCase();
    const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    // 1. Live 3D Configurator commands
    if (
      q.includes('cedar') ||
      q.includes('night') ||
      q.includes('pool') ||
      q.includes('courtyard') ||
      q.includes('pavilion') ||
      q.includes('cantilever') ||
      q.includes('solar') ||
      q.includes('garage') ||
      q.includes('bronze') ||
      q.includes('3d')
    ) {
      if (q.includes('how') || q.includes('work')) {
        return {
          id,
          role: 'assistant',
          text: 'Our 3D Residence Studio lets you orbit the villa in real time, switch between The Pavilion, The Cantilever, and The Courtyard massings, test limestone, charred cedar, or travertine facades, and toggle pools, pergolas, and solar roofs with instant pricing.',
          actions: [
            {
              label: 'Jump to 3D Studio',
              onClick: () => {
                document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
              },
            },
          ],
        };
      }

      const next: ConfiguratorState = {
        ...config,
        addons: { ...config.addons },
      };
      const changes: string[] = [];

      if (q.includes('night')) {
        next.lighting = 'night';
        changes.push('Night lighting');
      } else if (q.includes('day')) {
        next.lighting = 'day';
        changes.push('Day lighting');
      } else if (q.includes('sunset')) {
        next.lighting = 'sunset';
        changes.push('Sunset lighting');
      }

      if (q.includes('cedar')) {
        next.facade = 'cedar';
        changes.push('Charred Cedar facade');
      } else if (q.includes('travertine')) {
        next.facade = 'travertine';
        changes.push('Roman Travertine facade');
      } else if (q.includes('concrete')) {
        next.facade = 'concrete';
        changes.push('Board-Formed Concrete facade');
      } else if (q.includes('limestone')) {
        next.facade = 'limestone';
        changes.push('Warm Limestone facade');
      }

      if (q.includes('courtyard')) {
        next.model = 'courtyard';
        changes.push('The Courtyard plan');
      } else if (q.includes('pavilion')) {
        next.model = 'pavilion';
        changes.push('The Pavilion plan');
      } else if (q.includes('cantilever')) {
        next.model = 'cantilever';
        changes.push('The Cantilever plan');
      }

      if (q.includes('bronze')) {
        next.trim = 'bronze';
        changes.push('Brushed Bronze trim');
      }
      if (q.includes('pool')) {
        next.addons.pool = true;
        changes.push('Infinity Lap Pool');
      }
      if (q.includes('solar')) {
        next.addons.solar = true;
        changes.push('Solar Roof Array');
      }
      if (q.includes('garage')) {
        next.addons.garage = true;
        changes.push('2-Car Glass Garage');
      }

      if (changes.length > 0) {
        onUpdateConfig(next);
        const updatedTotal = calculateConfiguredPrice(next);
        return {
          id,
          role: 'assistant',
          text: `Updated your 3D Residence Studio with: ${changes.join(', ')}. New configured estimate: $${updatedTotal.toLocaleString()}.`,
          actions: [
            {
              label: 'View in 3D Studio',
              onClick: () => {
                document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
              },
            },
          ],
        };
      }
    }

    // 2. Price / Financing / Monthly payment
    if (q.includes('payment') || q.includes('monthly') || q.includes('mortgage') || q.includes('price')) {
      const total = calculateConfiguredPrice(config);
      const modelName = MODEL_OPTIONS.find((m) => m.id === config.model)?.name ?? 'Selected Plan';
      const monthly = Math.round(total * 0.8 * 0.0061);
      return {
        id,
        role: 'assistant',
        text: `Your current ${modelName} build is $${total.toLocaleString()}. With 20% down, estimated financing is ~$${monthly.toLocaleString()}/month. Our residences range from $3.45M (Solis Ridge) to $6.25M (Redwood Timber Courtyard).`,
      };
    }

    // 3. Property recommendations
    if (q.includes('coastal') || q.includes('beach') || q.includes('ocean') || q.includes('penthouse')) {
      const matches = PROPERTIES.filter(
        (p) => p.category === 'Coastal' || p.category === 'Penthouse'
      );
      return {
        id,
        role: 'assistant',
        text: `We have ${matches.length} signature coastal & oceanfront residences available: ${matches.map((m) => `${m.title} ($${(m.price / 1e6).toFixed(2)}M)`).join(' and ')}.`,
        actions: matches.map((m) => ({
          label: `Inspect ${m.title}`,
          onClick: () => onSelectProperty(m),
        })),
      };
    }

    if (q.includes('alpine') || q.includes('aspen') || q.includes('mountain')) {
      const aspen = PROPERTIES.find((p) => p.id === 'aspen-courtyard')!;
      return {
        id,
        role: 'assistant',
        text: `${aspen.title} in ${aspen.location} ($${(aspen.price / 1e6).toFixed(2)}M) is our 5-bed alpine courtyard sanctuary with ski-in access and radiant limestone floors.`,
        actions: [
          { label: `Inspect ${aspen.title}`, onClick: () => onSelectProperty(aspen) },
        ],
      };
    }

    if (q.includes('under') || q.includes('villa') || q.includes('show') || q.includes('recommend')) {
      const under5 = PROPERTIES.filter((p) => p.price <= 5000000).slice(0, 3);
      return {
        id,
        role: 'assistant',
        text: `Top Aurelis residences under $5M include ${under5.map((p) => `${p.title} ($${(p.price / 1e6).toFixed(2)}M)`).join(', ')}. Select any below to inspect details or load into 3D:`,
        actions: under5.map((p) => ({
          label: p.title,
          onClick: () => onSelectProperty(p),
        })),
      };
    }

    // Default helpful response
    return {
      id,
      role: 'assistant',
      text: 'I can help you filter our architectural portfolio (Coastal, Alpine, Modern Villas), estimate monthly financing, or customize the live 3D Configurator—try saying "Switch 3D to Night & Cedar" or "Show villas under $5M".',
      actions: [
        {
          label: 'Browse Residences',
          onClick: () => {
            document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
          },
        },
        {
          label: 'Open 3D Studio',
          onClick: () => {
            document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
          },
        },
      ],
    };
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateReply(trimmed);
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 320);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div
      className={
        open
          ? 'fixed inset-x-4 bottom-4 z-50 sm:inset-x-auto sm:bottom-6 sm:right-6'
          : 'fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6'
      }
    >
      {open ? (
        <div
          className="mx-auto flex h-[480px] max-h-[80vh] w-full max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#DFD8CC] bg-[#FAF8F5] shadow-2xl sm:w-[380px]"
          role="dialog"
          aria-label="Aurelis AI Concierge"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#DFD8CC] bg-[#171614] px-4 py-3 text-[#FAF8F5]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B68D40] text-[#171614]">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">Aurelis Concierge</p>
                <p className="text-[11px] text-[#C7C0B4]">AI Property &amp; 3D Advisor</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Concierge"
              className="rounded-full p-1.5 text-[#C7C0B4] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="custom-scrollbar flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-[#171614] text-[#FAF8F5]'
                      : 'rounded-bl-sm border border-[#DFD8CC] bg-white text-[#171614]'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.actions.map((act) => (
                      <button
                        key={act.label}
                        type="button"
                        onClick={act.onClick}
                        className="inline-flex items-center gap-1 rounded-full border border-[#B68D40]/50 bg-[#B68D40]/10 px-2.5 py-1 text-[11px] font-semibold text-[#936F2D] transition-colors hover:bg-[#B68D40] hover:text-[#171614]"
                      >
                        {act.label.includes('3D') ? (
                          <Box className="h-3 w-3" />
                        ) : (
                          <ArrowUpRight className="h-3 w-3" />
                        )}
                        <span>{act.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-[#DFD8CC] bg-white px-3.5 py-2.5 text-xs text-[#5E5951]">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-1.5 border-t border-[#EFEBE3] bg-white/70 px-3 py-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="shrink-0 rounded-full border border-[#DFD8CC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#5E5951] transition-colors hover:border-[#B68D40] hover:text-[#171614]"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#DFD8CC] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about villas or 3D options..."
              aria-label="Message Aurelis AI Concierge"
              className="flex-1 rounded-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#171614] placeholder:text-[#8B8479] focus:border-[#B68D40] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#171614] text-[#FAF8F5] transition-colors hover:bg-[#B68D40] hover:text-[#171614]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Aurelis AI Concierge"
          className="inline-flex items-center gap-2.5 rounded-full border border-[#B68D40]/40 bg-[#171614] px-4 py-3 text-xs font-semibold text-[#FAF8F5] shadow-xl transition-all hover:scale-105 hover:bg-[#B68D40] hover:text-[#171614]"
        >
          <MessageSquare className="h-4 w-4 text-[#D8B46A]" />
          <span>Aurelis AI</span>
        </button>
      )}
    </div>
  );
}
