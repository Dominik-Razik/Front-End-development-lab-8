import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router'; // Allows navigation of different pages
import { Storage } from '@ionic/storage-angular'; // Imported storage to allow for saving

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonButton],
})
export class HomePage {
  status: string = ""; // Empty status for first time loading
  constructor(private storage: Storage) { } // On loading of page it creates a promise of storage

  async ionViewWillEnter() {
    await this.storage.create(); // Creates or checks if storage already exists
    this.status = await this.storage.get('myStatus'); // Waits until it gets a status from the page
  }
}
