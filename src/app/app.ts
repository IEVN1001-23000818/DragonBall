
import { Component } from '@angular/core';
import { CharacterListComponent } from './components/character-list/character-list';

@Component({
  selector: 'app-root',
  imports: [CharacterListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
