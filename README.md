# @mapconductor/js-for-azuremaps

The framework-independent half of the MapConductor Azure Maps provider:
controller, overlay renderers, designs, view state and zoom/altitude
conversion, on top of `azure-maps-control`. UI bindings add only a map view on top:
`@mapconductor/vue-for-azuremaps` (and `react-for-azuremaps` once it is switched over;
see `../VUE_PORT.md`).

Moved out of react-for-azuremaps without behaviour changes; only `index.ts`, the
view-state file (the React hook `useAzureMapsViewState` stays with the React binding) differ.
Until react-for-azuremaps is switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package.

```shell
npm run build   # tsup + style.css (atlas.min.css)
npm test        # 11 node:test cases, no DOM or WebGL needed
```
