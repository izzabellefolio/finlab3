import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc }
from '@angular/fire/firestore';
@Component({
 selector: 'app-incidentreport',
 imports: [CommonModule, FormsModule],
 templateUrl: './incidentreport.html',
 styleUrl: './incidentreport.css',
})
export class Incidentreport {
 title = signal('APPDEV Incident Report');
 date = signal('');
 location = signal('');
 incidentType = signal('');
 damageLevel = signal('');
 remarks = signal('');


 disaster_incidents: any[] = [];


 constructor(private firestore: Firestore) {
 const disaster_incidentsCollection = collection(this.firestore, 'disaster_incidents');
 collectionData(disaster_incidentsCollection, { idField: 'id' })
 .subscribe(data => {
 this.disaster_incidents = data; // Assign to array so Angular detects changes
 });
 }
 add() {
 const date = this.date();
 const location = this.location();
 const incidentType = this.incidentType();
 const damageLevel = this.damageLevel();
 const remarks = this.remarks();


 if (date && location && incidentType && damageLevel && remarks) {
  const disaster_incidentsCollection = collection(this.firestore, 'disaster_incidents');
 addDoc(disaster_incidentsCollection, { date, location, incidentType, damageLevel, remarks });
 this.date.set('');
 this.location.set('');
 this.incidentType.set('');
 this.damageLevel.set('');
 this.remarks.set('');
 }
 }
 delete(id: string) {
 const disaster_incidentsCollectionDoc = doc(this.firestore, `disaster_incidents/${id}`);
 deleteDoc(disaster_incidentsCollectionDoc);
 }
 update(id: string, newDate: string, newLocation: string, newIncidentType: string, newDamageLevel: string,
 newRemarks: string) {
 const disaster_incidentsCollectionDoc = doc(this.firestore, `disaster_incidents/${id}`);
 updateDoc(disaster_incidentsCollectionDoc, { date: newDate, location: newLocation, incidentType:
 newIncidentType, damageLevel: newDamageLevel, remarks: newRemarks });
 }
}