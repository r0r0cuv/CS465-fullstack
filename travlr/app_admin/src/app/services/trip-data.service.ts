import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private apiUrl = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) { }

  // GET all trips
  getTrips(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // GET a specific trip
  getTrip(tripCode: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/${tripCode}`
    );
  }

  // POST a new trip
  addTrip(trip: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, trip);
  }

  // PUT an existing trip
  updateTrip(tripCode: string, trip: any): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/${tripCode}`, trip
    );
  }

  // DELETE a trip
  deleteTrip(tripCode: string): Observable<any> {
    return this.http.delete<any>(
      `${this.apiUrl}/${tripCode}`
    );
  }
}