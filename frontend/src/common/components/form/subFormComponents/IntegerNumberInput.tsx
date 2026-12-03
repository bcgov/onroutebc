import { OutlinedInput } from "@mui/material";
import { useFormContext } from "react-hook-form";

import "./IntegerNumberInput.scss";
import { ORBC_FormTypes } from "../../../types/common";
import { CustomOutlinedInputProps } from "./CustomOutlinedInput";

interface IntegerNumberInputProps<T extends ORBC_FormTypes>
  extends CustomOutlinedInputProps<T> {
  additionalOptions?: {
    isPhoneExtension?: boolean;
  };
}

/**
 * Input component used for integer numbers (eg. phone number extensions, year, licensed GVW).
 */
export const IntegerNumberInput = <T extends ORBC_FormTypes>(
  props: IntegerNumberInputProps<T>,
): JSX.Element => {
  const { register, setValue } = useFormContext();

  // Automatically prevent non-digit input as the user types
  const filterNonNumericValue = (input?: string) => {
    if (!input) return "";

    // Only allows 0-9 inputs
    return input.replace(/[^\d]/g, "");
  };

  // Everytime the user types, update the format of the users input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = filterNonNumericValue(e.target.value);
    setValue<string>(props.name, formattedValue, { shouldValidate: true });
  };

  const className = `
    integer-number-input ${props.disabled ? "integer-number-input--disabled" : ""} 
    ${props.invalid ? "integer-number-input--invalid" : ""}
  `;

  const autoCompleteOption = props.additionalOptions?.isPhoneExtension
    ? "tel-extension"
    : undefined;

  return (
    <OutlinedInput
      className={className}
      aria-labelledby={`${props.feature}-${props.name}-label`}
      inputProps={{
        ...props.inputProps,
        "data-testid": `input-${props.name}`,
      }}
      {...register(props.name, props.rules)}
      onChange={handleChange}
      autoComplete={autoCompleteOption}
    />
  );
};
