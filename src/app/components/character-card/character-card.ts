
import { Component, Input } from '@angular/core';
import { Character } from '../../models/character';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [],
  templateUrl: './character-card.html',
  styleUrl: './character-card.css'
})
export class CharacterCardComponent {
  @Input() character!: Character;

  showDetails = false;

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }
}
