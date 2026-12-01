// Soft round points with a bright core; ~12% of points (aR > .88) take the accent.
export const vertexShader = /* glsl */ `
attribute float aR;
uniform float uSize;
varying float vR;
void main() {
  vR = aR;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize * (0.45 + aR * 0.9) / -mv.z;
  gl_Position = projectionMatrix * mv;
}
`

export const fragmentShader = /* glsl */ `
uniform vec3 uInk;
uniform vec3 uAccent;
uniform float uOpacity;
varying float vR;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) + smoothstep(0.12, 0.0, d) * 0.6;
  vec3 c = mix(uInk, uAccent, step(0.88, vR));
  gl_FragColor = vec4(c, a * uOpacity * (0.55 + vR * 0.45));
}
`
