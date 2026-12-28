import { ImageResponse } from "next/og";
import { geometry } from "./geometry";

export const alt = "Mohsen Fallahnejad — Frontend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Knot() {
  const s = Math.sin(0.35),
    c = Math.cos(0.35);
  const depth = ({ center: [x, y, z] }: ReturnType<typeof geometry>[number]) => 0.47 * (x * s + y * c) + 0.883 * z;
  return (
    <svg width="520" height="520" viewBox="0 0 520 520" aria-hidden="true">
      {geometry(0)
        .sort((a, b) => depth(a) - depth(b))
        .map(({ center, ring }) => {
          const points = ring.map(([x, y, z]) =>
            [
              (260 + 68 * (x * c - y * s)).toFixed(1),
              (260 + 68 * (0.883 * (x * s + y * c) - 0.47 * z)).toFixed(1),
            ].join(",")
          );
          return (
            <path
              key={center.join()}
              d={"M" + points.join("L") + "Z"}
              stroke="#244fff"
              strokeWidth="1.6"
              fill="white"
            />
          );
        })}
    </svg>
  );
}
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        background: "white",
        width: "100%",
        height: "100%",
        color: "#121418",
        alignItems: "center",
        padding: "0 48px 0 72px",
      }}
    >
      <div
        style={{ display: "flex", flexDirection: "column", width: 560, height: 490, justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", fontSize: 35, letterSpacing: "-0.04em" }}>Mohsen Fallahnejad</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 112,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.065em",
          }}
        >
          <div>Frontend</div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            Engineer
            <span style={{ width: 16, height: 16, marginLeft: 8, marginBottom: 16, background: "#244fff" }} />
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#244fff" }}>themohsen.me</div>
      </div>
      <Knot />
    </div>,
    size
  );
}
