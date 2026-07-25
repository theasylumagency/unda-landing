import type { HomeContent } from "./types";

export const en: HomeContent = {
  locale: "en",
  metadata: {
    title: "unda.ai — Chaos, made operational",
    description:
      "Custom AI operators that turn your business knowledge, rules and tools into work that gets done.",
    ogTitle: "unda.ai — Chaos, made operational",
    ogDescription:
      "See how a custom AI operator understands a case, uses existing systems and completes the work.",
    ogAlt: "unda.ai — Chaos, made operational.",
  },
  navigation: {
    label: "Primary navigation",
    demo: "Live demo",
    operators: "Operators",
    start: "Start with the work",
    homeLabel: "unda.ai home",
  },
  hero: {
    eyebrow: "CUSTOM AI OPERATORS",
    title: "Routine no longer has to be yours.",
    supporting:
      "Built around your business's knowledge, rules and tools, AI operators take over repetitive work and keep it moving.",
    cta: "See an operator at work",
    index: "unda.ai / operator platform",
  },
  demo: {
    section: {
      eyebrow: "02 — LIVE OPERATOR DEMO",
      title: "One complaint. An entire business behind the answer.",
      supporting:
        "One angry message. Several disconnected systems. One operator that brings the whole case to resolution.",
      caption:
        "Interactive demonstration · Financial, CRM and courier actions are simulated in this demo environment.",
    },
    conditions: {
      title: "Change the business conditions",
      supporting: "The same operator will make a different decision.",
      policy: "Company policy",
      refundAllowed: "Refund allowed",
      replacementOnly: "Replacement only",
      inventory: "Inventory",
      inStock: "In stock",
      outOfStock: "Out of stock",
      delivery: "Delivery status",
      delayed: "Delayed",
      lost: "Lost in transit",
    },
    tabs: {
      label: "Demo panels",
      customer: "Customer view",
      operator: "Live operator",
    },
    customer: {
      panelLabel: "Customer chat",
      name: "Anna K.",
      initials: "AK",
      online: "Online",
      emptyEyebrow: "Customer resolution",
      emptyTitle: "How can we help?",
      messageLabel: "Customer message",
      placeholder: "Describe the problem as an angry customer…",
      send: "Send to operator",
      working: "Operator working…",
      runAgain: "Run again",
      operatorName: "unda.ai operator",
      presetsLabel: "Example requests",
    },
    operator: {
      panelLabel: "Live operator activity",
      name: "Customer Resolution Operator",
      working: "Working on case",
      resolved: "Case resolved",
      ready: "Operator ready",
      live: "LIVE",
      waiting: "Waiting for a customer request.",
      waitingCopy:
        "The operator can use company knowledge and connected tools to resolve the case.",
      sourcesLabel: "Connected sources",
      sources: ["Policy", "Orders", "Courier", "Inventory", "Payments", "CRM"],
    },
    scenarios: [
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
    ],
    steps: {
      labels: [
        "UNDERSTAND",
        "KNOWLEDGE",
        "ORDERS",
        "DELIVERY",
        "INVENTORY",
        "DECIDE",
        "ACT",
        "RESOLVE",
      ],
      understood: "Request understood",
      understoodDetail: "{issue} · {intent} · Angry · High priority",
      policyFound: "Relevant policy found",
      policyRefund: "Section 4.2 · Full refunds are allowed when delivery fails.",
      policyReplacement:
        "Section 4.2 · Replace when stock is available. Refunds need approval.",
      recordFound: "{record} found",
      recordDetail: "{item} · Paid {paid} · Anna K.",
      courierVerified: "Courier status verified",
      deliveryLost: "Lost in transit · Last update yesterday, 17:42",
      deliveryDelayed: "Delayed · New estimate in 2 days",
      availabilityChecked: "Availability checked",
      inventoryStock: "{item} · In stock",
      inventoryOut: "{item} · Out of stock · Restock in 12 days",
      decisionDetail: "Policy, live data and customer intent aligned",
      operationsCompleted: "Operations completed",
      crmUpdated: "CRM updated",
      crmDetail: "Case #CR-1092 · {outcome}",
    },
    resolutions: {
      service: {
        title: "Partial refund selected",
        action: "{paid} service review opened · 50% refund initiated",
        outcome: "Refund initiated · Review opened",
        response:
          "I’m sorry this was left incomplete. I checked your service record and confirmed that only half of the agreed work was delivered. I have initiated a 50% refund and opened a priority review for the remaining work. A specialist will confirm the next step today.",
      },
      wrongStock: {
        title: "Priority replacement selected",
        action: "Replacement created · Priority delivery added",
        outcome: "Replacement shipped · Case resolved",
        response:
          "I’m sorry we sent the wrong item. I verified your order and confirmed the error. A replacement is in stock, so I have created a priority shipment at no additional cost and added a 20% discount code, SORRY20, to your account.",
      },
      wrongRefund: {
        title: "Full refund selected",
        action: "{paid} refund initiated · Return waived",
        outcome: "Refund initiated · Case resolved",
        response:
          "I’m sorry we sent the wrong item. A replacement is currently unavailable, so I have issued a full refund of {paid}. You do not need to return the incorrect item.",
      },
      wrongReview: {
        title: "Manual review selected",
        action: "Priority review opened · Customer callback requested",
        outcome: "Review opened",
        response:
          "I’m sorry we sent the wrong item. A replacement is currently unavailable and your policy requires approval before a refund, so I have opened a priority review and requested a callback today.",
      },
      delayedChoice: {
        title: "Customer decision required",
        action: "Options prepared · Priority delivery or full refund",
        outcome: "Customer choice required",
        response:
          "Your order is delayed but still in transit. I can either upgrade the shipment to priority delivery at no cost or cancel the order and issue a full refund. Which option would you prefer?",
      },
      replacementStock: {
        title: "Priority replacement selected",
        action: "Replacement created · New tracking ID assigned",
        outcome: "Replacement shipped · Case resolved",
        response:
          "I checked the delivery status and confirmed that the original package was lost in transit. A replacement is available, so I have created a new priority shipment at no additional cost. You will receive the new tracking information shortly.",
      },
      replacementOut: {
        title: "Manual approval selected",
        action: "Refund exception requested · CRM case escalated",
        outcome: "Approval requested · Case escalated",
        response:
          "I confirmed that the package was lost and the item is currently out of stock. Your policy requires approval before a refund, so I have escalated the case with all checks completed. You will receive confirmation today.",
      },
      defaultRefund: {
        title: "Full refund selected",
        action: "{paid} refund initiated · SORRY20 created",
        outcome: "Refund initiated · Case resolved",
        response:
          "I’m very sorry about this. I checked your order and the courier has marked the package as {deliveryStatus}. Since the item is currently {inventoryStatus}, I have issued a full refund of {paid}. I have also added a 20% discount code, SORRY20, to your account.",
      },
    },
  },
  principles: {
    eyebrow: "03 — WHAT JUST HAPPENED",
    title: "Not a scripted response. A working operator.",
    items: [
      {
        number: "01",
        title: "It understood the situation.",
        copy: "Intent, urgency and the meaning behind the message.",
      },
      {
        number: "02",
        title: "It found the relevant knowledge.",
        copy: "The right policy, not a generic answer.",
      },
      {
        number: "03",
        title: "It used the existing tools.",
        copy: "Orders, delivery, inventory, payments and CRM.",
      },
      {
        number: "04",
        title: "It completed the work.",
        copy: "The process moved to a resolved state.",
      },
    ],
  },
  knowledge: {
    eyebrow: "04 — THE KNOWLEDGE ALREADY EXISTS",
    title: "Your next operator already exists.",
    statement:
      "It is scattered across your business knowledge, rules and tools. unda.ai brings it all together into an AI operator tailored to you — one that takes over routine work and creates room for new possibilities.",
  },
  roles: {
    eyebrow: "05 — YOUR OPERATOR WILL BE DIFFERENT",
    title: "Customer resolution is only one example.",
    supporting:
      "Your operator is shaped around the recurring work, knowledge and systems that already make your business yours.",
    items: [
      {
        number: "01",
        title: "From inbound request to proposal",
        copy: "Qualify, assemble context and move each opportunity forward.",
      },
      {
        number: "02",
        title: "Documents and decisions",
        copy: "Prepare the material people need to review and decide.",
      },
      {
        number: "03",
        title: "Orders and suppliers",
        copy: "Keep follow-ups, exceptions and handoffs moving.",
      },
      {
        number: "04",
        title: "Financial operations",
        copy: "Monitor recurring activity and surface what needs attention.",
      },
      {
        number: "05",
        title: "A role specific to your business",
        copy: "Any concrete, repeatable job built around your rules and tools.",
      },
    ],
  },
  start: {
    eyebrow: "06 — START WITH THE WORK",
    title: "You don’t need to know what kind of AI operator you need.",
    supporting:
      "Start with the work you no longer want to do every day. Show us where it starts, what it touches and what “done” looks like.",
    cta: "Show us the work",
  },
  footer: {
    rights: "© 2026 unda.ai",
    credential: "Created at The Asylum.",
  },
};
