import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonRadioGroup, IonItem, IonLabel, IonRadio, IonButton, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { Storage } from '@ionic/storage-angular'; // Imports storage

@Component({
  selector: 'app-status',
  templateUrl: './status.page.html',
  styleUrls: ['./status.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonList, IonRadioGroup, IonItem, IonLabel, IonRadio, IonButton, IonBackButton, IonButtons]
})
export class StatusPage implements OnInit {
  status: string = "";
  constructor(private storage: Storage) { } // Forces to create storage on page

  ngOnInit() {
  }

  async saveStatus() {
    console.log(this.status);
    await this.storage.create(); // Creates a database if doesn't exist
    await this.storage.set('myStatus', this.status); // Sets the storage to the emotion
  }

  async ionViewWillEnter() {
    await this.storage.create(); // Checks or creates storage on page loading
    this.status = await this.storage.get('myStatus'); // Sees if myStatus have a existing emotion
  }
}
