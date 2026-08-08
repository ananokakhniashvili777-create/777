import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TrainsService } from './trains.service';

@Component({
  selector: 'app-trains',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './trains.html',
  styleUrl: './trains.css'
})
export class Trains implements OnInit {
  trainsList: any[] = [];
  stationsList: any[] = [];
  searchQuery: string = '';
  fromQuery: string = '';
  toQuery: string = '';

  constructor(private trainsService: TrainsService) {}

  ngOnInit(): void {
    this.loadTrains();
    this.loadStations();
  }

  loadTrains(): void {
    this.trainsService.getTrains(this.searchQuery, this.fromQuery, this.toQuery).subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.trainsList = response;
        } else if (response?.data && Array.isArray(response.data)) {
          this.trainsList = response.data;
        } else {
          this.trainsList = [];
        }
      },
      error: (err: any) => console.error('Error loading trains:', err)
    });
  }

  loadStations(): void {
    this.trainsService.getStations().subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.stationsList = response;
        } else if (response?.data && Array.isArray(response.data)) {
          this.stationsList = response.data;
        } else {
          this.stationsList = [
            { id: 1, name: 'Tbilisi' },
            { id: 2, name: 'Batumi' },
            { id: 3, name: 'Kutaisi' },
            { id: 4, name: 'Borjomi' },
            { id: 5, name: 'Poti' }
          ];
        }
      },
      error: (err: any) => {
        this.stationsList = [
          { id: 1, name: 'Tbilisi' },
          { id: 2, name: 'Batumi' },
          { id: 3, name: 'Kutaisi' },
          { id: 4, name: 'Borjomi' },
          { id: 5, name: 'Poti' }
        ];
      }
    });
  }

  onSearch(): void {
    this.loadTrains();
  }

  applyFilter(): void {
    this.loadTrains();
  }

  clearFilter(): void {
    this.searchQuery = '';
    this.fromQuery = '';
    this.toQuery = '';
    this.loadTrains();
  }
}