import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Trains } from './components/trains/trains';
import { TrainDetailComponent } from './components/train-detail/train-detail.component';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'trains', component: Trains },
  { path: 'trains/:id', component: TrainDetailComponent },
  { path: '**', redirectTo: '' }
];