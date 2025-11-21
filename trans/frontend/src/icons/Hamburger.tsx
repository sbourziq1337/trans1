/** @jsx createElement */
import { createElement } from "loomjs";

export function HamburgerIcon({
  className,
  clickFnc,
  isActive,
}: {
  className?: string;
  clickFnc?: () => void;
  isActive?: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      onClick={clickFnc}
    >
      <g
        className="transition-all duration-300"
        transform={isActive ? "translate(12, 12)" : "translate(12, 6)"}
      >
        <line
          x1="-9"
          y1="0"
          x2="9"
          y2="0"
          className="transition-all duration-300"
          transform={isActive ? "rotate(45)" : "rotate(0)"}
        />
      </g>

      <line
        x1="3"
        y1="12"
        x2="21"
        y2="12"
        className={`transition-all duration-300 ${isActive ? "hidden" : ""}`}
        style={{ opacity: isActive ? "0" : "1" }}
      />

      <g
        className="transition-all duration-300"
        transform={isActive ? "translate(12, 12)" : "translate(12, 18)"}
      >
        <line
          x1="-9"
          y1="0"
          x2="9"
          y2="0"
          className="transition-all duration-300"
          transform={isActive ? "rotate(-45)" : "rotate(0)"}
        />
      </g>
    </svg>
  );
}
