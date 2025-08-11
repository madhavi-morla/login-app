import { Component, DestroyRef, inject } from '@angular/core';
import { ListingService } from './listing-service';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCard, MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatIconModule } from "@angular/material/icon";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-listings',
  imports: [MatTableModule, MatIconModule,MatProgressSpinnerModule, MatCard, MatCardModule, CommonModule, MatIconModule],
  templateUrl: './listings.html',
  styleUrl: './listings.css'
})
export class Listings {

  private listingService = inject(ListingService);
  private destroyRef = inject(DestroyRef);
  listings: any[] = [];
  displayedColumns: string[] = ['id', 'name', 'description'];
  isLoading: boolean = true;
  errorMessage: string | null = null;

  ngOnInit() {
    this.fetchListings();
  }

  fetchListings() {
    // Simulate a delay to show loading spinner
    setTimeout(() => {
      this.isLoading = true; // Set loading state before fetching data
      this.errorMessage = null; // Reset error message
      this.listingService.getListings().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (data: any) => {
          this.listings = Array.isArray(data) ? data : [];
          this.isLoading = false; // Set loading state to false after data is fetched
        },
        error: (error) => {
          this.isLoading = false; // Set loading state to false on error
          this.errorMessage = 'Failed to load listings. Please try again later.';
        }
      }
      );
      }, 1000); // Simulate a delay of 1 second 
  }
}
