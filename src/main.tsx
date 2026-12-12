import { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "./style.css";
import { actions, Btn, Logo, Channel } from "./ui";
import { Modal } from "./Modal";
import { Overview } from "./Overview";
import {
  House,
  Inbox,
  ChartColumn,
  Megaphone,
  FileInput,
  Bot,
  Workflow,
  MessagesSquare,
  Contact,
  Filter,
  ShoppingBag,
  Banknote,
  ArrowRightLeft,
  Settings,
  PanelLeft,
  Search,
  CircleHelp,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Check,
  Grid2x2,
  Network,
  LogOut,
  type LucideIcon,
} from "lucide-react";
const menu: (string | [string, LucideIcon])[] = [
  ["Home", House],
  ["Inbox", Inbox],
  ["Analytics", ChartColumn],
  "Engage",
  ["Broadcasts", Megaphone],
  ["Message Templates", FileInput],
  "Automate",
  ["AI Agents", Bot],
  ["Workflows", Workflow],
  ["Comment to DM", MessagesSquare],
  "Audience",
  ["Contacts", Contact],
  ["Segments & Tags", Filter],
  ["Orders", ShoppingBag],
  ["Payments", Banknote],
];
function Shell({ sample }: { sample: boolean }) {
  return (
    <>
      <aside>
        <strong>
          <Logo />
          Spur
        </strong>
        {menu.map((item) => {
          if (typeof item === "string") return <small key={item}>{item}</small>;
          const [label, Icon] = item;
          return (
            <Btn key={label} to={label === "Home" ? "home" : ""}>
              <Icon />
              {label}
              {sample && label === "Inbox" && <em>12</em>}
            </Btn>
          );
        })}
        <footer>
          <Btn>
            <ArrowRightLeft />
            Switch to legacy
          </Btn>
          <Btn>
            <Settings />
            Settings
          </Btn>
        </footer>
      </aside>
      <header>
        <Btn aria-label="Sidebar">
          <PanelLeft />
        </Btn>
        <Btn className="search">
          <Search />
          Search pages, actions and settings ...<kbd>⌘ K</kbd>
        </Btn>
        <Btn aria-label="Help">
          <CircleHelp />
        </Btn>
        <Btn aria-label="Assistant">
          <Sparkles />
        </Btn>
        <Btn className="profile">
          <i>J</i>
          <span>
            jonathan.doe@outlook.co...
            <br />
            <b>Workspace 14190 · AI Start</b>
          </span>
          <ChevronDown />
        </Btn>
      </header>
    </>
  );
}
const steps = [
  [
    "Create your workspace",
    "Workspace 14190 is set up on the AI Start trial.",
    "Completed",
  ],
  [
    "Connect your first channel",
    "Website chat is connected and live on azwaterbot.org.",
    "Completed",
  ],
  [
    "Create your first AI agent",
    "Set up an AI assistant using your store policies and FAQs to answer customer questions around the clock.",
    "Create agent",
  ],
  [
    "Test your AI agent",
    "Send a test message in the sandbox to verify replies before customers see it live.",
    "Test agent",
  ],
];
function Setup() {
  const [show, set] = useState(localStorage.checklist !== "closed");
  return (
    <>
      <article className="setup">
        <section>
          <div className="row">
            <div>
              <h2>Get started with Spur</h2>
              <p>
                Complete these four steps to get your first AI agent ready for
                customers.
              </p>
            </div>
            <em>2 of 4 completed</em>
            <button
              className="btn"
              aria-label="Toggle checklist"
              aria-expanded={show}
              onClick={() => {
                localStorage.checklist = show ? "closed" : "open";
                set(!show);
              }}
            >
              {show ? <ChevronUp /> : <ChevronDown />}
            </button>
          </div>
          <progress max="4" value="2" />
        </section>
        {show &&
          steps.map(([title, copy, label], i) => (
            <div key={title} className={"row step s" + i}>
              <i>{i < 2 ? <Check /> : i + 1}</i>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
              {i < 2 ? (
                <em className="green">{label}</em>
              ) : (
                <Btn className={i === 2 ? "primary" : "btn"}>{label}</Btn>
              )}
            </div>
          ))}
      </article>
      <h2>Explore Spur</h2>
      <div className="grid explore">
        <article>
          <div className="row">
            <span className="icon">
              <Grid2x2 />
            </span>
            <div>
              <h3>Explore sample data</h3>
              <p>
                See how Spur works for an active business, without connecting
                additional accounts.
              </p>
            </div>
          </div>
          <Btn to="sample" className="btn blue">
            Explore sample data
          </Btn>
        </article>
        <article>
          <div className="row">
            <span className="icon orange">
              <Network />
            </span>
            <div>
              <h3>Connect more channels</h3>
              <p>Bring your customer conversations together in Spur.</p>
            </div>
          </div>
          <div className="row">
            {["Instagram", "WhatsApp"].map((n) => (
              <Btn className="btn" key={n} to={n}>
                <Channel name={n} />
                Connect {n}
              </Btn>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
function App() {
  const [sample, set] = useState(localStorage.mode === "sample");
  const [stack, change] = useState<string[]>([]);
  const scroll = useRef(Number(sessionStorage.position) || 0);
  const triggers = useRef<HTMLElement[]>([]);
  function open(target: string) {
    if (target === "home") {
      window.scrollTo(0, 0);
      return;
    }
    if (target === "back") {
      const trigger = triggers.current.pop();
      change((s) => s.slice(0, -1));
      requestAnimationFrame(() => {
        if (!triggers.current.length) window.scrollTo(0, scroll.current);
        trigger?.focus({ preventScroll: true });
      });
      return;
    }
    if (target === "enter" || target === "exit") {
      if (!sample) sessionStorage.position = String(scroll.current);
      triggers.current = [];
      localStorage.mode = sample ? "workspace" : "sample";
      change([]);
      set(!sample);
      requestAnimationFrame(() => {
        window.scrollTo(0, sample ? scroll.current : 0);
        document
          .querySelector<HTMLElement>(sample ? "h1" : ".banner button")
          ?.focus({ preventScroll: true });
      });
    } else {
      if (!stack.length) {
        scroll.current = window.scrollY;
        window.scrollTo(0, 0);
      }
      triggers.current.push(document.activeElement as HTMLElement);
      change((s) => [...s, target]);
    }
  }
  return (
    <actions.Provider value={open}>
      <Shell sample={sample} />
      {sample && (
        <div className="banner row">
          <span className="icon">
            <Grid2x2 />
          </span>
          <h3>You're viewing sample data</h3>Explore an example business. Your
          own workspace is unaffected.
          <Btn className="btn" to="exit">
            <LogOut />
            Exit sample data
          </Btn>
        </div>
      )}
      <main>
        <div className="welcome row">
          <div>
            <h1 tabIndex={-1}>
              Welcome to Spur {sample && <em>Sample experience</em>}
            </h1>
            <p>
              {sample
                ? "Viewing example store activity for Aura Botanics across Instagram, WhatsApp, and Website Chat."
                : "Set up your workspace, launch your first AI agent, and explore Spur during your free trial."}
            </p>
          </div>
          <article className="row">
            <i />
            <div>
              <h3>14 days left in trial</h3>AI Start · Services end 23 Dec
            </div>
            <Btn className="blue">Billing details →</Btn>
          </article>
        </div>
        {!sample && <Setup />}
        <Overview sample={sample} />
      </main>
      {stack.map((type, i) => (
        <Modal key={i} type={type} />
      ))}
    </actions.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
