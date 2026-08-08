import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TrainsService } from '../trains/trains.service';

@Component({
  selector: 'app-train-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './train-detail.component.html'
})
export class TrainDetailComponent implements OnInit {
  train: any;
  schedules: any[] = [
    { id: 1, from: 'Tbilisi Central Station', to: 'Batumi Central Station', time: '08:00' },
    { id: 2, from: 'Batumi Central Station', to: 'Tbilisi Central Station', time: '16:00' }
  ];

  constructor(
    private route: ActivatedRoute,
    private trainsService: TrainsService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.trainsService.getTrainById(id).subscribe((res: any) => {
      this.train = res.data;
    });
  }
}