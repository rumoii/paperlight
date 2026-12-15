import type React from "react";
import { illustrations, type IllustrationName } from "./illustrations";
import { inkFill, inkStroke, samplePath } from "./ink";
import { inkHands } from "../tokens";

type Props = {
  name: IllustrationName;
  size: number;
  // 0 -> 1: strokes draw in order by length; the fill fades in during the second half
  progress: number;
  seed: number;
  ink: string;
  fillDim?: number;
  hand?: keyof typeof inkHands;
};

export const InkIllustration: React.FC<Props> = ({
  name,
  size,
  progress,
  seed,
  ink,
  fillDim = 1,
  hand = "felt",
}) => {
  const spec = illustrations[name];
  const solid = "solid" in spec && spec.solid;
  // the mark uses a 48 viewBox, so stroke parameters scale down
  const scale = spec.viewBox === 48 ? 0.55 : 1;
  const base = inkHands[hand];
  const o = {
    ...base,
    width: base.width * scale,
    wobble: base.wobble * scale,
    offset: solid ? 0 : base.offset * scale,
  };

  const lengths = spec.strokes.map((d) => samplePath(d).L);
  const total = lengths.reduce((a, b) => a + b, 0);
  const fillOpacity = solid
    ? Math.min(1, progress * 3)
    : Math.max(0, Math.min(1, (progress - 0.55) / 0.3));

  let acc = 0;
  const strokes = spec.strokes.map((d, i) => {
    const start = acc / total;
    const end = (acc + lengths[i]) / total;
    acc += lengths[i];
    const local =
      progress >= 1
        ? 1
        : Math.max(0, Math.min(1, (progress * 1.08 - start) / (end - start)));
    return local > 0 ? (
      <path key={`s${i}`} d={inkStroke(d, o, seed + i * 17, local)} fill={ink} />
    ) : null;
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${spec.viewBox} ${spec.viewBox}`}
      style={{ display: "block", overflow: "visible" }}
    >
      {spec.fills.map((d, i) => (
        <path
          key={`f${i}`}
          d={inkFill(d, o, seed + 100 + i)}
          fill={spec.fill}
          opacity={fillOpacity}
          style={!solid && fillDim !== 1 ? { filter: `brightness(${fillDim}) saturate(1.1)` } : undefined}
        />
      ))}
      {strokes}
    </svg>
  );
};
