import {Injectable, signal} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DienstgradService {
  // Speichert id, Bild url und bezeichnung des Dienstgrades
  private readonly _bronze = signal([
    ["1", "/dienstgrade/PFM.png", "Probefeuerwehrmann"],
    ["2", "/dienstgrade/FM.png", "Feuerwehrmann"],
    ["3", "/dienstgrade/OFM.png", "Oberfeuerwehrmann"],
    ["4", "/dienstgrade/HFM.png", "Hauptfeuerwehrmann"],
    ["5", "/dienstgrade/LM.png", "Löschmeister"],
    ["6", "/dienstgrade/OLM.png", "Oberlöschmeister"],
    ["7", "/dienstgrade/HLM.png", "Hauptlöschmeister"],
    ["8", "/dienstgrade/BM.png", "Brandmeister"],
    ["9", "/dienstgrade/OBM.png", "Oberbrandmeister"],
    ["10", "/dienstgrade/HBM.png", "Hauptbrandmeister"],
    ["11", "/dienstgrade/BI.png", "Brandinspektor"],
    ["12", "/dienstgrade/OBI.png", "Oberbrandinspektor"],
    ["13", "/dienstgrade/HBI.png", "Hauptbrandinspektor"],
    ["14", "/dienstgrade/V.png", "Verwalter"],
    ["15", "/dienstgrade/OV.png", "Oberverwalter"],
    ["16", "/dienstgrade/HV.png", "Hauptverwalter"],
    ["17", "/dienstgrade/VM.png", "Verwaltungsmeister"],
    ["18", "/dienstgrade/OVM.png", "Oberverwaltungsmeister"],
    ["19", "/dienstgrade/HVM.png", "Hauptverwaltungsmeister"],
    ["20", "/dienstgrade/SB.png", "Sachbearbeiter der eigenen Feuerwehr"]
  ]);
  readonly bronze = this._bronze.asReadonly();
  private readonly _silber = signal([
    ["1", "/dienstgrade/PFM.png", "Probefeuerwehrmann"],
    ["2", "/dienstgrade/FM.png", "Feuerwehrmann"],
    ["3", "/dienstgrade/OFM.png", "Oberfeuerwehrmann"],
    ["4", "/dienstgrade/HFM.png", "Hauptfeuerwehrmann"],
    ["5", "/dienstgrade/LM.png", "Löschmeister"],
    ["6", "/dienstgrade/OLM.png", "Oberlöschmeister"],
    ["7", "/dienstgrade/HLM.png", "Hauptlöschmeister"],
    ["8", "/dienstgrade/BM.png", "Brandmeister"],
    ["9", "/dienstgrade/OBM.png", "Oberbrandmeister"],
    ["10", "/dienstgrade/HBM.png", "Hauptbrandmeister"],
    ["11", "/dienstgrade/BI.png", "Brandinspektor"],
    ["12", "/dienstgrade/OBI.png", "Oberbrandinspektor"],
    ["13", "/dienstgrade/HBI.png", "Hauptbrandinspektor"],
    ["14", "/dienstgrade/V.png", "Verwalter"],
    ["15", "/dienstgrade/OV.png", "Oberverwalter"],
    ["16", "/dienstgrade/HV.png", "Hauptverwalter"],
    ["17", "/dienstgrade/VM.png", "Verwaltungsmeister"],
    ["18", "/dienstgrade/OVM.png", "Oberverwaltungsmeister"],
    ["19", "/dienstgrade/HVM.png", "Hauptverwaltungsmeister"],
    ["20", "/dienstgrade/SB.png", "Sachbearbeiter der eigenen Feuerwehr"],
    ["21", "/dienstgrade/silber/ABI.png", "Abschnittsbrandinspektor"],
    ["22", "/dienstgrade/silber/BR_A.png", "Brandrat"],
    ["23", "/dienstgrade/silber/BR_B.png", "Brandrat"],
    ["24", "/dienstgrade/silber/OBR.png", "Oberbrandrat"],
    ["25", "/dienstgrade/silber/VI.png", "Verwaltungsinspektor"],
    ["26", "/dienstgrade/silber/VR.png", "Verwaltungsrat"],
    ["27", "/dienstgrade/silber/ASB.png", "Abschnittssachbearbeiter"],
    ["28", "/dienstgrade/silber/BSB.png", "Bezirkssachbearbeiter"]
  ]);
  readonly silber = this._silber.asReadonly();
  private readonly _gold = signal([
    ["1", "/dienstgrade/PFM.png", "Probefeuerwehrmann"],
    ["2", "/dienstgrade/FM.png", "Feuerwehrmann"],
    ["3", "/dienstgrade/OFM.png", "Oberfeuerwehrmann"],
    ["4", "/dienstgrade/HFM.png", "Hauptfeuerwehrmann"],
    ["5", "/dienstgrade/LM.png", "Löschmeister"],
    ["6", "/dienstgrade/OLM.png", "Oberlöschmeister"],
    ["7", "/dienstgrade/HLM.png", "Hauptlöschmeister"],
    ["8", "/dienstgrade/BM.png", "Brandmeister"],
    ["9", "/dienstgrade/OBM.png", "Oberbrandmeister"],
    ["10", "/dienstgrade/HBM.png", "Hauptbrandmeister"],
    ["11", "/dienstgrade/BI.png", "Brandinspektor"],
    ["12", "/dienstgrade/OBI.png", "Oberbrandinspektor"],
    ["13", "/dienstgrade/HBI.png", "Hauptbrandinspektor"],
    ["14", "/dienstgrade/V.png", "Verwalter"],
    ["15", "/dienstgrade/OV.png", "Oberverwalter"],
    ["16", "/dienstgrade/HV.png", "Hauptverwalter"],
    ["17", "/dienstgrade/VM.png", "Verwaltungsmeister"],
    ["18", "/dienstgrade/OVM.png", "Oberverwaltungsmeister"],
    ["19", "/dienstgrade/HVM.png", "Hauptverwaltungsmeister"],
    ["20", "/dienstgrade/SB.png", "Sachbearbeiter der eigenen Feuerwehr"],
    ["21", "/dienstgrade/silber/ABI.png", "Abschnittsbrandinspektor"],
    ["22", "/dienstgrade/silber/BR_A.png", "Brandrat"],
    ["23", "/dienstgrade/silber/BR_B.png", "Brandrat"],
    ["24", "/dienstgrade/silber/OBR.png", "Oberbrandrat"],
    ["25", "/dienstgrade/silber/VI.png", "Verwaltungsinspektor"],
    ["26", "/dienstgrade/silber/VR.png", "Verwaltungsrat"],
    ["27", "/dienstgrade/silber/ASB.png", "Abschnittssachbearbeiter"],
    ["28", "/dienstgrade/silber/BSB.png", "Bezirkssachbearbeiter"],
    ["29", "/dienstgrade/gold/LFR.png", "Landesfeuerwehrrat"],
    ["30", "/dienstgrade/gold/LBDSTV.png", "Landesbranddirektorstellvertreter"],
    ["31", "/dienstgrade/gold/LBD.png", "Landesbranddirektor"],
    ["32", "/dienstgrade/gold/FARZT.png", "Feuerwehrarzt"],
    ["33", "/dienstgrade/gold/FJUR.png", "Feuerwehrjurist"],
    ["34", "/dienstgrade/gold/FKUR.png", "Feuerwehrkurrat"],
    ["35", "/dienstgrade/gold/FT.png", "Feuerwehrtechniker"]
  ]);
  readonly gold = this._gold.asReadonly();

  // Speichert aktuelle ausgewählte Kategorie
  private readonly _kategorie = signal("");
  readonly kategories = this._kategorie.asReadonly();

  // Um Kategorie zu ändern
  setKategories(kategories:string) {
    this._kategorie.set(kategories);
  }
  // Gibt die Liste zurück, zu der aktuellen ausgewählten Kategorie
  getListForKategories(){
    if(this.kategories() == "Bronze"){
      return this.bronze();
    } else if(this.kategories() == "Silber"){
      return this.silber();
    } else{
      return this.gold();
    }
  }

}
