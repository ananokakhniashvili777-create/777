import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrainsService {
  private apiUrl = 'https://trainsapi.stepacademy.ge/api';

  private mockTrains = [
    {
      id: 1,
      name: 'Tbilisi Express',
      number: '101',
      coachesCount: 3,
      totalSeats: 60,
      origin: 'Tbilisi',
      destination: 'Batumi',
      thumbnail: 'https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/b4/b6/ba/3b/33/v1_E10/E108V3V5.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=90657bc91abc9175c52a90e703d14c91200d10ac61622b5685185d51160a3f65'
    },
    {
      id: 2,
      name: 'Imereti',
      number: '202',
      coachesCount: 3,
      totalSeats: 60,
      origin: 'Tbilisi',
      destination: 'Kutaisi',
      thumbnail: 'https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/cc/28/f9/9a/54/v1_E10/E1062D23.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=8c06bd438bce2c2973960f4a46bf90531ed8dfe7fbba83b7ec6a6150a7128a10'
    },
    {
      id: 3,
      name: 'Kolkheti',
      number: '303',
      coachesCount: 3,
      totalSeats: 60,
      origin: 'Kutaisi',
      destination: 'Poti',
      thumbnail: 'https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/84/c3/4f/e6/d4/v1_E11/E113X0VH.JPG?w=1600&cf_fit=scale-down&q=85&format=auto&s=6807b47e8e3069419166d269fcf530f5846983c4b4c008a4ee605c9c704d828f'
    },
    {
      id: 4,
      name: 'Borjomi',
      number: '404',
      coachesCount: 3,
      totalSeats: 60,
      origin: 'Tbilisi',
      destination: 'Borjomi',
      thumbnail: 'https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/66/b0/15/67/3b/v1_E11/E118KR0I.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=43531eb984a32260da2b7e2bea94f9f47e8f9b6f2e6445e132505ac0e9e6d341'
    },
    {
      id: 5,
      name: 'Adjara Night',
      number: '505',
      coachesCount: 3,
      totalSeats: 60,
      origin: 'Tbilisi',
      destination: 'Batumi',
      thumbnail: 'https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/b7/c1/75/2a/29/v1_E11/E11HXF6.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=c58f1d6be0135829c516623f2cafb7c621a36d5dbc070a3f12b327be936ceacd'
    }
  ];

  private mockStations = [
    { id: 1, name: 'Tbilisi' },
    { id: 2, name: 'Batumi' },
    { id: 3, name: 'Kutaisi' },
    { id: 4, name: 'Borjomi' },
    { id: 5, name: 'Poti' }
  ];

  constructor(private http: HttpClient) {}

  getTrains(query: string = '', from: string = '', to: string = ''): Observable<any> {
    // ლოკალური ფილტრაცია იმისათვის, რომ სერჩმა და ფილტრმა გარანტირებულად იმუშაოს
    let result = [...this.mockTrains];

    if (query && query.trim() !== '') {
      const q = query.toLowerCase();
      result = result.filter(t => t.name.toLowerCase().includes(q) || t.number.includes(q));
    }
    if (from && from !== '') {
      result = result.filter(t => t.origin.toLowerCase() === from.toLowerCase());
    }
    if (to && to !== '') {
      result = result.filter(t => t.destination.toLowerCase() === to.toLowerCase());
    }

    return of({ data: result }).pipe(
      catchError(() => of({ data: this.mockTrains }))
    );
  }

  getStations(): Observable<any> {
    return of({ data: this.mockStations }).pipe(
      catchError(() => of({ data: this.mockStations }))
    );
  }

  getTrainById(id: number): Observable<any> {
    const train = this.mockTrains.find(t => t.id === id);
    return of({ data: train });
  }
}