"use client";

import { CheckIcon } from "./Icons";

// 3-step journey: 1 ditanya -> 2 suara mak -> 3 kad resepi.
// current = 1..3. steps before current are done.
export function WorkflowStepper({ current }: { current: 1 | 2 | 3 }) {
  const steps = ["Ditanya", "Suara Mak", "Kad Resepi"];
  return (
    <div className="stepper" role="group" aria-label="Kemajuan resepi">
      {steps.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const now = n === current;
        return (
          <span key={label} style={{ display: "contents" }}>
            <span
              className={`stepper__step${done ? " stepper__step--done" : ""}${now ? " stepper__step--now" : ""}`}
            >
              {done ? <CheckIcon width={13} height={13} /> : <span className="stepper__dot" aria-hidden="true" />}
              {label}
            </span>
            {n < steps.length ? <span className="stepper__sep" aria-hidden="true" /> : null}
          </span>
        );
      })}
    </div>
  );
}
