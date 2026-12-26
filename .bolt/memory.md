# Project memory

## Product intent & audience

- NSE Market Flow dashboard ("Follow the Money" style tool) visualizing money flow from NSE market → sectors → individual F&O stocks.
- Covers 36 NSE F&O stocks across 15 sectors.
- Audience: Indian market traders wanting at-a-glance flow/heat insights; data is live-simulated, not a real NSE feed (refresh every 3s).

## Brand personality & voice

- Financial, data-dense, energetic; bullish green vs bearish red as the core emotional signal.

## Visual design & UX direction

- Layout: three-panel dashboard — sector performance (left, ranked with flow % + bar), animated flow visualization (center), stock heatmap (right, tiles colored deep green → deep red with % change, price, rank).
- Top: inflow/outflow bar showing bull-to-bear ratio. Bottom: live scrolling ticker of top stocks.
- Center panel: animated colored particles flowing from NSE market source node to individual stocks (green = bullish, red = bearish).
- Custom CSS styling; Chakra Provider removed from `main.tsx`; CSS reset added in `index.html`.
- Vite + React framework.

## Decisions, constraints & rationale

- Simulated data chosen over real NSE feed; structure mirrors the reference "Follow the Money" tool screenshots.
- Dropped Chakra in favor of custom styling.
- No authentication requirements.

## Open questions & assumptions

- Real NSE data feed integration is desired eventually (currently simulated).
- Exact stock/sector list may need updating to stay current with NSE F&O universe.