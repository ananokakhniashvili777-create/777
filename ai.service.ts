import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  getAiResponse(prompt: string): Observable<string> {
    // მარტივი სიმულაცია AI ასისტენტისთვის, რომელიც მატარებლებზე გასცემს პასუხს
    const lower = prompt.toLowerCase();
    let reply = "I'm your Step Trains AI assistant. How can I help you book your trip today?";

    if (lower.includes('tbilisi') || lower.includes('batumi')) {
      reply = "We have direct daily routes from Tbilisi Central Station to Batumi Central Station. Would you like to check the schedule?";
    } else if (lower.includes('borjomi')) {
      reply = "The Borjomi express runs every morning with comfortable First and Second class coaches.";
    } else if (lower.includes('price') || lower.includes('cost')) {
      reply = "Ticket prices vary depending on the class (First, Business, or Second class). You can check them in the Trains section.";
    }

    return of(reply);
  }
}