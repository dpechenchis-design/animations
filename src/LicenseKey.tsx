import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const LicenseKey: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const licenseKey = "L1C3-N53X-0K42";

  // Card appears with spring animation
  const cardScale = spring({
    frame,
    fps,
    config: {
      damping: 15,
      stiffness: 100,
    },
  });

  // Typing animation - reveal characters one by one
  const charsToShow = Math.floor(
    interpolate(frame, [20, 80], [0, licenseKey.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const displayedKey = licenseKey.slice(0, charsToShow);

  // Cursor blink
  const cursorOpacity = Math.sin(frame * 0.3) > 0 ? 1 : 0;

  // Arrow button appears after typing
  const arrowOpacity = spring({
    frame: frame - 85,
    fps,
    config: {
      damping: 20,
    },
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #f5c842 0%, #e6a000 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          transform: `scale(${cardScale})`,
          backgroundColor: "white",
          borderRadius: 16,
          padding: "32px 48px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div
          style={{
            fontSize: 18,
            color: "#666",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Enter your license key
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: 42,
              fontFamily: "monospace",
              fontWeight: "bold",
              color: "#1a1a1a",
              letterSpacing: 2,
              minWidth: 380,
            }}
          >
            {displayedKey}
            <span
              style={{
                opacity: charsToShow < licenseKey.length ? cursorOpacity : 0,
                color: "#f5c842",
              }}
            >
              |
            </span>
          </div>
          <div
            style={{
              opacity: arrowOpacity,
              width: 48,
              height: 48,
              backgroundColor: "#f5c842",
              borderRadius: 12,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
