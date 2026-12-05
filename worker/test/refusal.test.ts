import { describe, expect, it } from "vitest";
import { cleanModelAnswer, dropContradictedRefusal } from "../../src/lib/ask/answer";

const R = "The available GaitAI information does not establish that.";

describe("a refusal the answer itself contradicts", () => {
  it("drops the refusal when the grounded part says GaitAI has built products", () => {
    const raw = `${R} However, the GaitAI record documents that GaitAI has built real, working products. It has developed 5 engineered applications.`;
    expect(dropContradictedRefusal(raw)).toBe("GaitAI has built real, working products. It has developed 5 engineered applications.");
  });

  it("drops it for 'developed' with no 'record documents that' lead-in", () => {
    expect(dropContradictedRefusal(`${R} However, GaitAI has developed 5 engineered applications.`)).toBe(
      "GaitAI has developed 5 engineered applications.",
    );
  });

  it("drops it when the model restates the opposite ('does establish that')", () => {
    expect(
      dropContradictedRefusal(`${R} The available GaitAI information does establish that GaitAI has built real, working products.`),
    ).toBe("GaitAI has built real, working products.");
  });

  it("keeps a true refusal about customers even when 'However' follows", () => {
    const raw = `${R} However, GaitAI documents WalkScan as a dedicated hospital product.`;
    expect(dropContradictedRefusal(raw)).toBe(raw);
  });

  it("keeps a validation refusal", () => {
    const raw = `${R} However, the record documents that GaitCompare is a forensic gait-comparison application.`;
    expect(dropContradictedRefusal(raw)).toBe(raw);
  });

  it("keeps a plain refusal and collapses a repeated one", () => {
    expect(dropContradictedRefusal(R)).toBe(R);
    expect(dropContradictedRefusal(`${R} ${R}`)).toBe(R);
  });

  it("is part of cleanModelAnswer", () => {
    expect(cleanModelAnswer(`${R} However, GaitAI has built products.`)).toBe("GaitAI has built products.");
  });
});
