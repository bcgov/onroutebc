import { Tooltip, TooltipProps } from "@mui/material";
import { CheckCircle, ContentCopy } from "@mui/icons-material";

import "./CopyButton.scss";
import { getDefaultRequiredVal } from "../../helpers/util";

interface CopyButtonProps {
  textToCopy: string;
  isCopied: boolean;
  onCopy: () => void;
  tooltipText?: string;
  copiedTooltipText?: string;
  ariaLabel?: string;
  copiedAriaLabel?: string;
  placement?: TooltipProps["placement"];
  className?: string;
}

export const CopyButton = ({
  textToCopy,
  isCopied,
  onCopy,
  tooltipText = "Copy",
  copiedTooltipText = "Copied",
  ariaLabel,
  copiedAriaLabel,
  placement = "right",
  className = "",
}: CopyButtonProps) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      onCopy();
    } catch (err) {
      console.error("Failed to copy text to clipboard:", err);
    }
  };

  return (
    <Tooltip
      title={isCopied ? copiedTooltipText : tooltipText}
      placement={placement}
      classes={{ tooltip: "copy-button__tooltip" }}
    >
      <button
        type="button"
        className={`copy-button ${className}`}
        aria-label={
          isCopied
            ? getDefaultRequiredVal(copiedTooltipText, copiedAriaLabel)
            : getDefaultRequiredVal(tooltipText, ariaLabel)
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
