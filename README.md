# Layer Web Components

Wrapper around [Layerfi React Components](https://github.com/layer-finance/layerfi-front) that allows easily using them from a vanila js SPA.

## Usage

```html
<head>
  <script src="./dist/layer-web-components.js"></script>
  <link rel="stylesheet" href="./dist/layer-web-components.css">
</head>

<body>
  <layer-bookkeeping-overview business-id="[BUSINESS ID]" environment="[LAYER ENV]" business-access-token="[ACCESS TOKEN]">
  <layer-bank-transactions-with-linked-accounts business-id="[BUSINESS ID]" environment="[LAYER ENV]" business-access-token="[ACCESS TOKEN]">
  <layer-reports business-id="[BUSINESS ID]" environment="[LAYER ENV]" business-access-token="[ACCESS TOKEN]">
</body>
```