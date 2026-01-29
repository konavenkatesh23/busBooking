import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BusBookingService } from '../../services/bus-booking.service';
import { Vendor } from '../../models/vendor.model';

@Component({
  selector: 'app-vendor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vendor.component.html',
  styleUrl: './vendor.component.css'
})
export class VendorComponent implements OnInit {
  vendors: Vendor[] = [];
  selectedVendor: Vendor | null = null;
  isEditing = false;
  isLoading = false;

  newVendor: Vendor = {
    VendorName: '',
    Email: '',
    PhoneNumber: '',
    Address: ''
  };

  constructor(private busBookingService: BusBookingService) {}

  ngOnInit() {
    this.loadVendors();
  }

  loadVendors() {
    this.isLoading = true;
    this.busBookingService.getVendors().subscribe({
      next: (response) => {
        this.vendors = response.data || response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading vendors:', error);
        this.isLoading = false;
      }
    });
  }

  onAddVendor() {
    if (this.newVendor.VendorName && this.newVendor.Email) {
      this.busBookingService.addVendor(this.newVendor).subscribe({
        next: () => {
          this.loadVendors();
          this.resetForm();
        },
        error: (error) => console.error('Error adding vendor:', error)
      });
    }
  }

  onEditVendor(vendor: Vendor) {
    this.selectedVendor = vendor;
    this.newVendor = { ...vendor };
    this.isEditing = true;
  }

  onUpdateVendor() {
    if (this.newVendor.VendorId) {
      this.busBookingService.updateVendor(this.newVendor).subscribe({
        next: () => {
          this.loadVendors();
          this.resetForm();
        },
        error: (error) => console.error('Error updating vendor:', error)
      });
    }
  }

  onDeleteVendor(vendorId: number | undefined) {
    if (vendorId && confirm('Are you sure you want to delete this vendor?')) {
      this.busBookingService.deleteVendor(vendorId).subscribe({
        next: () => this.loadVendors(),
        error: (error) => console.error('Error deleting vendor:', error)
      });
    }
  }

  resetForm() {
    this.newVendor = {
      VendorName: '',
      Email: '',
      PhoneNumber: '',
      Address: ''
    };
    this.selectedVendor = null;
    this.isEditing = false;
  }
}
