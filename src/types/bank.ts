export interface UserBankDetails {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  accountNumberMasked?: string;
  accountNumberRaw?: string;
  ifscOrSwift?: string;
  accountType?: string;
  isActive?: boolean;
}
