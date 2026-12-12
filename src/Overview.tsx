import {
  Inbox,
  Bot,
  Workflow,
  Network,
  Calendar,
  MessageSquare,
} from "lucide-react";
import { Btn, Channel, Logo } from "./ui";
const conversations = [
  [
    "Maya Patel",
    "Instagram",
    "Product availability",
    "2m",
    "Is the Linen Overshirt in Olive (Size M) back in stock this week?",
  ],
  [
    "Daniel Brooks",
    "WhatsApp",
    "Order status",
    "8m",
    "Checking on order #SP-4821 — has my package left the warehouse yet?",
  ],
  [
    "Chloe Martin",
    "Website chat",
    "Shipping",
    "14m",
    "Do you offer express 2-day shipping to Austin, TX if I order today?",
  ],
];
function Results() {
  const points = [
    106, 98, 102, 88, 94, 79, 84, 71, 76, 65, 73, 57, 63, 49, 55, 43, 51, 37,
    45, 33, 27, 39, 25, 17, 29, 19, 11, 23, 9, 5,
  ]
    .map((y, i) => i * 32.75 + "," + y)
    .join(" ");
  return (
    <article className="results">
      <strong>128</strong>
      <em className="green">+24%</em>
      <div className="row">
        Total conversations (sample), vs 103 in the 30 days before.
        <span>
          <u /> Daily conversations
        </span>
      </div>
      <svg
        viewBox="0 0 950 122"
        preserveAspectRatio="none"
        aria-label="Daily conversations trending upward"
      >
        <polygon points={"0,120 " + points + " 950,120"} fill="#f1f6ff" />
        {[1, 41, 81, 120].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "h950"}
            stroke="#e1e5ea"
            strokeDasharray={y === 120 ? "" : "4 4"}
          />
        ))}
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle
          cx="851.5"
          cy="11"
          r="4"
          fill="white"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="949"
          cy="5"
          r="4.5"
          fill="currentColor"
          stroke="white"
          strokeWidth="2"
        />
      </svg>
      <div className="row">
        Wed 11 Nov<span>Tue 25 Nov</span>Thu 10 Dec
      </div>
    </article>
  );
}
function Channels({ sample }: { sample: boolean }) {
  return (
    <article>
      <h3>
        Channels
        <Btn className="blue">{sample ? "3 connected" : "All healthy"}</Btn>
      </h3>
      {(sample
        ? [
            ["Instagram", "@aurabotanics.shop"],
            ["WhatsApp", "+1 (415) 555-0194"],
            ["Website chat", "aurabotanics.shop"],
          ]
        : [["Website chat", "azwaterbot.org"]]
      ).map(([name, address]) => (
        <div className="row live" key={name}>
          <Channel name={name} />
          <div>
            <b>{address}</b>
            <br />
            {name} · Live
          </div>
          <u />
        </div>
      ))}
      {sample ? (
        <footer>
          Sample channels active
          <Btn className="blue" to="exit">
            Exit sample data
          </Btn>
        </footer>
      ) : (
        <>
          <hr />
          <small>Included in your plan</small>
          {["WhatsApp", "Instagram", "Messenger"].map((n) => (
            <div className="row link" key={n}>
              <Channel name={n} />
              {n}
              <Btn className="blue" to={n}>
                Connect &gt;
              </Btn>
            </div>
          ))}
        </>
      )}
    </article>
  );
}
function Resources() {
  return (
    <>
      <article>
        <h3>
          Resources<Btn className="blue">Manage plan</Btn>
        </h3>
        {["AI credits", "Seats"].map((n, i) => (
          <div key={n} className="resource">
            {!!i && <hr />}
            {n}
            <div className="row">
              <strong>{i ? "1 of 2" : "700"}</strong>
              <Btn className="btn">{i ? "Invite" : "Buy credits"}</Btn>
            </div>
            {i ? "1 seat free on your plan" : "0 used · resets 09 Jan"}
          </div>
        ))}
      </article>
      <article>
        <h3>
          What's new<em>NEW</em>
        </h3>
        <div className="note">
          <Logo />
          <div>
            21 Oct<h3>Welcome to the new Spur</h3>
          </div>
        </div>
        <p>
          Rebuilt from the ground up: a home page that tells you what needs you,
          a faster inbox, and every channel in one calm place. Same account,
          same data.
        </p>
        <Btn className="blue">Read release notes →</Btn>
      </article>
    </>
  );
}
function Conversations() {
  return (
    <article className="messages">
      <h3>
        Unread conversations<em>12 unread</em>
        <Btn className="blue">Open inbox</Btn>
      </h3>
      {conversations.map(([person, channel, tag, time, body]) => (
        <div key={person} className="row message">
          <Channel name={channel} />
          <div>
            <h3>
              {person}
              <span>
                {channel}
                {channel === "Instagram" && " DM"}
              </span>
              <small>{tag}</small>
            </h3>
            <p>"{body}"</p>
          </div>
          <time>{time} ago</time>
        </div>
      ))}
      <footer>
        Sample customer messages from Aura Botanics
        <Btn className="blue">View all 12 →</Btn>
      </footer>
    </article>
  );
}
export function Overview({ sample }: { sample: boolean }) {
  const data = sample
    ? ([
        ["Inbox", "Open inbox", "12", "unread conversations (sample)", Inbox],
        ["AI agents", "View agents", "2", "active · 84% auto-resolved", Bot],
        ["Workflows", "View all", "4", "active · 62 runs this week", Workflow],
        ["Channels", "Healthy", "3", "connected channels (sample)", Network],
      ] as const)
    : ([
        [
          "Results",
          "11 Nov – 10 Dec",
          "0",
          "Conversations, vs prior 30 days",
          null,
        ],
        ["Inbox", "Open inbox", "0", "waiting · everyone answered", Inbox],
        [
          "Website chat",
          "Live",
          "0",
          "visitor chats in this period",
          MessageSquare,
        ],
        [
          "Unread",
          "View all",
          "You're all caught up",
          "Unread conversations appear here.",
          null,
        ],
      ] as const);
  return (
    <>
      <h2>
        {sample ? "Results" : "Business overview"}
        <Btn className="btn">
          <Calendar />
          Last 30 days
        </Btn>
      </h2>
      {sample && (
        <>
          <Results />
          <h2>Running now</h2>
        </>
      )}
      <div className="grid metrics">
        {data.map(([title, link, value, detail, Icon]) => (
          <article key={title}>
            <div className="row">
              {Icon && <Icon />}
              {title}
              {["Live", "Healthy"].includes(link) ? (
                <span className="healthy">● {link}</span>
              ) : title === "Results" ? (
                <span>{link}</span>
              ) : (
                <Btn className="blue">{link}</Btn>
              )}
            </div>
            {value.length > 4 ? (
              <h3>
                <u />
                {value}
              </h3>
            ) : (
              <strong>{value}</strong>
            )}
            <p>{detail}</p>
          </article>
        ))}
      </div>
      {sample && <h2>Worth a look</h2>}
      <div className="grid bottom">
        {sample && <Conversations />}
        <Channels sample={sample} />
        {!sample && <Resources />}
      </div>
    </>
  );
}
