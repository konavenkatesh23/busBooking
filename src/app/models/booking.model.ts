export interface Booking {
  BookingId?: number;
  ScheduleId: number;
  PassengerName: string;
  PassengerEmail: string;
  PassengerPhone: string;
  NumberOfSeats: number;
  TotalPrice: number;
  BookingStatus: string;
  BookingDate?: Date;
  CreatedAt?: Date;
  UpdatedAt?: Date;
}

export interface BookingDetail {
  PassengerName: string;
  PassengerEmail: string;
  PassengerPhone: string;
  NumberOfSeats: number;
  ScheduleId: number;
  FromLocation: string;
  ToLocation: string;
  DepartureTime: string;
  Price: number;
}
