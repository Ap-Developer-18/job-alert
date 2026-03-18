export type StatusType =
  | "pending"
  | "payment_submitted"
  | "approved"
  | "successful";

export type Application = {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  pinCode: string;
  higherQualification: string;
  address: string;
  city: string;
  state: string;
  paymentScreenshot: {
    asset: {
      url: string;
    };
  };
  paymentStatus: StatusType;
  declaration: boolean;
  submittedAt: string;
  resume?: { asset?: { url?: string } };
};
