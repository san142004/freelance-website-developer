import {
  MessagesSquare,
  ClipboardList,
  Palette,
  CodeXml,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import type { ProcessStep as Step } from "@/types/process";
const icons = {
  discovery: MessagesSquare,
  planning: ClipboardList,
  design: Palette,
  development: CodeXml,
  testing: ShieldCheck,
  launch: Rocket,
};

export function ProcessStep({ step }: { step: Step }) {
  const Icon = icons[step.icon];
  return (
    <li className="process-step" data-process-step>
      <span className="process-marker" aria-hidden="true">
        <Icon size={19} />
      </span>
      <div className="process-step-number" aria-hidden="true">
        {String(step.number).padStart(2, "0")}
      </div>
      <div className="process-step-copy premium-card" data-card="process">
        <h3>{step.title}</h3>
        <p className="process-summary">{step.summary}</p>
        <p>{step.description}</p>
        <dl>
          <div>
            <dt>Developer</dt>
            <dd>{step.developer}</dd>
          </div>
          {step.client && (
            <div>
              <dt>Client</dt>
              <dd>{step.client}</dd>
            </div>
          )}
        </dl>
        <ul className="process-deliverables" aria-label="Expected deliverables">
          {step.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {step.scope && <p className="text-sm">{step.scope}</p>}
      </div>
    </li>
  );
}
