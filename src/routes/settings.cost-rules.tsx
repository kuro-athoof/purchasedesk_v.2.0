import { createFileRoute } from "@tanstack/react-router";
import { RatesPage } from "./settings.country-rates";

export const Route = createFileRoute("/settings/cost-rules")({
  head: () => ({ meta: [{ title: "Cost Rules · PurchaseDesk" }] }),
  component: () => <RatesPage title="Cost Rules" description="COF, markup percentages, and pricing formulas with full audit history." />,
});
