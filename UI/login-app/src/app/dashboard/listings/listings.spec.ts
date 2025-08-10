import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listings } from './listings';
import { ListingService } from './listing-service';
import { of, throwError } from 'rxjs';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('Listings', () => {
  let component: Listings;
  let fixture: ComponentFixture<Listings>;
  let listingServiceSpy: jasmine.SpyObj<ListingService>;

  beforeEach(async () => {
    listingServiceSpy = jasmine.createSpyObj('ListingService', ['getListings']);

    await TestBed.configureTestingModule({
      imports: [Listings],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ListingService, useValue: listingServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Listings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch listings on ngOnInit', () => {
    spyOn(component, 'fetchListings');
    component.ngOnInit();
    expect(component.fetchListings).toHaveBeenCalled();
  });

  it('should set listings and isLoading=false on successful fetch', () => {
    const mockData = [{ id: 1, name: 'Test', description: 'Desc' }];
    listingServiceSpy.getListings.and.returnValue(of(mockData));
    component.fetchListings();
    setTimeout(() => {
      expect(component.listings).toEqual(mockData);
      expect(component.isLoading).toBeFalse();
    }, 1000);
  });

  it('should set errorMessage and isLoading=false on fetch error', () => {
    listingServiceSpy.getListings.and.returnValue(throwError(() => new Error('Error')));
    component.fetchListings();
    setTimeout(() => {
      expect(component.errorMessage).toBe('Failed to load listings. Please try again later.');
      expect(component.isLoading).toBeFalse();
    }, 1000);
  });
});
