import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  currentLang: string = 'ქართ';

  // ტექსტების ლექსიკონი ენების მიხედვით
  translations: { [key: string]: any } = {
    'ქართ': {
      home: 'მთავარი',
      trains: 'მატარებლები',
      profile: 'ჩემი პროფილი',
      signIn: 'შესვლა'
    },
    'ENG': {
      home: 'Home',
      trains: 'Trains',
      profile: 'My Profile',
      signIn: 'Sign In'
    }
  };

  get text() {
    return this.translations[this.currentLang === 'ქართ' ? 'ქართ' : 'ENG'];
  }

  switchLanguage() {
    this.currentLang = this.currentLang === 'ქართ' ? 'ENG' : 'ქართ';
  }
}