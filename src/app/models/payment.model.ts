export interface PaymentDetails {
  PaymentId?: string;
  BookingId: number;
  Amount: number;
  UPIId: string;
  QRCode: string;
  PaymentStatus: 'Pending' | 'Completed' | 'Failed';
  PaymentMethod: 'UPI' | 'QR';
  TransactionId?: string;
  TransactionTime?: Date;
  CreatedAt?: Date;
}

export interface UPITransaction {
  TransactionId: string;
  UPIId: string;
  Amount: number;
  Status: 'Success' | 'Failed' | 'Pending';
  Timestamp: Date;
}
