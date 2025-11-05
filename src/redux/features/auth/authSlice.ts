import { TFileDocument } from "@/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  id: string;
  roleId: string;
  userType: string;
  email: string;
  emailVerified: boolean;
  fullName: string;
  status: string;
  lastLoginAt: string;
}
export interface AuthOrganization {
  id: string;
  name: string;
  address: string;
  mapLink: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  email: string;
  website: string;
  config: Config;
}

export interface Config {
  id: string;
  companyId: string;
  invoiceTitle: string;
  invoicePrefix: string;
  invoiceNextNumber: number;
  invoiceFooterText: string;
  invoiceTerms: string;
  receiptTitle: string;
  receiptPrefix: string;
  receiptNextNumber: number;
  receiptFooterText: string;
  paymentVoucherTitle: string;
  paymentVoucherPrefix: string;
  paymentVoucherNextNumber: number;
  quotationTitle: string;
  quotationPrefix: string;
  quotationNextNumber: number;
  quotationValidityDays: number;
  creditNoteTitle: string;
  creditNotePrefix: string;
  creditNoteNextNumber: number;
  debitNoteTitle: string;
  debitNotePrefix: string;
  debitNoteNextNumber: number;
  authorizedSignatory1Name: string;
  authorizedSignatory1Title: string;
  authorizedSignatory1Image: TFileDocument;
  authorizedSignatory2Name: string;
  authorizedSignatory2Title: string;
  authorizedSignatory2Image: TFileDocument;
  companyLogo: TFileDocument;
  companyStamp: TFileDocument;
  showCompanyStamp: boolean;
  currencySymbol: string;
  currencyCode: string;
  showTaxIdentification: boolean;
  taxIdLabel: string;
  dateFormat: string;
  numberFormat: string;
  printTaxBreakdown: boolean;
  showBankDetails: boolean;
  bankName: string;
  accountNumber: string;
  accountName: string;
  routingNumber: string;
  iban: string;
  swiftCode: string;
  defaultNotes: string;
  createdAt: string;
  updatedAt: string;
}

interface AuthenticationState {
  isAuthenticated: boolean;
  accessToken: string | null;
  user: AuthUser | null;
  organization: AuthOrganization | null;
  permissions: Record<
    string,
    ("CREATE" | "READ" | "UPDATE" | "DELETE")[]
  > | null;
}

interface PayloadActionData {
  user: AuthUser;
  organizationInfo: AuthOrganization;
  permissions: Record<string, ("CREATE" | "READ" | "UPDATE" | "DELETE")[]>;
  accessToken: string;
}

const initialState: AuthenticationState = {
  isAuthenticated: false,
  accessToken: null,
  user: null,
  organization: null,
  permissions: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<PayloadActionData>) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.organization = action.payload.organizationInfo;
      state.permissions = action.payload.permissions;
      state.accessToken = action.payload.accessToken;
    },
    update: (state, action: PayloadAction<Partial<PayloadActionData>>) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload.user,
        };
      }
      if (action.payload.accessToken) {
        state.accessToken = action.payload.accessToken;
      }
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
  },
});

export const { login, logout, update } = authSlice.actions;
export default authSlice.reducer;
