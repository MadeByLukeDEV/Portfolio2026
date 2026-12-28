"use client";

import dynamic from "next/dynamic";
import { hasHardwareWebGL } from "@/lib/webgl";
import { SceneStill } from "./scene-still";

/** The live 3D scene, or a still picture of it where there is no graphics card to draw it. */
const Scene = dynamic(
  async () => (hasHardwareWebGL() ? (await import("./journey-scene")).default : SceneStill),
  { ssr: false },
);

export function SceneLoader() {
  return <Scene />;
}
