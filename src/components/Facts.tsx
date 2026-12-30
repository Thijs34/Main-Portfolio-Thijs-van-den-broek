import { useLanguage } from "../i18n/language";
import type { Fact } from "../projects/types";

/** Short facts or numbers, each with what it stands for. */
export const Facts = ({ facts }: { facts: Fact[] }) => {
  const { t } = useLanguage();
  return (
    <dl className="facts">
      {facts.map(({ value, label }) => (
        <div key={typeof value === "string" ? value : value.en}>
          <dt>{t(label)}</dt>
          <dd>{typeof value === "string" ? value : t(value)}</dd>
        </div>
      ))}
    </dl>
  );
};
