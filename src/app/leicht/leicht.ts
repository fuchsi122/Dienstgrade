import {Component, inject, signal} from '@angular/core';
import {DienstgradService} from '../dienstgrad-service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-leicht',
  imports: [
    FormsModule
  ],
  templateUrl: './leicht.html',
  styleUrl: './leicht.css',
})
export class Leicht {
  // Service
  dienstService = inject(DienstgradService);
  // Speichert Dienstgrade(Id, Bilder, Name), die dann ausgegeben werden sollen
  anzeigen = signal<string[][]>([]);

  // Generiert zufällige Reihenfolge der Dienstgrade
  constructor() {
    let liste = this.dienstService.getListForKategories();
    let ind:string[] = [];
    while(this.anzeigen().length != liste.length) {
      let element = liste[Math.floor(Math.random() * liste.length)];
      if(!ind.includes(element[0])){
        ind.push(element[0]);
        this.anzeigen().push(element);
      }
    }
    this.getRandomAntwort(this.anzeigen()[0][2]);
  }

  // Wählt zufällig aus, ob richtige Antwort als 1.,2.,3. kommt
  random:number = Math.floor(Math.random() * 3);

  // Speichert die beiden anderen Auswahlmöglichkeiten
  option = signal(["",""]);
  // Generiert Antwortmöglichkeiten und überprüft das keine Doppelten vorkommen
  getRandomAntwort(i:string){
      let answers = this.anzeigen()
        .map(e => e[2])
        .filter(e => e !== i);

      let first = answers[Math.floor(Math.random() * answers.length)];
      let second;

      do {
        second = answers[Math.floor(Math.random() * answers.length)];
      } while (second === first);

      this.option.set([first, second]);
  }

  // Speichert Punkte und Anzahl der aktuellen Frage
  punkte = signal(0);
  nummer = 0;
  // Speichert eingegebene Antwort
  antwort = signal("");
  // Speichert, ob Lösung angezeigt werden soll, wenn Antwort falsch
  falsch = false;
  // Speichert, ob ein Punkt gegeben wird, nach Falscher antwort
  keinPunkt = false;

  // Überprüft, die eingegebenen Antwort, ob sie richtig ist
  ueberpruefen(loesung:string, ind:number){
    if(loesung == this.antwort()){
      if(!this.keinPunkt){
        this.punkte.set(this.punkte()+1)
      }
      this.keinPunkt = false;
      this.nummer++;
      this.falsch = false;
      this.keinPunkt = false
      this.random = Math.floor(Math.random() * 3);
      this.antwort.set("")
      this.getRandomAntwort(this.anzeigen()[this.nummer][2]);
    } else{
      this.falsch = true;
      this.keinPunkt = true;
    }
  }

  // Speichert das Ergebnis angezeigt werden soll
  ende = false;
  // Beendet Fragen und zeigt direkt Punkte an
  beenden(){
    this.ende = true;
    this.nummer = this.anzeigen().length;
  }
}
