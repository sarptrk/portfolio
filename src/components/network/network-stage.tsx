"use client";

// Decides what sits behind the home page: the live 3D network or its still picture.
//
// - The still SVG (NetworkFallback) is rendered on the server, but it waits 2.5 s before it fades
//   in (.still-late in globals.css). The 3D scene is normally ready after about 1 s, so on a normal
//   load only the 3D fades in: no swap between two different pictures. Without WebGL the still shows
//   as soon as the page runs (no wait); without JavaScript or on a slow connection, after 2.5 s.
// - The 3D scene is lazy-loaded in the browser only (next/dynamic with ssr: false).
//   Its code is not even downloaded when WebGL is missing.
// - Once the 3D scene exists, the canvas fades in (over the still picture, if that is showing).
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { NetworkFallback } from "./network-fallback";

const NetworkScene = dynamic(() => import("./network-scene"), { ssr: false });

// Live answer to a CSS media query, e.g. "(prefers-reduced-motion: reduce)".
// On the server there is no window, so the server snapshot says false.
function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

let webGLSupport: boolean | null = null;

// Asks the browser once whether it can create a WebGL context at all.
function hasWebGL() {
  if (webGLSupport === null) {
    try {
      const canvas = document.createElement("canvas");
      webGLSupport = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
    } catch {
      webGLSupport = false;
    }
  }
  return webGLSupport;
}

// true / false in the browser. null on the server, where we can't know yet.
function useWebGLSupport(): boolean | null {
  return useSyncExternalStore(
    () => () => {},
    hasWebGL,
    () => null,
  );
}

export function NetworkStage() {
  const supportsWebGL = useWebGLSupport();
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isPhone = useMediaQuery("(max-width: 767px)");
  const [sceneReady, setSceneReady] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  // The still picture waits (still-late) unless we know there will be no 3D: then it shows at once.
  const stillClass = supportsWebGL === false ? "" : "still-late";
  const stageRef = useRef<HTMLDivElement>(null);

  // Pause the 3D rendering while the stage is off screen (for example when the footer covers it).
  // A hidden browser tab pauses by itself: the browser stops animation frames.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={stageRef} className="absolute inset-0">
      {/* Still picture: desktop and phone versions, CSS shows the right one.
          On phones it stays in the top third, above the hero text. */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
          sceneReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className={`${stillClass} absolute inset-y-0 right-0 hidden w-[66%] md:block`}>
          <NetworkFallback />
        </div>
        <div className={`${stillClass} absolute inset-x-0 top-[7%] h-[31%] md:hidden`}>
          <NetworkFallback isPhone />
        </div>
      </div>

      {supportsWebGL && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
            sceneReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <NetworkScene
            // A new key rebuilds the scene when the phone/desktop tier changes (e.g. rotating a tablet).
            key={isPhone ? "phone" : "desktop"}
            isPhone={isPhone}
            reducedMotion={reducedMotion}
            paused={!onScreen}
            onReady={() => setSceneReady(true)}
          />
        </div>
      )}
    </div>
  );
}
