import {Component, inject, signal} from '@angular/core';
import {DienstgradService} from '../dienstgrad-service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-schwer',
  imports: [
    FormsModule
  ],
  templateUrl: './schwer.html',
  styleUrl: './schwer.css',
})

export class Schwer {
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
  }

  // Speichert, welcher Dienstgrad angezeigt werden soll
  nummer = 0;
  // Speichert den eingegebenen Wert
  eingabe = signal("");
  // Speichert die Punkte
  punkte = signal(0);
  // Zeigt, ob die Lösung angezeigt wird
  falsch = signal(false);
  // Speichert, falls antwort bereits falsch war, das User keinen Punkt mehr bekommt
  keinPunkt = false

  // Überprüft ob Antwort richtig ist
  ueberpruefen(s:string){
    if(s === this.eingabe()){
      if(!this.keinPunkt){
        this.punkte.set(this.punkte()+1);
      }
      this.nummer++
      this.keinPunkt = false;
      this.falsch.set(false);
      this.eingabe.set("");
    } else {
      this.falsch.set(true)
      this.keinPunkt = true;
    }
  }

  // Speichert das Ende angezeigt werden soll
  ende = false
  // Beendet Fragen und zeigt direkt Punkte an
  beenden(){
    this.nummer = this.anzeigen().length +1;
    this.ende = true;
  }
}
