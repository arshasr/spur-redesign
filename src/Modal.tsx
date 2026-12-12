import { useState, useLayoutEffect, useRef, useContext, useId } from "react";
import {
  X,
  Camera,
  ChevronDown,
  ChevronUp,
  Grid2x2,
  MessagesSquare,
  ChartNoAxesCombined,
  Network,
  Info,
  ShieldCheck,
  Globe,
  MemoryStick,
  ArrowRightLeft,
  Smartphone,
  TriangleAlert,
  Headset,
} from "lucide-react";
import { actions, Btn, Logo, Channel } from "./ui";
const instructions = [
  [
    "Sign in with Instagram",
    "Enter the username and password of the professional account (Business or Creator) you want to connect. Instagram asks you to sign in even if you're already logged in.",
  ],
  [
    "Review what Spur can access",
    "Instagram lists the access Spur needs: your profile info, messages, comments, and insights. Approve everything so replies and automations work.",
  ],
  [
    "You're back in Spur",
    "We finish the connection automatically. Your DMs, comments, and story replies start landing in your inbox right away.",
  ],
];
function Instagram() {
  return (
    <>
      <p>
        You'll sign in on instagram.com in a secure window. No Facebook account
        or Page is needed. Here's what it walks you through:
      </p>
      <div className="instructions">
        {instructions.map(([t, p], i) => (
          <div className="row" key={t}>
            <i>{i + 1}</i>
            <div>
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="note">
        <ShieldCheck />
        Spur is an official Meta partner. We never post on your behalf, and you
        can disconnect at any time.
      </div>
      <Btn className="pink">
        <Camera />
        Continue with Instagram
      </Btn>
      <div className="center">
        Trouble connecting?{" "}
        <Btn>
          <Globe />
          Connect via Facebook
        </Btn>
        <div>For Instagram accounts linked to a Facebook Page.</div>
      </div>
    </>
  );
}
const options = [
  "A fresh number",
  "With another API provider",
  "Keep using the WhatsApp Business app",
];
function WhatsApp({ expanded }: { expanded: boolean }) {
  const [selected, set] = useState(0);
  return (
    <>
      <p>
        Takes about 5 minutes. We'll ask a couple of questions first so your
        number connects the right way.
      </p>
      <div className="tracker row">
        <i>1</i>Your number
        <hr />
        <i>2</i>Connect
        <hr />
        <i>3</i>Done
      </div>
      <h3>Where is your number today?</h3>
      <p>
        This is the only thing that changes how we connect it — everything else
        is handled for you.
      </p>
      <div className="row options">
        {options.map((title, i) => {
          const Icon = [MemoryStick, ArrowRightLeft, Smartphone][i];
          return (
            <label key={title}>
              <div className="row">
                <span className="icon">
                  <Icon />
                </span>
                <input
                  type="radio"
                  name="number"
                  checked={selected === i}
                  onChange={() => set(i)}
                />
              </div>
              <h3>{title}</h3>
              <p>
                {i === 0 ? (
                  <>
                    A new SIM or virtual number
                    <br />
                    never used on WhatsApp.
                    <br />
                    Verify once{" "}
                    {expanded
                      ? "via SMS or call."
                      : "with SMS or call and you're live."}
                  </>
                ) : i === 1 ? (
                  expanded ? (
                    <>
                      Already on WhatsApp API (Twilio, 360dialog, Wati,
                      Interakt). Switch one setting
                      <br />
                      off first.
                    </>
                  ) : (
                    <>
                      Already on WhatsApp API via
                      <br />
                      Twilio, 360dialog, Wati, or
                      <br />
                      Interakt. Switch one setting
                      <br />
                      off, then move to Spur.
                    </>
                  )
                ) : (
                  <>
                    Works alongside Spur with {expanded ? "" : "a few "}Meta
                    limitations. Dedicated numbers offer the smoothest
                    experience.
                  </>
                )}
              </p>
              <b>
                {i ? (
                  <>
                    <TriangleAlert />
                    Extra step needed first
                  </>
                ) : (
                  "> Direct Meta signup"
                )}
              </b>
            </label>
          );
        })}
      </div>
      <div className="row controls">
        <Btn>
          <Headset />
          Contact a Meta expert
        </Btn>
        <Btn to="back" className="btn">
          Set up later
        </Btn>
        <Btn className="primary">Continue</Btn>
      </div>
    </>
  );
}
function Sample() {
  return (
    <>
      <p>
        See how Spur works for an active business using example conversations,
        customer activity and performance metrics.
      </p>
      <div className="features">
        {[
          "Explore example customer conversations.",
          "Understand business performance and activity.",
          "Discover Spur without connecting additional accounts.",
        ].map((t, i) => {
          const Icon = [MessagesSquare, ChartNoAxesCombined, Network][i];
          return (
            <div className="row" key={t}>
              <span className="icon">
                <Icon />
              </span>
              {t}
            </div>
          );
        })}
      </div>
      <div className="note">
        <Info />
        You're entering a sample experience. Example data is separate from your
        workspace, and you can return to your own business at any time.
      </div>
      <div className="row controls">
        <Btn className="btn" to="back">
          Cancel
        </Btn>
        <Btn className="primary" to="enter">
          Explore sample data
        </Btn>
      </div>
    </>
  );
}
function Guidance({ ig }: { ig: boolean }) {
  return (
    <div className="guidance">
      {ig
        ? "Instagram requires an eligible Business or Creator account to connect with Spur. If you're using a personal account, you'll need to prepare an eligible professional account before connecting."
        : "Connecting a personal WhatsApp number may require additional business-account preparation. Review the supported setup options above before making changes to your existing account."}
      <div className="grid">
        <article>
          <h3>
            {ig
              ? "Learn how to prepare a professional account"
              : "Understand my setup options"}
          </h3>
          <p>
            {ig
              ? "Review the account requirements and implications of switching account types."
              : "Learn about preparing an eligible business number and the requirements of the available setup methods."}
          </p>
          <Btn className="btn" to={ig ? "igGuide" : "waGuide"}>
            View setup guide
          </Btn>
        </article>
        <article>
          <h3>Explore Spur without connecting</h3>
          <p>
            {ig
              ? "See how customer conversations and business activity work using sample data."
              : "Experience Spur with sample business data while preparing your account."}
          </p>
          <Btn className="btn blue" to="sample">
            Explore sample data
          </Btn>
        </article>
      </div>
    </div>
  );
}
export function Modal({ type }: { type: string }) {
  const dialog = useRef<HTMLDialogElement>(null),
    open = useContext(actions),
    id = useId();
  const [expanded, set] = useState(false);
  const ig = type === "Instagram",
    wa = type === "WhatsApp",
    sample = type === "sample",
    guide = type.endsWith("Guide");
  useLayoutEffect(() => {
    const d = dialog.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby={id}
      className={type + (expanded ? " expanded" : "")}
      onCancel={(e) => {
        e.preventDefault();
        open("back");
      }}
    >
      <div className="row top">
        {sample ? (
          <span className="icon">
            <Grid2x2 />
          </span>
        ) : ig || wa ? (
          <>
            <Logo />
            <strong>•••</strong>
            <Channel name={type} />
          </>
        ) : null}
        <Btn aria-label="Close" to="back">
          <X />
        </Btn>
      </div>
      <h2 id={id}>
        {ig
          ? "Connect your Instagram account"
          : wa
            ? "Connect WhatsApp"
            : sample
              ? "Explore Spur with sample data"
              : guide
                ? "Setup guide"
                : "Outside this prototype"}
      </h2>
      {sample ? (
        <Sample />
      ) : ig || wa ? (
        <>
          {ig ? <Instagram /> : <WhatsApp expanded={expanded} />}
          <hr />
          <button
            className="toggle"
            aria-expanded={expanded}
            onClick={(e) => {
              const btn = e.currentTarget;
              set(!expanded);
              requestAnimationFrame(() => {
                if (!expanded) btn.closest("dialog")!.scrollTop = 10000;
                else btn.closest("dialog")!.scrollTop = 0;
              });
            }}
          >
            Only have a personal {ig ? "Instagram account" : "WhatsApp number"}?
            {expanded ? <ChevronUp /> : <ChevronDown />}
          </button>
          {expanded && <Guidance ig={ig} />}
          {ig && (
            <Btn className="later" to="back">
              Set up later
            </Btn>
          )}
        </>
      ) : (
        <>
          <p>
            {guide
              ? type === "igGuide"
                ? "Choose the profile you manage for your brand. In Instagram settings, review the professional account options and how switching affects privacy. Choose Business or Creator if appropriate, complete setup in Instagram, then return here and choose Continue with Instagram."
                : "Check whether your number is unused, registered with an API provider or used in the Business app. For a personal number, review business eligibility and chat history implications with Meta before changing anything. A separate fresh number is also an option. Return and select the matching setup method."
              : "This demo covers channel setup guidance and sample data. No external action was taken or account connected."}
          </p>
          <Btn className="btn" to="back">
            Back
          </Btn>
        </>
      )}
    </dialog>
  );
}
