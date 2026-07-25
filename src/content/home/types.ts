import type { Locale } from "@/lib/i18n";

export type ScenarioId = "missing" | "wrong" | "service";

export type ScenarioContent = {
  id: ScenarioId;
  label: string;
  message: string;
  issue: string;
  intent: string;
  record: string;
  item: string;
  paid: string;
};

export type ResolutionCopy = {
  title: string;
  action: string;
  outcome: string;
  response: string;
};

export type DemoContent = {
  section: {
    eyebrow: string;
    title: string;
    supporting: string;
    caption: string;
  };
  conditions: {
    title: string;
    supporting: string;
    policy: string;
    refundAllowed: string;
    replacementOnly: string;
    inventory: string;
    inStock: string;
    outOfStock: string;
    delivery: string;
    delayed: string;
    lost: string;
  };
  tabs: {
    label: string;
    customer: string;
    operator: string;
  };
  customer: {
    panelLabel: string;
    name: string;
    initials: string;
    online: string;
    emptyEyebrow: string;
    emptyTitle: string;
    messageLabel: string;
    placeholder: string;
    send: string;
    working: string;
    runAgain: string;
    operatorName: string;
    presetsLabel: string;
  };
  operator: {
    panelLabel: string;
    name: string;
    working: string;
    resolved: string;
    ready: string;
    live: string;
    waiting: string;
    waitingCopy: string;
    sourcesLabel: string;
    sources: [string, string, string, string, string, string];
  };
  scenarios: [ScenarioContent, ScenarioContent, ScenarioContent];
  steps: {
    labels: [string, string, string, string, string, string, string, string];
    understood: string;
    understoodDetail: string;
    policyFound: string;
    policyRefund: string;
    policyReplacement: string;
    recordFound: string;
    recordDetail: string;
    courierVerified: string;
    deliveryLost: string;
    deliveryDelayed: string;
    availabilityChecked: string;
    inventoryStock: string;
    inventoryOut: string;
    decisionDetail: string;
    operationsCompleted: string;
    crmUpdated: string;
    crmDetail: string;
  };
  resolutions: {
    service: ResolutionCopy;
    wrongStock: ResolutionCopy;
    wrongRefund: ResolutionCopy;
    wrongReview: ResolutionCopy;
    delayedChoice: ResolutionCopy;
    replacementStock: ResolutionCopy;
    replacementOut: ResolutionCopy;
    defaultRefund: ResolutionCopy;
  };
};

export type HomeContent = {
  locale: Locale;
  metadata: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogAlt: string;
  };
  navigation: {
    label: string;
    demo: string;
    operators: string;
    start: string;
    homeLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    supporting: string;
    cta: string;
    index: string;
  };
  demo: DemoContent;
  principles: {
    eyebrow: string;
    title: string;
    items: {
      number: string;
      title: string;
      copy: string;
    }[];
  };
  knowledge: {
    eyebrow: string;
    title: string;
    statement: string;
  };
  roles: {
    eyebrow: string;
    title: string;
    supporting: string;
    items: {
      number: string;
      title: string;
      copy: string;
    }[];
  };
  start: {
    eyebrow: string;
    title: string;
    supporting: string;
    cta: string;
  };
  footer: {
    rights: string;
    credential: string;
  };
};
