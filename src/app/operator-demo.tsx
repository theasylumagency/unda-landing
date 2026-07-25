"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type ScenarioId = "missing" | "wrong" | "service";
type Policy = "refund" | "replacement";
type Inventory = "stock" | "out";
type Delivery = "delayed" | "lost";
type MobilePanel = "customer" | "operator";

type Scenario = {
  id: ScenarioId;
  label: string;
  message: string;
  issue: string;
  intent: string;
  record: string;
  item: string;
  paid: string;
};

type DemoStep = {
  label: string;
  title: string;
  detail: string;
  source?: string;
};

const scenarios: Scenario[] = [
  {
    id: "missing",
    label: "Missing order",
    message:
      "My order is three days late. The courier never called me. I don’t need it anymore — refund my money.",
    issue: "Missing order",
    intent: "Refund",
    record: "Order #88492",
    item: "Wireless Headphones",
    paid: "€129",
  },
  {
    id: "wrong",
    label: "Wrong item",
    message:
      "You sent me the wrong product and now nobody is answering. I want this fixed today.",
    issue: "Wrong item",
    intent: "Replacement",
    record: "Order #88492",
    item: "Wireless Headphones",
    paid: "€129",
  },
  {
    id: "service",
    label: "Service complaint",
    message:
      "I paid for the full service, but half the work was never completed. I want an explanation and a refund.",
    issue: "Incomplete service",
    intent: "Refund",
    record: "Case #88492",
    item: "Onboarding service",
    paid: "€420",
  },
];

const sourceNames = ["Policy", "Orders", "Courier", "Inventory", "Payments", "CRM"];

function getResolution(
  scenario: Scenario,
  policy: Policy,
  inventory: Inventory,
  delivery: Delivery,
) {
  if (scenario.id === "service") {
    return {
      title: "Partial refund selected",
      action: `${scenario.paid} service review opened · 50% refund initiated`,
      outcome: "Refund initiated · Review opened",
      response:
        "I’m sorry this was left incomplete. I checked your service record and confirmed that only half of the agreed work was delivered. I have initiated a 50% refund and opened a priority review for the remaining work. A specialist will confirm the next step today.",
    };
  }

  if (scenario.id === "wrong") {
    if (inventory === "stock") {
      return {
        title: "Priority replacement selected",
        action: "Replacement created · Priority delivery added",
        outcome: "Replacement shipped · Case resolved",
        response:
          "I’m sorry we sent the wrong item. I verified your order and confirmed the error. A replacement is in stock, so I have created a priority shipment at no additional cost and added a 20% discount code, SORRY20, to your account.",
      };
    }
    return {
      title: policy === "refund" ? "Full refund selected" : "Manual review selected",
      action:
        policy === "refund"
          ? `${scenario.paid} refund initiated · Return waived`
          : "Priority review opened · Customer callback requested",
      outcome: policy === "refund" ? "Refund initiated · Case resolved" : "Review opened",
      response:
        policy === "refund"
          ? `I’m sorry we sent the wrong item. A replacement is currently unavailable, so I have issued a full refund of ${scenario.paid}. You do not need to return the incorrect item.`
          : "I’m sorry we sent the wrong item. A replacement is currently unavailable and your policy requires approval before a refund, so I have opened a priority review and requested a callback today.",
    };
  }

  if (delivery === "delayed" && inventory === "stock") {
    return {
      title: "Customer decision required",
      action: "Options prepared · Priority delivery or full refund",
      outcome: "Customer choice required",
      response:
        "Your order is delayed but still in transit. I can either upgrade the shipment to priority delivery at no cost or cancel the order and issue a full refund. Which option would you prefer?",
    };
  }

  if (policy === "replacement" && inventory === "stock") {
    return {
      title: "Priority replacement selected",
      action: "Replacement created · New tracking ID assigned",
      outcome: "Replacement shipped · Case resolved",
      response:
        "I checked the delivery status and confirmed that the original package was lost in transit. A replacement is available, so I have created a new priority shipment at no additional cost. You will receive the new tracking information shortly.",
    };
  }

  if (policy === "replacement" && inventory === "out") {
    return {
      title: "Manual approval selected",
      action: "Refund exception requested · CRM case escalated",
      outcome: "Approval requested · Case escalated",
      response:
        "I confirmed that the package was lost and the item is currently out of stock. Your policy requires approval before a refund, so I have escalated the case with all checks completed. You will receive confirmation today.",
    };
  }

  return {
    title: "Full refund selected",
    action: `${scenario.paid} refund initiated · SORRY20 created`,
    outcome: "Refund initiated · Case resolved",
    response: `I’m very sorry about this. I checked your order and the courier has marked the package as ${delivery === "lost" ? "lost in transit" : "delayed"}. Since the item is currently ${inventory === "out" ? "out of stock" : "available"}, I have issued a full refund of ${scenario.paid}. I have also added a 20% discount code, SORRY20, to your account.`,
  };
}

function buildSteps(
  scenario: Scenario,
  policy: Policy,
  inventory: Inventory,
  delivery: Delivery,
  resolution: ReturnType<typeof getResolution>,
): DemoStep[] {
  const policyText =
    policy === "refund"
      ? "Full refunds are allowed when delivery fails."
      : "Replace when stock is available. Refunds need approval.";

  return [
    {
      label: "UNDERSTAND",
      title: "Request understood",
      detail: `${scenario.issue} · ${scenario.intent} · Angry · High priority`,
    },
    {
      label: "KNOWLEDGE",
      title: "Relevant policy found",
      detail: `Section 4.2 · ${policyText}`,
      source: "Policy",
    },
    {
      label: "ORDERS",
      title: `${scenario.record} found`,
      detail: `${scenario.item} · Paid ${scenario.paid} · Anna K.`,
      source: "Orders",
    },
    {
      label: "DELIVERY",
      title: "Courier status verified",
      detail:
        delivery === "lost"
          ? "Lost in transit · Last update yesterday, 17:42"
          : "Delayed · New estimate in 2 days",
      source: "Courier",
    },
    {
      label: "INVENTORY",
      title: "Availability checked",
      detail:
        inventory === "stock"
          ? `${scenario.item} · In stock`
          : `${scenario.item} · Out of stock · Restock in 12 days`,
      source: "Inventory",
    },
    {
      label: "DECIDE",
      title: resolution.title,
      detail: "Policy, live data and customer intent aligned",
    },
    {
      label: "ACT",
      title: "Operations completed",
      detail: resolution.action,
      source: "Payments",
    },
    {
      label: "RESOLVE",
      title: "CRM updated",
      detail: `Case #CR-1092 · ${resolution.outcome}`,
      source: "CRM",
    },
  ];
}

function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  disabled: boolean;
}) {
  return (
    <fieldset className="condition-control" disabled={disabled}>
      <legend>{label}</legend>
      <div>
        {options.map((option) => (
          <label
            className={value === option.value ? "segment selected" : "segment"}
            key={option.value}
          >
            <input
              type="radio"
              name={label}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function TypedResponse({ text }: { text: string }) {
  const [visible, setVisible] = useState("");

  useEffect(() => {
    setVisible("");
    let index = 0;
    const interval = window.setInterval(() => {
      index += 4;
      setVisible(text.slice(0, index));
      if (index >= text.length) window.clearInterval(interval);
    }, 18);
    return () => window.clearInterval(interval);
  }, [text]);

  return (
    <p className="operator-response">
      {visible}
      {visible.length < text.length ? <span className="typing-caret" /> : null}
    </p>
  );
}

export function OperatorDemo() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("missing");
  const [message, setMessage] = useState(scenarios[0].message);
  const [policy, setPolicy] = useState<Policy>("refund");
  const [inventory, setInventory] = useState<Inventory>("out");
  const [delivery, setDelivery] = useState<Delivery>("lost");
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>("customer");
  const runId = useRef(0);

  const scenario =
    scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];
  const resolution = useMemo(
    () => getResolution(scenario, policy, inventory, delivery),
    [scenario, policy, inventory, delivery],
  );
  const steps = useMemo(
    () => buildSteps(scenario, policy, inventory, delivery, resolution),
    [scenario, policy, inventory, delivery, resolution],
  );
  const complete = progress >= steps.length;

  useEffect(() => {
    if (!running) return;

    const currentRun = runId.current;
    let nextProgress = 0;
    const interval = window.setInterval(() => {
      if (currentRun !== runId.current) {
        window.clearInterval(interval);
        return;
      }
      nextProgress += 1;
      setProgress(nextProgress);
      if (nextProgress >= steps.length) {
        window.clearInterval(interval);
        setRunning(false);
        window.setTimeout(() => setMobilePanel("customer"), 900);
      }
    }, 1050);

    return () => window.clearInterval(interval);
  }, [running, steps.length]);

  function selectScenario(next: Scenario) {
    if (running) return;
    setScenarioId(next.id);
    setMessage(next.message);
    setProgress(0);
  }

  function runDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;
    runId.current += 1;
    setProgress(0);
    setRunning(true);
    setMobilePanel("operator");
  }

  return (
    <div className="demo-shell">
      <div className="conditions">
        <div className="conditions-copy">
          <strong>Change the business conditions</strong>
          <span>The same operator will make a different decision.</span>
        </div>
        <div className="conditions-grid">
          <SegmentedControl
            label="Company policy"
            value={policy}
            options={[
              { value: "refund", label: "Refund allowed" },
              { value: "replacement", label: "Replacement only" },
            ]}
            onChange={(value) => {
              setPolicy(value);
              setProgress(0);
            }}
            disabled={running}
          />
          <SegmentedControl
            label="Inventory"
            value={inventory}
            options={[
              { value: "stock", label: "In stock" },
              { value: "out", label: "Out of stock" },
            ]}
            onChange={(value) => {
              setInventory(value);
              setProgress(0);
            }}
            disabled={running}
          />
          <SegmentedControl
            label="Delivery status"
            value={delivery}
            options={[
              { value: "delayed", label: "Delayed" },
              { value: "lost", label: "Lost in transit" },
            ]}
            onChange={(value) => {
              setDelivery(value);
              setProgress(0);
            }}
            disabled={running}
          />
        </div>
      </div>

      <div className="mobile-tabs" role="tablist" aria-label="Demo panels">
        <button
          type="button"
          role="tab"
          aria-selected={mobilePanel === "customer"}
          onClick={() => setMobilePanel("customer")}
        >
          Customer view
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobilePanel === "operator"}
          onClick={() => setMobilePanel("operator")}
        >
          Live operator
        </button>
      </div>

      <div className="demo-workspace">
        <section
          className={`customer-panel ${mobilePanel === "customer" ? "mobile-active" : ""}`}
          aria-label="Customer chat"
        >
          <div className="panel-header">
            <div>
              <span className="avatar">AK</span>
              <span>
                <strong>Anna K.</strong>
                <small>{scenario.record}</small>
              </span>
            </div>
            <span className="online-status">Online</span>
          </div>

          <div className="chat-body" aria-live="polite">
            {progress > 0 ? (
              <div className="message customer-message">{message}</div>
            ) : (
              <div className="chat-empty">
                <span>Customer resolution</span>
                <strong>How can we help?</strong>
              </div>
            )}
            {complete ? (
              <div className="message operator-message">
                <span className="mini-wordmark">unda.ai operator</span>
                <TypedResponse key={resolution.response} text={resolution.response} />
                <small>{resolution.outcome}</small>
              </div>
            ) : null}
          </div>

          <form className="chat-compose" onSubmit={runDemo}>
            <div className="presets" aria-label="Example requests">
              {scenarios.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={item.id === scenarioId ? "preset active" : "preset"}
                  disabled={running}
                  onClick={() => selectScenario(item)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <label className="sr-only" htmlFor="customer-message">
              Customer message
            </label>
            <textarea
              id="customer-message"
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                setProgress(0);
              }}
              disabled={running}
              placeholder="Describe the problem as an angry customer…"
              rows={3}
            />
            <button
              className="send-button"
              type="submit"
              disabled={running || !message.trim()}
            >
              {running ? "Operator working…" : complete ? "Run again" : "Send to operator"}
              <span aria-hidden="true">{running ? "···" : "↗"}</span>
            </button>
          </form>
        </section>

        <section
          className={`operator-panel ${mobilePanel === "operator" ? "mobile-active" : ""}`}
          aria-label="Live operator activity"
        >
          <div className="operator-panel-header">
            <div>
              <span className={running ? "operator-pulse active" : "operator-pulse"} />
              <span>
                <strong>Customer Resolution Operator</strong>
                <small>
                  {running ? "Working on case" : complete ? "Case resolved" : "Operator ready"}
                </small>
              </span>
            </div>
            <span className="live-badge">LIVE</span>
          </div>

          <div className="operator-stage">
            {progress === 0 ? (
              <div className="operator-ready">
                <span className="ready-mark">O</span>
                <strong>Waiting for a customer request.</strong>
                <p>
                  The operator can use company knowledge and connected tools to
                  resolve the case.
                </p>
              </div>
            ) : (
              <ol className="step-list" aria-live="polite">
                {steps.slice(0, progress).map((step, index) => (
                  <li
                    className={
                      running && index === progress - 1 ? "operator-step current" : "operator-step done"
                    }
                    key={`${step.label}-${step.title}`}
                  >
                    <span className="step-index">
                      {index < progress - 1 || complete ? "✓" : String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <small>{step.label}</small>
                      <strong>{step.title}</strong>
                      <p>{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="sources" aria-label="Connected sources">
            {sourceNames.map((source) => {
              const sourceActive = steps
                .slice(0, progress)
                .some((step) => step.source === source);
              return (
                <span className={sourceActive ? "source-chip active" : "source-chip"} key={source}>
                  <i />
                  {source}
                </span>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
