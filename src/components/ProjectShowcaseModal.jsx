import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingBag,
  Terminal,
  Home,
  Check,
  Code2,
  X,
  ExternalLink,
  Github,
  RotateCcw,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const ROOM_SAMPLES = [
  { id: 1, name: 'Compact Studio Layout', size: '380 sq ft', type: 'Studio', view: '2D Plan + 3D' },
  { id: 2, name: 'Corner Workspace Loft', size: '640 sq ft', type: 'Loft', view: '2D Plan + 3D' },
  { id: 3, name: 'Open Living Suite', size: '820 sq ft', type: 'Suite', view: '2D Plan + 3D' },
];

export default function ProjectShowcaseModal({ project, viewMode = 'demo', onClose }) {
  const [activeTab, setActiveTab] = useState(viewMode);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // E-Commerce sandbox state
  const [paymentStep, setPaymentStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState('Standard (Free)');
  const [cardInput, setCardInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Multi-agent sandbox state
  const [agentStep, setAgentStep] = useState(0);
  const [selectedTask, setSelectedTask] = useState('Draft Auth Middleware');
  const [agentLogs, setAgentLogs] = useState([]);
  const timersRef = useRef([]);

  // Roomify sandbox state
  const [roomFilter, setRoomFilter] = useState('All');
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  useEffect(() => {
    setActiveTab(viewMode);
  }, [viewMode, project.id]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const runAgentSimulation = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    setAgentStep(1);
    setAgentLogs([
      `[task] "${selectedTask}" queued over WebSocket channel`,
      '[planner] Inspecting route structure and middleware boundaries...',
    ]);

    timersRef.current.push(
      window.setTimeout(() => {
        setAgentStep(2);
        setAgentLogs((prev) => [
          ...prev,
          '[builder] Drafting Node.js / Express handler proposal...',
        ]);
      }, 900),
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setAgentStep(3);
        setAgentLogs((prev) => [
          ...prev,
          '[reviewer] Evaluating diff via Google API / Ollama integration...',
          '[status] Simulated proposal ready for developer review.',
        ]);
      }, 1800),
    );
  };

  const resetAgentSimulation = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setAgentStep(0);
    setAgentLogs([]);
  };

  const handleCheckoutConfirm = (event) => {
    event.preventDefault();
    setIsProcessing(true);
    timersRef.current.push(
      window.setTimeout(() => {
        setIsProcessing(false);
        setPaymentStep(3);
      }, 900),
    );
  };

  const renderIcon = () => {
    if (project.id === 'mern') return <ShoppingBag className="h-4 w-4" aria-hidden="true" />;
    if (project.id === 'agents') return <Terminal className="h-4 w-4" aria-hidden="true" />;
    return <Home className="h-4 w-4" aria-hidden="true" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-desc"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[16px] border border-border bg-surface shadow-[0_24px_48px_-12px_rgba(28,31,42,0.2)]"
      >
        {/* Header */}
        <header className="flex flex-col gap-4 border-b border-border bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-primary-soft text-primary">
              {renderIcon()}
            </span>
            <div className="min-w-0">
              <h2 id="project-modal-title" className="truncate font-display text-[20px] font-semibold text-foreground">
                {project.title}
              </h2>
              <p id="project-modal-desc" className="truncate font-mono text-xs text-text-secondary">
                {project.tags.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="tablist"
              aria-label="Project modal view"
              className="inline-flex rounded-[10px] border border-border bg-surface-secondary p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'demo'}
                onClick={() => setActiveTab('demo')}
                className={`min-h-[36px] cursor-pointer rounded-[7px] px-3 text-xs font-medium transition-colors ${
                  activeTab === 'demo'
                    ? 'bg-surface text-primary border border-border'
                    : 'text-on-surface-subtle hover:text-foreground border border-transparent'
                }`}
              >
                Overview & Demo
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'code'}
                onClick={() => setActiveTab('code')}
                className={`min-h-[36px] cursor-pointer rounded-[7px] px-3 text-xs font-medium transition-colors ${
                  activeTab === 'code'
                    ? 'bg-surface text-primary border border-border'
                    : 'text-on-surface-subtle hover:text-foreground border border-transparent'
                }`}
              >
                Source Blueprint
              </button>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-border bg-surface text-text-secondary transition-colors hover:bg-surface-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto bg-background p-5 sm:p-6">
          {activeTab === 'demo' ? (
            <div className="flex flex-col gap-6">
              {/* Real project image if present */}
              {project.image && (
                <div className="overflow-hidden rounded-[12px] border border-border bg-surface">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="max-h-[300px] w-full object-cover object-top"
                  />
                </div>
              )}

              {/* Overview & Highlights */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-[12px] border border-border bg-surface p-5">
                  <h3 className="font-display text-[16px] font-semibold text-foreground">
                    Summary
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>
                  <h4 className="mt-4 font-mono text-xs font-medium text-foreground">
                    Architecture approach
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {project.approach}
                  </p>
                </div>

                <div className="rounded-[12px] border border-border bg-surface p-5">
                  <h3 className="font-display text-[16px] font-semibold text-foreground">
                    Key capabilities
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Interactive Sandbox */}
              <div className="rounded-[12px] border border-border bg-surface p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                  <h3 className="font-display text-[16px] font-semibold text-foreground">
                    Interactive Flow Preview
                  </h3>
                  <span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-on-primary-soft">
                    Client-side simulation
                  </span>
                </div>

                {project.id === 'mern' && (
                  <div className="max-w-lg space-y-4">
                    {paymentStep === 1 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between rounded-[10px] border border-border bg-background p-4">
                          <div>
                            <div className="text-sm font-medium text-foreground">Sample Cart Item</div>
                            <div className="font-mono text-xs text-text-secondary">Qty: 1 · Stripe checkout flow</div>
                          </div>
                          <span className="font-mono text-sm font-medium text-primary">Simulated</span>
                        </div>

                        <fieldset className="space-y-2">
                          <legend className="text-xs font-medium text-foreground">
                            Shipping option
                          </legend>
                          {['Standard (Free)', 'Express Delivery'].map((method) => (
                            <label
                              key={method}
                              className="flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-border bg-background px-3.5 py-2.5 text-sm text-foreground hover:border-border-strong"
                            >
                              <input
                                type="radio"
                                name="shipping-option"
                                checked={shippingMethod === method}
                                onChange={() => setShippingMethod(method)}
                                className="accent-primary"
                              />
                              <span>{method}</span>
                            </label>
                          ))}
                        </fieldset>

                        <button
                          type="button"
                          onClick={() => setPaymentStep(2)}
                          className="min-h-[42px] cursor-pointer rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
                        >
                          Continue to Payment Step
                        </button>
                      </div>
                    )}

                    {paymentStep === 2 && (
                      <form onSubmit={handleCheckoutConfirm} className="space-y-4">
                        <div className="space-y-1.5">
                          <label htmlFor="sim-card" className="block text-xs font-medium text-foreground">
                            Test card input (not sent anywhere)
                          </label>
                          <input
                            id="sim-card"
                            type="text"
                            placeholder="4242 4242 4242 4242"
                            value={cardInput}
                            onChange={(event) => setCardInput(event.target.value)}
                            className="w-full min-h-[42px] rounded-[10px] border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-text-muted focus:border-primary focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            onClick={() => setPaymentStep(1)}
                            className="min-h-[42px] cursor-pointer rounded-[10px] border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground hover:bg-surface-secondary"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={isProcessing}
                            className="min-h-[42px] cursor-pointer rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
                          >
                            {isProcessing ? 'Simulating webhook...' : 'Simulate Payment Intent'}
                          </button>
                        </div>
                      </form>
                    )}

                    {paymentStep === 3 && (
                      <div className="space-y-3 rounded-[10px] border border-primary/20 bg-primary-soft/50 p-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-on-primary-soft">
                          <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                          <span>Checkout state completed ({shippingMethod})</span>
                        </div>
                        <p className="text-sm text-text-secondary">
                          Demonstrates client-side step transitions mirroring a backend Stripe payment intent flow.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setPaymentStep(1);
                            setCardInput('');
                          }}
                          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:bg-surface-secondary"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Reset preview</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {project.id === 'agents' && (
                  <div className="space-y-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                      <div className="flex-1 space-y-1.5">
                        <label htmlFor="agent-task" className="block text-xs font-medium text-foreground">
                          Sample instruction template
                        </label>
                        <select
                          id="agent-task"
                          value={selectedTask}
                          onChange={(event) => setSelectedTask(event.target.value)}
                          className="w-full min-h-[42px] cursor-pointer rounded-[10px] border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option>Draft Auth Middleware</option>
                          <option>Review Express Route Validation</option>
                          <option>Summarize Diff Proposal</option>
                        </select>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={runAgentSimulation}
                          disabled={agentStep === 1 || agentStep === 2}
                          className="min-h-[42px] cursor-pointer rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
                        >
                          {agentStep === 1 || agentStep === 2 ? 'Running...' : 'Run Flow Preview'}
                        </button>
                        {agentStep > 0 && (
                          <button
                            type="button"
                            onClick={resetAgentSimulation}
                            className="min-h-[42px] cursor-pointer rounded-[10px] border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground hover:bg-surface-secondary"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                    </div>

                    <div
                      aria-live="polite"
                      className="min-h-[120px] rounded-[10px] border border-border bg-background p-4 font-mono text-xs leading-6 text-foreground"
                    >
                      {agentLogs.length === 0 ? (
                        <p className="text-text-muted">
                          Click &quot;Run Flow Preview&quot; to step through the simulated WebSocket agent log.
                        </p>
                      ) : (
                        agentLogs.map((log, idx) => <div key={idx}>{log}</div>)
                      )}
                    </div>
                  </div>
                )}

                {project.id === 'roomify' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter room layout samples">
                      {['All', 'Studio', 'Loft', 'Suite'].map((filter) => {
                        const active = roomFilter === filter;
                        return (
                          <button
                            key={filter}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setRoomFilter(filter);
                              setSelectedRoomId(null);
                            }}
                            className={`min-h-[36px] cursor-pointer rounded-[8px] px-3 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? 'border border-primary/25 bg-primary-soft text-on-primary-soft'
                                : 'border border-border bg-surface-secondary text-on-surface-subtle hover:text-foreground'
                            }`}
                          >
                            {filter}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {ROOM_SAMPLES.filter((r) => roomFilter === 'All' || r.type === roomFilter).map((room) => {
                        const isSelected = selectedRoomId === room.id;
                        return (
                          <button
                            key={room.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelectedRoomId(room.id)}
                            className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-[10px] border p-4 text-left transition-colors ${
                              isSelected
                                ? 'border-primary bg-primary-soft/50'
                                : 'border-border bg-background hover:border-border-strong'
                            }`}
                          >
                            <span className="rounded-[5px] bg-surface px-2 py-0.5 font-mono text-[10px] text-text-secondary border border-border">
                              {room.type}
                            </span>
                            <span className="text-sm font-medium text-foreground">{room.name}</span>
                            <span className="font-mono text-xs text-text-secondary">{room.size}</span>
                            <span className="font-mono text-[11px] text-primary">{room.view}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedRoomId && (
                      <p className="rounded-[10px] border border-primary/20 bg-primary-soft/50 px-3.5 py-2.5 text-xs text-on-primary-soft" role="status">
                        Selected sample layout #{selectedRoomId} — illustrative filter preview for Roomify&apos;s React.js / Express / Puter.js workflow.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-display text-[16px] font-semibold text-foreground">
                  <Code2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Reference Code Snippet</span>
                </h3>
                <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-xs text-text-secondary">
                  JavaScript
                </span>
              </div>

              <div className="overflow-auto rounded-[12px] border border-border bg-foreground p-5">
                <pre className="font-mono text-xs leading-6 text-[#F0F2F6]">
                  <code>{project.codeSnippet}</code>
                </pre>
              </div>
              <p className="text-xs text-text-secondary">
                Representative implementation excerpt aligned with the {project.title} project blueprint.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] bg-primary px-3.5 py-2 text-xs font-medium text-white hover:bg-primary-hover"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground hover:bg-surface-secondary"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Source Repository</span>
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="font-mono text-xs text-text-muted">
                Repository &amp; live links not configured yet.
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] cursor-pointer rounded-[10px] border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-secondary"
          >
            Close
          </button>
        </footer>
      </motion.div>
    </div>
  );
}
