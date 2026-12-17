# Titanium Cost Calculator

A small static page that works out cost per solved task for three published cyber benchmark models: Gemini Titanium, Gemini 4 Neon and Gemini 4 Carbon. It accompanies a BlogLLM article about Google Gemini Titanium.

Prices, token counts and pass rates are editable. The page shows cost per attempt, cost per solved task and solved tasks per $100, with a bar for each model.

## Data

Published demo data only: Google and Wiz figures from December 2026 (Wiz pass@1: Titanium 76.19%, Neon 46.03%, Carbon 11.90%). The page makes no model calls and no network requests.

Defaults: 100,000 input and 10,000 output tokens per attempt. Prices are in dollars per 1M tokens (Titanium $6 in / $30 out, Neon $3 / $15, Carbon $4 / $20).

## Formula

```
cost per attempt     = in_tokens / 1,000,000 * price_in + out_tokens / 1,000,000 * price_out
cost per solved task = cost per attempt / pass fraction
solved tasks per $100 = 100 / cost per solved task
```

At defaults Titanium costs $0.90 per attempt and about $1.18 per solved task. A 0% pass rate shows a warning instead of dividing by zero.

## Sources

- TechCrunch: https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/
- 9to5Google: https://9to5google.com/2026/12/16/gemini-titanium/

## Run

No build and no dependencies. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Screenshots

Default published figures (100,000 input and 10,000 output tokens per attempt):

![Titanium cost calculator at default published figures showing cost per attempt, cost per solved task and solved tasks per 100 dollars for Titanium, Neon and Carbon](docs/images/calculator-defaults.png)

Same calculator after doubling input tokens per attempt to 200,000. Every output updates live:

![Titanium cost calculator after doubling input tokens per attempt to 200000, showing updated costs for all three models](docs/images/calculator-tokens-doubled.png)
