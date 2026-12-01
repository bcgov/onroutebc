import { Checkbox } from "@mui/material";

import "./ShoppingCartItem.scss";
import { SelectableCartItem } from "../../../types/CartItem";
import {
  DATE_FORMATS,
  toLocal,
} from "../../../../../common/helpers/formatDate";
import { CustomActionLink } from "../../../../../common/components/links/CustomActionLink";
import { feeSummaryDisplayText } from "../../../helpers/feeSummary";
import { PERMIT_APPLICATION_ORIGINS } from "../../../types/PermitApplicationOrigin";
import { useContext } from "react";
import OnRouteBCContext from "../../../../../common/authentication/OnRouteBCContext";
import { CopyButton } from "../../../../../common/components/buttons/CopyButton";

export const ShoppingCartItem = ({
  cartItemData,
  isSelected,
  isDisabled,
  isCopied,
  onSelect,
  onDeselect,
  onEditCartItem,
  onCopy,
}: {
  cartItemData: SelectableCartItem;
  isSelected: boolean;
  isDisabled?: boolean;
  isCopied: boolean;
  onSelect: (id: string) => void;
  onDeselect: (id: string) => void;
  onEditCartItem: (id: string) => void;
  onCopy: (applicationNumber: string) => void;
}) => {
  const handleToggleItem = (selected: boolean) => {
    if (isDisabled) return;

    if (selected) {
      onSelect(cartItemData.applicationId);
    } else {
      onDeselect(cartItemData.applicationId);
    }
  };

  const { userDetails } = useContext(OnRouteBCContext);
  const isBCeIDUser = Boolean(userDetails?.userRole);

  const isApplicationInvalid =
    cartItemData.validationResults.violations.length > 0;

  return (
    <div className="shopping-cart-item">
      <div className="shopping-cart-item__column">
        <Checkbox
          className="shopping-cart-item__checkbox"
          checked={isSelected}
          disabled={isDisabled}
          readOnly={isDisabled}
          onChange={(_, selected) => handleToggleItem(selected)}
        />
      </div>

      <div className="shopping-cart-item__details">
        <div className="shopping-cart-item__column">
          <div className="shopping-cart-item__detail">
            <span className="shopping-cart-item__label shopping-cart-item__label--application-number">
              Application #:
            </span>
            {cartItemData.permitApplicationOrigin ===
              PERMIT_APPLICATION_ORIGINS.PPC && isBCeIDUser ? (
              cartItemData.applicationNumber
            ) : (
              <CustomActionLink
                className="shopping-cart-item__info shopping-cart-item__info--application-number"
                onClick={() => onEditCartItem(cartItemData.applicationId)}
              >
                {cartItemData.applicationNumber}
              </CustomActionLink>
            )}
            <CopyButton
              textToCopy={cartItemData.applicationNumber}
              isCopied={isCopied}
              onCopy={() => onCopy(cartItemData.applicationNumber)}
              tooltipText="Copy Application #"
              copiedAriaLabel="Application number copied"
              className="shopping-cart-item__copy-btn"
            />
          </div>
          <div className="shopping-cart-item__detail">
            <span className="shopping-cart-item__label shopping-cart-item__label--permit-type">
              Permit Type:
            </span>
            <span className="shopping-cart-item__info shopping-cart-item__info--permit-type">
              {cartItemData.permitType}
            </span>
          </div>
          <div className="shopping-cart-item__detail">
            <span className="shopping-cart-item__label shopping-cart-item__label--start-date">
              Permit Start Date:
            </span>
            <span className="shopping-cart-item__info shopping-cart-item__info--start-date">
              {toLocal(
                cartItemData.startDate,
                DATE_FORMATS.DATEONLY_ABBR_MONTH,
                true,
              )}
            </span>
          </div>
        </div>
        <div className="shopping-cart-item__column">
          {isApplicationInvalid && (
            <div className="shopping-cart-item__detail">
              <span className="shopping-cart-item__info shopping-cart-item__info--invalid">
                Invalid Application.
              </span>
            </div>
          )}
          <div className="shopping-cart-item__detail">
            <span className="shopping-cart-item__label shopping-cart-item__label--plate">
              Plate:
            </span>
            <span className="shopping-cart-item__info shopping-cart-item__info--plate">
              {cartItemData.plate}
            </span>
          </div>
          <div className="shopping-cart-item__detail">
            <span className="shopping-cart-item__label shopping-cart-item__label--end-date">
              Permit End Date:
            </span>
            <span className="shopping-cart-item__info shopping-cart-item__info--end-date">
              {toLocal(
                cartItemData.expiryDate,
                DATE_FORMATS.DATEONLY_ABBR_MONTH,
                true,
              )}
            </span>
          </div>
        </div>
        <div className="shopping-cart-item__column">
          <div className="shopping-cart-item__detail">
            <span className="shopping-cart-item__label shopping-cart-item__label--applicant">
              Applicant:
            </span>
            <span className="shopping-cart-item__info shopping-cart-item__info--applicant">
              {cartItemData.applicant}
            </span>
          </div>
          <div className="shopping-cart-item__detail">
            <span className="shopping-cart-item__label shopping-cart-item__label--fee">
              Fee:
            </span>
            <span className="shopping-cart-item__info shopping-cart-item__info--fee">
              {feeSummaryDisplayText(`${cartItemData.fee}`)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
