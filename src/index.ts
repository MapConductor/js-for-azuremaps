// The framework-independent half of the Azure Maps provider. A UI binding
// (`vue-for-azuremaps`, `react-for-azuremaps`) adds only its map view component on top.
// See VUE_PORT.md.
//
// Moved out of react-for-azuremaps without changes, except that
// `useAzureMapsViewState` (a React hook) and the React map view stay with the React binding.
export { AzureMapsProvider } from './AzureMapsProvider';
export type { AzureMapsConfig } from './AzureMapsProvider';
export { AzureMapsViewController } from './AzureMapsViewController';
export { AzureMapsMapViewHolder } from './AzureMapsMapViewHolder';
export { AzureMapsDesign } from './AzureMapsDesign';
export type { AzureMapsMapDesignType } from './AzureMapsDesign';
export { AzureMapsViewState } from './AzureMapsViewState';
export type { AzureMapsViewStateInterface, AzureMapsViewStateParams } from './AzureMapsViewState';
export { ZoomAltitudeConverter } from './zoom/ZoomAltitudeConverter';
export { toCameraPosition, toMapCameraPosition } from './MapCameraPosition';
export type { AzureCameraParams } from './MapCameraPosition';

// Per-feature controllers/renderers, exported for parity with the other
// providers' public structure and for advanced integrations.
export { AzureMapsMarkerController } from './marker/AzureMapsMarkerController';
export { AzureMapsMarkerOverlayRenderer } from './marker/AzureMapsMarkerOverlayRenderer';
export {
  AzureMapsCircleController,
  AzureMapsCircleRenderer,
  AzureMapsPolylineController,
  AzureMapsPolylineRenderer,
  AzureMapsPolygonController,
  AzureMapsPolygonRenderer,
  AzureMapsGroundImageController,
  AzureMapsGroundImageRenderer,
} from './vector/AzureMapsVectorControllers';
export { AzureMapsRasterLayerController, AzureMapsRasterLayerRenderer } from './raster/AzureMapsRasterLayer';
