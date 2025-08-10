import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ListingService {

  private http = inject(HttpClient);

  getListings() {
    return this.http.get('/api/listings');
  }
  
  
}
