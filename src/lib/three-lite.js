// Only the parts of three.js the hero stage uses, so the lazy chunk can be tree-shaken.
export {
  WebGLRenderer,
  PCFSoftShadowMap,
  Scene,
  PerspectiveCamera,
  HemisphereLight,
  DirectionalLight,
  Mesh,
  PlaneGeometry,
  ShadowMaterial,
  Group,
  Color,
  MeshStandardMaterial,
  TorusGeometry,
  SphereGeometry,
} from "three";
