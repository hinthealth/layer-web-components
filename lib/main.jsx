import React from "react";
import {
  AccountingOverview,
  BookkeepingOverview,
  BankTransactionsWithLinkedAccounts,
  GeneralLedgerView,
  Onboarding,
  Reports,
} from "@layerfi/components";
import defineLayerWebComponent from "./utils/define-layer-web-component";

// We had to add a patch (with patch-package) to fix the build process.
// After layer fixes the build process, we can remove the patch and its dependencies.
// Cleanup:
// - Remove patch-package package
// - Remove postinstall-postinstall package
// - Remove "postinstall" script from package.json
// - Remove the patchs folder
import "../node_modules/@layerfi/components/dist/index.css";


defineLayerWebComponent("layer-onboarding", <Onboarding />);
defineLayerWebComponent(
  "layer-accounting-overview",
  <div>
    <Onboarding />
    <AccountingOverview />
  </div>,
);
defineLayerWebComponent(
  "layer-bookkeeping-overview",
  <div>
    <Onboarding />
    <BookkeepingOverview />
  </div>,
);
defineLayerWebComponent(
  "layer-bank-transactions-with-linked-accounts",
  <BankTransactionsWithLinkedAccounts />,
);
defineLayerWebComponent("layer-reports", <Reports />);
defineLayerWebComponent("layer-general-ledger", <GeneralLedgerView />);
