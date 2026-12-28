/**
 * Whether the browser draws WebGL on a real graphics card. Without one it renders in
 * software on the CPU, where an animated scene makes the whole page stutter.
 */
export function hasHardwareWebGL() {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  // Chromium does not report SwiftShader as a performance caveat, so check the renderer's name too.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
}
