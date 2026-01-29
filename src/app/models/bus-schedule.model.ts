export interface BusSchedule {
  ScheduleId?: number;
  BusName: string;
  VendorId: number;
  VendorName?: string;
  FromLocationId: number;
  ToLocationId: number;
  DepartureTime: string;
  ArrivalTime: string;
  TotalSeats: number;
  AvailableSeats: number;
  Price: number;
  BusType: string;
  CreatedAt?: Date;
  UpdatedAt?: Date;
}
