import {Component, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Leicht} from './leicht/leicht';
import {Schwer} from './schwer/schwer';
import {DienstgradService} from './dienstgrad-service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Leicht, Schwer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  // verbindet Service
  dienstgrade = inject(DienstgradService);
  // Speichert Schwierigkeit und Abzeichen Kategorie
  schwierigkeit = signal("");
  kategorie = signal("");
  // Zeigt Quiz an
  anzeigen = false;

  // Soll der Fehler angezeigt werden und was angezeigt werden soll
  fehler = signal("");
  fehleranzeigen = signal(false);

  // Um Schwierigkeit und Abzeichen auszuwählen
  auswaehlen() {
    if(this.schwierigkeit() == "" || this.kategorie() == "") {
      this.fehler.set("Du musst einen Schwierigkeitsgrad/Abzeichen auswählen!");
      this.fehleranzeigen.set(true);
      setTimeout(() =>  {this.fehleranzeigen.set(false);}, 2000);
      return;
    }
    this.anzeigen = true;
    this.dienstgrade.setKategories(this.kategorie());
  }
  //Button um wieder ins Menü zu kommen
  zurueck() {
    this.schwierigkeit.set('');
    this.kategorie.set("");
    this.anzeigen = false;
  }
}
