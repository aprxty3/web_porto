import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import {
  CARD_ICON_PATHS,
  CARD_TIER_STYLE,
  HERO_CARDS,
  MOBILE_CARD_LABELS,
  MOBILE_CARD_SLOTS,
  type CardSpec,
} from "./cards";

const CARD_WIDTH = 1.02;
const CARD_HEIGHT = 1.26;
const CARD_DEPTH = 0.05;
const CARD_RADIUS = 0.036;

const ACCENT_HEX = "#9B87F5";
const FG_HEX = "#ECEAF3";
const MUTED_HEX = "#A5A1B5";

type CardsCanvasProps = {
  active: boolean;
  isMobile: boolean;
  eventSourceRef: RefObject<HTMLElement | null>;
  onReady?: () => void;
  onError?: () => void;
  /** Fired when a card is clicked or tapped (used for the tick sound). */
  onCardTap?: () => void;
};

function drawCardFace(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  spec: CardSpec,
  index: number,
  accented: boolean,
) {
  ctx.clearRect(0, 0, width, height);

  // Dark glass surface with subtle diagonal sheen.
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#1E192D");
  bg.addColorStop(0.55, "#151121");
  bg.addColorStop(1, "#110E1A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const sheen = ctx.createLinearGradient(0, 0, width * 0.85, height * 0.65);
  sheen.addColorStop(0, "rgba(236, 234, 243, 0.09)");
  sheen.addColorStop(0.45, "rgba(155, 135, 245, 0.045)");
  sheen.addColorStop(1, "rgba(14, 12, 20, 0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, width, height);

  // Inner technical border + subtle corner ticks.
  const inset = 12;
  ctx.strokeStyle = accented
    ? "rgba(155, 135, 245, 0.82)"
    : "rgba(236, 234, 243, 0.26)";
  ctx.lineWidth = 2.2;
  ctx.strokeRect(inset, inset, width - inset * 2, height - inset * 2);

  // Subtle horizontal hairline separators inside the card.
  ctx.strokeStyle = "rgba(236, 234, 243, 0.09)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(inset + 16, 88);
  ctx.lineTo(width - inset - 16, 88);
  ctx.moveTo(inset + 16, height - 94);
  ctx.lineTo(width - inset - 16, height - 94);
  ctx.stroke();

  const monoFamily =
    '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

  // Top-left module code.
  const modCode = `MOD.${String(index + 1).padStart(2, "0")}`;
  ctx.font = `500 22px ${monoFamily}`;
  ctx.fillStyle = MUTED_HEX;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(modCode, 32, 52);

  // Top-right status square.
  ctx.fillStyle =
    accented || spec.tier === "near"
      ? ACCENT_HEX
      : "rgba(236, 234, 243, 0.42)";
  ctx.fillRect(width - 44, 46, 11, 11);

  // Center geometric mark drawn from inline SVG paths.
  const paths = CARD_ICON_PATHS[spec.label] ?? [];
  ctx.save();
  const iconSize = 176;
  const iconScale = iconSize / 64;
  ctx.translate((width - iconSize) / 2, (height - iconSize) / 2 - 6);
  ctx.scale(iconScale, iconScale);
  ctx.strokeStyle = accented ? ACCENT_HEX : FG_HEX;
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const d of paths) {
    const path = new Path2D(d);
    ctx.stroke(path);
  }
  ctx.restore();

  // Bottom-left tech label (scaled down slightly for 10-char names so it never touches Z readout).
  const labelSize = spec.label.length >= 10 ? 22 : 27;
  ctx.font = `600 ${labelSize}px ${monoFamily}`;
  ctx.fillStyle = FG_HEX;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(spec.label, 32, height - 52);

  // Bottom-right depth coordinate.
  const zVal = spec.position[2];
  const zSign = zVal >= 0 ? "+" : "";
  ctx.font = `400 18px ${monoFamily}`;
  ctx.fillStyle = MUTED_HEX;
  ctx.textAlign = "right";
  ctx.fillText(`Z ${zSign}${zVal.toFixed(1)}`, width - 32, height - 52);
}

function useCardTexture(spec: CardSpec, index: number, accented: boolean) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 640;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      drawCardFace(ctx, canvas.width, canvas.height, spec, index, accented);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return { tex, canvas };
  }, [spec, index, accented]);

  useEffect(() => {
    let active = true;
    if ("fonts" in document) {
      void document.fonts.ready.then(() => {
        if (!active) return;
        const ctx = texture.canvas.getContext("2d");
        if (!ctx) return;
        drawCardFace(
          ctx,
          texture.canvas.width,
          texture.canvas.height,
          spec,
          index,
          accented,
        );
        texture.tex.needsUpdate = true;
      });
    }

    return () => {
      active = false;
      texture.tex.dispose();
    };
  }, [texture, spec, index, accented]);

  return texture.tex;
}

type TechCardProps = {
  spec: CardSpec;
  index: number;
  isMobile: boolean;
  scrollProgressRef: MutableRefObject<number>;
  onTap?: () => void;
};

function TechCard({
  spec,
  index,
  isMobile,
  scrollProgressRef,
  onTap,
}: TechCardProps) {
  const accented = spec.label === "RUST";
  const tierStyle = CARD_TIER_STYLE[spec.tier];
  const faceTexture = useCardTexture(spec, index, accented);
  const viewport = useThree((state) => state.viewport);

  const [hovered, setHovered] = useState(false);
  const hoverProgressRef = useRef(0);
  // A tap adds one full turn; the card eases toward it so taps feel physical, not snapped.
  const spinTargetRef = useRef(0);
  const spinRef = useRef(0);
  const rootRef = useRef<THREE.Group>(null);
  const bodyMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const edgeMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const faceMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const basePosition = useMemo<[number, number, number]>(() => {
    if (isMobile) {
      const slot = MOBILE_CARD_SLOTS[spec.label];
      const raw = slot ? slot.position : spec.position;
      // Stretch the portrait-phone layout to the actual viewport (wider tablets spread further).
      const xFit = Math.max(0.85, Math.min(2.4, viewport.width / 3.45));
      const yFit = Math.max(0.8, Math.min(1.4, viewport.height / 5.85));
      return [raw[0] * xFit, raw[1] * yFit, raw[2]];
    }

    const xFit = Math.min(1, viewport.width / 11.4);
    const yFit = Math.min(1, viewport.height / 7.2);
    const rawX = spec.position[0] * xFit;
    // Keep lower-right cards strictly clear of the left tagline/CTA column on narrower desktops.
    const clampedX =
      spec.position[1] < 0 ? Math.max(rawX, 0.85) : rawX;
    return [clampedX, spec.position[1] * yFit, spec.position[2]];
  }, [isMobile, spec, viewport.width, viewport.height]);

  const baseRotation = useMemo<[number, number, number]>(() => {
    if (isMobile) {
      return MOBILE_CARD_SLOTS[spec.label]?.rotation ?? spec.rotation;
    }
    return spec.rotation;
  }, [isMobile, spec]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const lerpRate = 1 - Math.exp(-8 * dt);

    const targetHover = !isMobile && hovered ? 1 : 0;
    hoverProgressRef.current +=
      (targetHover - hoverProgressRef.current) * lerpRate;
    const h = hoverProgressRef.current;

    const scroll = scrollProgressRef.current;
    spinRef.current += (spinTargetRef.current - spinRef.current) * (1 - Math.exp(-5 * dt));

    if (rootRef.current) {
      const driftX =
        (basePosition[0] >= 0 ? 1 : -1) *
        (0.55 + Math.abs(basePosition[0]) * 0.14) *
        scroll;
      const driftY =
        (basePosition[1] >= 0 ? 0.85 : -0.75) * scroll;
      const driftZ = -1.35 * scroll;

      rootRef.current.position.set(
        basePosition[0] + driftX,
        basePosition[1] + driftY + h * 0.04,
        basePosition[2] + driftZ + h * 0.34,
      );

      rootRef.current.rotation.set(
        baseRotation[0] * (1 - h * 0.65) + scroll * 0.12,
        baseRotation[1] * (1 - h * 0.65) +
          (basePosition[0] >= 0 ? 0.18 : -0.18) * scroll +
          spinRef.current,
        baseRotation[2] * (1 - h * 0.45),
      );

      // Phones shrink the cards with the row so two rows of four never overlap.
      const mobileBoost = isMobile ? 0.82 : 1;
      const scale = tierStyle.scale * mobileBoost * (1 + h * 0.05);
      rootRef.current.scale.setScalar(scale);
    }

    const fade = Math.max(0.02, 1 - scroll * 0.95);
    // On phones/tablets the cards sit behind the copy, so they are dimmed to read as a backdrop.
    const backdrop = isMobile ? 0.55 : 1;
    const effectiveOpacity = Math.min(1, (tierStyle.opacity * backdrop + h * 0.25) * fade);

    if (bodyMatRef.current) {
      bodyMatRef.current.opacity = effectiveOpacity * 0.9;
    }
    if (edgeMatRef.current) {
      edgeMatRef.current.opacity = Math.min(
        1,
        (accented ? 0.72 : 0.34) * backdrop * fade + h * 0.55,
      );
      edgeMatRef.current.emissiveIntensity =
        (accented ? 0.55 : 0.2) + h * 1.15;
    }
    if (faceMatRef.current) {
      faceMatRef.current.opacity = effectiveOpacity;
      faceMatRef.current.emissiveIntensity = tierStyle.emissive + h * 0.72;
    }
  });

  const floatSpeed = 1.2 + (index % 4) * 0.22;

  return (
    <group ref={rootRef} position={basePosition} rotation={baseRotation}>
      <Float
        speed={floatSpeed}
        rotationIntensity={0.14}
        floatIntensity={tierStyle.floatIntensity}
        floatingRange={[-0.08, 0.08]}
      >
        {/* Dark glass card body */}
        <RoundedBox
          args={[CARD_WIDTH, CARD_HEIGHT, CARD_DEPTH]}
          radius={CARD_RADIUS}
          smoothness={4}
          onClick={(event) => {
            event.stopPropagation();
            spinTargetRef.current += Math.PI * 2;
            onTap?.();
          }}
          onPointerOver={
            isMobile
              ? undefined
              : (event) => {
                  event.stopPropagation();
                  setHovered(true);
                }
          }
          onPointerOut={
            isMobile
              ? undefined
              : (event) => {
                  event.stopPropagation();
                  setHovered(false);
                }
          }
        >
          <meshStandardMaterial
            ref={bodyMatRef}
            color="#141020"
            roughness={0.28}
            metalness={0.42}
            transparent
            opacity={tierStyle.opacity * 0.9}
          />
        </RoundedBox>

        {/* Thin emissive edge highlight behind the front face */}
        <RoundedBox
          args={[CARD_WIDTH + 0.016, CARD_HEIGHT + 0.016, CARD_DEPTH - 0.012]}
          radius={CARD_RADIUS + 0.005}
          smoothness={4}
          position={[0, 0, -0.004]}
        >
          <meshStandardMaterial
            ref={edgeMatRef}
            color={accented ? ACCENT_HEX : "#2B2540"}
            emissive={ACCENT_HEX}
            emissiveIntensity={accented ? 0.42 : 0.16}
            roughness={0.3}
            metalness={0.5}
            transparent
            opacity={accented ? 0.65 : 0.28}
          />
        </RoundedBox>

        {/* Crisp CanvasTexture front face with mark + mono label */}
        <mesh position={[0, 0, CARD_DEPTH / 2 + 0.003]}>
          <planeGeometry args={[CARD_WIDTH - 0.03, CARD_HEIGHT - 0.03]} />
          <meshStandardMaterial
            ref={faceMatRef}
            map={faceTexture}
            emissiveMap={faceTexture}
            emissive={FG_HEX}
            emissiveIntensity={tierStyle.emissive}
            roughness={0.35}
            metalness={0.15}
            transparent
            opacity={tierStyle.opacity}
          />
        </mesh>
      </Float>
    </group>
  );
}

function CameraRig({
  isMobile,
  pointerRef,
}: {
  isMobile: boolean;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
}) {
  const targetZ = isMobile ? 9 : 10;

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const lerpRate = 1 - Math.exp(-4.5 * dt);

    const t = state.clock.elapsedTime;
    // Touch screens get a slow idle sway on top of tilt/drag input so the scene never sits still.
    const swayX = isMobile ? Math.sin(t * 0.45) * 0.18 : 0;
    const swayY = isMobile ? Math.cos(t * 0.38) * 0.1 : 0;
    const targetX = pointerRef.current.x * (isMobile ? 0.45 : 0.5) + swayX;
    const targetY = pointerRef.current.y * (isMobile ? 0.3 : 0.28) + swayY;

    const cam = state.camera;
    cam.position.x += (targetX - cam.position.x) * lerpRate;
    cam.position.y += (targetY - cam.position.y) * lerpRate;
    cam.position.z += (targetZ - cam.position.z) * lerpRate;
    cam.lookAt(0, 0, 0);
  });

  return null;
}

function ReadySignal({ onReady }: { onReady?: () => void }) {
  const signaledRef = useRef(false);

  useFrame(() => {
    if (signaledRef.current) return;
    signaledRef.current = true;
    onReady?.();
  });

  return null;
}

export default function CardsCanvas({
  active,
  isMobile,
  eventSourceRef,
  onReady,
  onError,
  onCardTap,
}: CardsCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const cleanupContextRef = useRef<(() => void) | null>(null);

  const visibleCards = useMemo(() => {
    if (!isMobile) return HERO_CARDS;
    const allowed = new Set(MOBILE_CARD_LABELS);
    return HERO_CARDS.filter((card) => allowed.has(card.label));
  }, [isMobile]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerRef.current.x = (event.clientX / w) * 2 - 1;
      pointerRef.current.y = -((event.clientY / h) * 2 - 1);
    };

    const updateScroll = () => {
      const hero = document.getElementById("identity");
      const heroHeight = hero?.offsetHeight ?? 0;
      const height = heroHeight > 0 ? heroHeight : Math.max(window.innerHeight, 1);
      const raw = window.scrollY / height;
      scrollProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    // Phone/tablet tilt steers the camera like the mouse does on desktop (iOS asks on the start tap).
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      pointerRef.current.x = Math.max(-1, Math.min(1, event.gamma / 30));
      pointerRef.current.y = Math.max(-1, Math.min(1, (45 - event.beta) / 30));
    };

    updateScroll();
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    return () => {
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useEffect(() => {
    return () => {
      cleanupContextRef.current?.();
      cleanupContextRef.current = null;
    };
  }, []);

  return (
    <div
      data-frameloop={active ? "always" : "never"}
      data-card-count={visibleCards.length}
      className="h-full w-full"
    >
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={isMobile ? 1 : [1, 1.5]}
        camera={{
          position: [0, 0, isMobile ? 9 : 10],
          fov: isMobile ? 36 : 40,
          near: 0.1,
          far: 40,
        }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          preserveDrawingBuffer: false,
        }}
        eventSource={eventSourceRef}
        eventPrefix="client"
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          const canvasEl = gl.domElement;
          const handleContextLost = (event: Event) => {
            event.preventDefault();
            onError?.();
          };
          canvasEl.addEventListener(
            "webglcontextlost",
            handleContextLost,
            false,
          );
          cleanupContextRef.current = () => {
            canvasEl.removeEventListener(
              "webglcontextlost",
              handleContextLost,
              false,
            );
          };
        }}
      >
        <ambientLight intensity={0.75} color="#ECEAF3" />
        <directionalLight
          position={[4, 6, 8]}
          intensity={1.35}
          color="#ECEAF3"
        />
        <pointLight
          position={[-5, 3, 4]}
          intensity={2.4}
          distance={18}
          color={ACCENT_HEX}
        />
        <pointLight
          position={[5, -3, 3]}
          intensity={1.8}
          distance={16}
          color="#7E6BD6"
        />

        <CameraRig isMobile={isMobile} pointerRef={pointerRef} />

        {visibleCards.map((spec, index) => (
          <TechCard
            key={spec.label}
            spec={spec}
            index={index}
            isMobile={isMobile}
            scrollProgressRef={scrollProgressRef}
            onTap={onCardTap}
          />
        ))}

        <ReadySignal onReady={onReady} />
      </Canvas>
    </div>
  );
}
