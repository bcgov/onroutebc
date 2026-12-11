import dayjs from 'dayjs';

import { TransactionType } from '@common/enum/transaction-type.enum';
import { PermitHistoryDto } from '@modules/permit-application-payment/permit/dto/response/permit-history.dto';
import { NotAcceptableException } from '@nestjs/common';
import { ValidationResult } from 'onroute-policy-engine';
import { Nullable } from '@common/types/common';
import { PaymentMethodType } from '@common/enum/payment-method-type.enum';

export const leapYear = (
  duration: number,
  startDate: string,
  expiryDate: string,
): boolean => {
  const start = dayjs(startDate, 'YYYY-MM-DD');
  const expiry = dayjs(expiryDate, 'YYYY-MM-DD');
  const isOneYear =
    start.add(1, 'year').subtract(1, 'day').toDate() === expiry.toDate();
  return duration === 366 && isOneYear;
};

/**
 * Determines whether or not transaction is valid based on payment method and if it's approved.
 * @param paymentMethod Payment method used
 * @param transactionApproved Approval status of the transaction
 * @returns Whether or not the transaction is valid
 */
export const isValidTransaction = (
  paymentMethod: PaymentMethodType,
  transactionApproved?: Nullable<number>,
) => {
  return (
    paymentMethod !== PaymentMethodType.WEB ||
    (Boolean(transactionApproved) && transactionApproved > 0)
  );
};

export const calculatePermitAmount = (
  permitPaymentHistory: PermitHistoryDto[],
): number => {
  const validPermitTransactionHistory = permitPaymentHistory.filter(
    (transaction) =>
      isValidTransaction(
        transaction.paymentMethodTypeCode,
        transaction.pgApproved,
      ),
  );

  let amount = 0;
  for (const transaction of validPermitTransactionHistory) {
    switch (transaction.transactionTypeId) {
      case TransactionType.REFUND:
        amount -= transaction.transactionAmount;
        break;
      case TransactionType.PURCHASE:
        amount += transaction.transactionAmount;
        break;
      case TransactionType.VOID_PURHCASE:
      case TransactionType.VOID_REFUND:
        throw new NotAcceptableException();
      default:
        throw new NotAcceptableException();
    }
  }

  return amount;
};

export const validatePaymentReceived = (
  cost: number,
  receivedAmount: number,
  transactionType: TransactionType,
): ValidationResult => {
  const isAmountValid = receivedAmount.toFixed(2) === Math.abs(cost).toFixed(2);

  // For refund transactions, ensure the calculated cost is negative.
  const isRefundValid = cost < 0 && transactionType === TransactionType.REFUND;

  if (
    !isAmountValid ||
    (transactionType === TransactionType.REFUND && !isRefundValid)
  ) {
    return {
      type: 'violation',
      code: 'cost-validation-error',
      message: `Transaction amount mismatch`,
      cost: cost,
    };
  }
};
