"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import type {
  DemoContent,
  ResolutionCopy,
  ScenarioContent,
  ScenarioId,
} from "@/content/home";

type Policy = "refund" | "replacement";
type Inventory = "stock" | "out";
type Delivery = "delayed" | "lost";
type MobilePanel = "customer" | "operator";
type SourceId = "policy" | "orders" | "courier" | "inventory" | "payments" | "crm";

type DemoStep = {
  label: string;
  title: string;
  detail: string;
  source?: SourceId;
};

function interpolate(
  template: string,
  values: Record<string, string>,
): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, value),
    template,
  );
}

function resolveCopy(
  copy: ResolutionCopy,
  values: Record<string, string>,
) {
  return {
    title: interpolate(copy.title, values),
    action: interpolate(copy.action, values),
    outcome: interpolate(copy.outcome, values),
    response: interpolate(copy.response, values),
  };
}

function getResolution(
  content: DemoContent,
  scenario: ScenarioContent,
  policy: Policy,
  inventory: Inventory,
  delivery: Delivery,
) {
  const values = {
    paid: scenario.paid,
    deliveryStatus:
      delivery === "lost"
        ? content.conditions.lost.toLowerCase()
        : content.conditions.delayed.toLowerCase(),
    inventoryStatus:
      inventory === "out"
        ? content.conditions.outOfStock.toLowerCase()
        : content.conditions.inStock.toLowerCase(),
  };

  if (scenario.id === "service") {
    return resolveCopy(content.resolutions.service, values);
  }

  if (scenario.id === "wrong") {
    if (inventory === "stock") {
      return resolveCopy(content.resolutions.wrongStock, values);
    }

    return resolveCopy(
      policy === "refund"
        ? content.resolutions.wrongRefund
        : content.resolutions.wrongReview,
      values,
    );
  }

  if (delivery === "delayed" && inventory === "stock") {
    return resolveCopy(content.resolutions.delayedChoice, values);
  }

  if (policy === "replacement" && inventory === "stock") {
    return resolveCopy(content.resolutions.replacementStock, values);
  }

  if (policy === "replacement" && inventory === "out") {
    return resolveCopy(content.resolutions.replacementOut, values);
  }

  return resolveCopy(content.resolutions.defaultRefund, values);
}

function buildSteps(
  content: DemoContent,
  scenario: ScenarioContent,
  policy: Policy,
  inventory: Inventory,
  delivery: Delivery,
  resolution: ReturnType<typeof getResolution>,
): DemoStep[] {
  const copy = content.steps;

  return [
    {
      label: copy.labels[0],
      title: copy.understood,
      detail: interpolate(copy.understoodDetail, {
        issue: scenario.issue,
        intent: scenario.intent,
      }),
    },
    {
      label: copy.labels[1],
      title: copy.policyFound,
      detail:
        policy === "refund" ? copy.policyRefund : copy.policyReplacement,
      source: "policy",
    },
    {
      label: copy.labels[2],
      title: interpolate(copy.recordFound, { record: scenario.record }),
      detail: interpolate(copy.recordDetail, {
        item: scenario.item,
        paid: scenario.paid,
      }),
      source: "orders",
    },
    {
      label: copy.labels[3],
      title: copy.courierVerified,
      detail:
        delivery === "lost" ? copy.deliveryLost : copy.deliveryDelayed,
      source: "courier",
    },
    {
      label: copy.labels[4],
      title: copy.availabilityChecked,
      detail: interpolate(
        inventory === "stock" ? copy.inventoryStock : copy.inventoryOut,
        { item: scenario.item },
      ),
      source: "inventory",
    },
    {
      label: copy.labels[5],
      title: resolution.title,
      detail: copy.decisionDetail,
    },
    {
      label: copy.labels[6],
      title: copy.operationsCompleted,
      detail: resolution.action,
      source: "payments",
    },
    {
      label: copy.labels[7],
      title: copy.crmUpdated,
      detail: interpolate(copy.crmDetail, { outcome: resolution.outcome }),
      source: "crm",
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

export function OperatorDemo({ content }: { content: DemoContent }) {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("missing");
  const [message, setMessage] = useState(content.scenarios[0].message);
  const [policy, setPolicy] = useState<Policy>("refund");
  const [inventory, setInventory] = useState<Inventory>("out");
  const [delivery, setDelivery] = useState<Delivery>("lost");
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>("customer");
  const runId = useRef(0);

  const scenario =
    content.scenarios.find((item) => item.id === scenarioId) ??
    content.scenarios[0];
  const resolution = useMemo(
    () => getResolution(content, scenario, policy, inventory, delivery),
    [content, scenario, policy, inventory, delivery],
  );
  const steps = useMemo(
    () =>
      buildSteps(
        content,
        scenario,
        policy,
        inventory,
        delivery,
        resolution,
      ),
    [content, scenario, policy, inventory, delivery, resolution],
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

  function selectScenario(next: ScenarioContent) {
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

  const sourceIds: SourceId[] = [
    "policy",
    "orders",
    "courier",
    "inventory",
    "payments",
    "crm",
  ];

  return (
    <div className="demo-shell">
      <div className="conditions">
        <div className="conditions-copy">
          <strong>{content.conditions.title}</strong>
          <span>{content.conditions.supporting}</span>
        </div>
        <div className="conditions-grid">
          <SegmentedControl
            label={content.conditions.policy}
            value={policy}
            options={[
              {
                value: "refund",
                label: content.conditions.refundAllowed,
              },
              {
                value: "replacement",
                label: content.conditions.replacementOnly,
              },
            ]}
            onChange={(value) => {
              setPolicy(value);
              setProgress(0);
            }}
            disabled={running}
          />
          <SegmentedControl
            label={content.conditions.inventory}
            value={inventory}
            options={[
              { value: "stock", label: content.conditions.inStock },
              { value: "out", label: content.conditions.outOfStock },
            ]}
            onChange={(value) => {
              setInventory(value);
              setProgress(0);
            }}
            disabled={running}
          />
          <SegmentedControl
            label={content.conditions.delivery}
            value={delivery}
            options={[
              { value: "delayed", label: content.conditions.delayed },
              { value: "lost", label: content.conditions.lost },
            ]}
            onChange={(value) => {
              setDelivery(value);
              setProgress(0);
            }}
            disabled={running}
          />
        </div>
      </div>

      <div
        className="mobile-tabs"
        role="tablist"
        aria-label={content.tabs.label}
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobilePanel === "customer"}
          onClick={() => setMobilePanel("customer")}
        >
          {content.tabs.customer}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobilePanel === "operator"}
          onClick={() => setMobilePanel("operator")}
        >
          {content.tabs.operator}
        </button>
      </div>

      <div className="demo-workspace">
        <section
          className={`customer-panel ${
            mobilePanel === "customer" ? "mobile-active" : ""
          }`}
          aria-label={content.customer.panelLabel}
        >
          <div className="panel-header">
            <div>
              <span className="avatar">{content.customer.initials}</span>
              <span>
                <strong>{content.customer.name}</strong>
                <small>{scenario.record}</small>
              </span>
            </div>
            <span className="online-status">{content.customer.online}</span>
          </div>

          <div className="chat-body" aria-live="polite">
            {progress > 0 ? (
              <div className="message customer-message">{message}</div>
            ) : (
              <div className="chat-empty">
                <span>{content.customer.emptyEyebrow}</span>
                <strong>{content.customer.emptyTitle}</strong>
              </div>
            )}
            {complete ? (
              <div className="message operator-message">
                <span className="mini-wordmark">
                  {content.customer.operatorName}
                </span>
                <TypedResponse
                  key={resolution.response}
                  text={resolution.response}
                />
                <small>{resolution.outcome}</small>
              </div>
            ) : null}
          </div>

          <form className="chat-compose" onSubmit={runDemo}>
            <div
              className="presets"
              aria-label={content.customer.presetsLabel}
            >
              {content.scenarios.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={
                    item.id === scenarioId ? "preset active" : "preset"
                  }
                  disabled={running}
                  onClick={() => selectScenario(item)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <label className="sr-only" htmlFor="customer-message">
              {content.customer.messageLabel}
            </label>
            <textarea
              id="customer-message"
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                setProgress(0);
              }}
              disabled={running}
              placeholder={content.customer.placeholder}
              rows={3}
            />
            <button
              className="send-button"
              type="submit"
              disabled={running || !message.trim()}
            >
              {running
                ? content.customer.working
                : complete
                  ? content.customer.runAgain
                  : content.customer.send}
              <span aria-hidden="true">{running ? "···" : "↗"}</span>
            </button>
          </form>
        </section>

        <section
          className={`operator-panel ${
            mobilePanel === "operator" ? "mobile-active" : ""
          }`}
          aria-label={content.operator.panelLabel}
        >
          <div className="operator-panel-header">
            <div>
              <span
                className={
                  running ? "operator-pulse active" : "operator-pulse"
                }
              />
              <span>
                <strong>{content.operator.name}</strong>
                <small>
                  {running
                    ? content.operator.working
                    : complete
                      ? content.operator.resolved
                      : content.operator.ready}
                </small>
              </span>
            </div>
            <span className="live-badge">{content.operator.live}</span>
          </div>

          <div className="operator-stage">
            {progress === 0 ? (
              <div className="operator-ready">
                <span className="ready-mark" aria-hidden="true">●</span>
                <strong>{content.operator.waiting}</strong>
                <p>{content.operator.waitingCopy}</p>
              </div>
            ) : (
              <ol className="step-list" aria-live="polite">
                {steps.slice(0, progress).map((step, index) => (
                  <li
                    className={
                      running && index === progress - 1
                        ? "operator-step current"
                        : "operator-step done"
                    }
                    key={`${step.label}-${step.title}`}
                  >
                    <span className="step-index">
                      {index < progress - 1 || complete
                        ? "✓"
                        : String(index + 1).padStart(2, "0")}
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

          <div
            className="sources"
            aria-label={content.operator.sourcesLabel}
          >
            {sourceIds.map((sourceId, index) => {
              const sourceActive = steps
                .slice(0, progress)
                .some((step) => step.source === sourceId);
              return (
                <span
                  className={
                    sourceActive ? "source-chip active" : "source-chip"
                  }
                  key={sourceId}
                >
                  <i />
                  {content.operator.sources[index]}
                </span>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
