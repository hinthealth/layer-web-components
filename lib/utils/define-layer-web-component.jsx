import React from "react";
import r2wc from "@r2wc/react-to-web-component";
import { LayerProvider } from "@layerfi/components";

const defineLayerWebComponent = (elementName, component) => {
  const ComponentInsideProvider = ({
    environment,
    businessId,
    businessAccessToken,
  }) => {
    return (
      <LayerProvider
        businessId={businessId}
        environment={environment}
        businessAccessToken={businessAccessToken}
      >
        {component}
      </LayerProvider>
    );
  };

  const WebComponentInsideProvider = r2wc(ComponentInsideProvider, {
    props: {
      businessId: "string",
      environment: "string",
      businessAccessToken: "string",
    },
  });

  window.customElements.define(elementName, WebComponentInsideProvider);
};

export default defineLayerWebComponent;
