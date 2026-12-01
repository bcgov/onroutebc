import { useEffect, useRef, useState } from "react";
import { Tooltip, TooltipProps } from "@mui/material";
import { CheckCircle, ContentCopy } from "@mui/icons-material";

import "./CopyButton.scss";

export interface CopyButtonProps {
  textToCopy: string;
  tooltipText?: string;
  copiedTooltipText?: string;
  ariaLabel?: string;
  copiedAriaLabel?: string;
  placement?: TooltipProps["placement"];
  resetDelayMs?: number;
  className?: string;
}

export const CopyButton = ({
  textToCopy,
  tooltipText = "Copy",
  copiedTooltipText = "Copied",
  ariaLabel,
  copiedAriaLabel,
  placement = "right",
  resetDelayMs = 2000,
  className = "",
}: CopyButtonProps) => {
  const [isCopied, setIsCopied] = useState(false);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy);
    setIsCopied(true);

    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = setTimeout(() => {
      setIsCopied(false);
    }, resetDelayMs);
  };

  return (
    <Tooltip
      title={isCopied ? copiedTooltipText : tooltipText}
      placement={placement}
      classes={{ tooltip: "copy-button__tooltip" }}
    >
      <button
        type="button"
        className={`copy-button ${className}`.trim()}
        aria-label={
          isCopied
            ? (copiedAriaLabel ?? copiedTooltipText)
            : (ariaLabel ?? tooltipText)
        }
        onClick={handleCopy}
      >
        {isCopied ? (
          <CheckCircle className="copy-button__icon copy-button__icon--copied" />
        ) : (
          <ContentCopy className="copy-button__icon" />
        )}
      </button>
    </Tooltip>
  );
};
