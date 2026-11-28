
import { Component, OnInit } from '@angular/core';
import { Character } from '../../models/character';
import { DragonballService } from '../../services/dragonball.service';
import { CharacterCardComponent } from '../character-card/character-card';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CharacterCardComponent],
  templateUrl: './character-list.html',
  styleUrl: './character-list.css'
})
export class CharacterListComponent implements OnInit {

  characters: Character[] = [];
  searchTerm = '';
  loading = true;

  constructor(private dragonballService: DragonballService) {}

  ngOnInit(): void {
    this.dragonballService.getCharacters().subscribe({
      next: (response) => {
      console.log('Respuesta completa de la API:', response);
      console.log('Personajes recibidos:', response.items);

      this.characters = response.items ?? response;

      console.log('Personajes asignados:', this.characters);

      this.loading = false;
    },
      error: (error) => {
        console.error('Error al obtener personajes:', error);
        this.loading = false;
      }
    });
  }

  get filteredCharacters(): Character[] {
    return this.characters.filter(character =>
      character.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
