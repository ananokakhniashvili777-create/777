import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AiService } from '../../services/ai.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  stations: string[] = [
    'Tbilisi Central Station',
    'Batumi Central Station',
    'Kutaisi Station',
    'Borjomi-Bakuriani Station',
    'Zugdidi Station'
  ];

  fromQuery = '';
  toQuery = '';
  filteredFrom: string[] = [];
  filteredTo: string[] = [];

  aiPrompt = '';
  aiResponse = '';

  constructor(private aiService: AiService) {}

  onFromInput() {
    this.filteredFrom = this.stations.filter(s => 
      s.toLowerCase().includes(this.fromQuery.toLowerCase())
    );
  }

  onToInput() {
    this.filteredTo = this.stations.filter(s => 
      s.toLowerCase().includes(this.toQuery.toLowerCase())
    );
  }

  selectFrom(station: string) {
    this.fromQuery = station;
    this.filteredFrom = [];
  }

  selectTo(station: string) {
    this.toQuery = station;
    this.filteredTo = [];
  }

  askAi() {
    if (!this.aiPrompt.trim()) return;
    this.aiService.getAiResponse(this.aiPrompt).subscribe(res => {
      this.aiResponse = res;
    });
  }
}