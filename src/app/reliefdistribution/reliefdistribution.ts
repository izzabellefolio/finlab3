import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc }
from '@angular/fire/firestore';


@Component({
 selector: 'app-reliefdistribution',
 imports: [CommonModule, FormsModule],
 templateUrl: './reliefdistribution.html',
 styleUrls: ['./reliefdistribution.css'],
})
export class Reliefdistribution {
 title = signal('APPDEV Relief Distribution Report');
 date = signal('');
 barangay = signal('');
 numberOfFamilies = signal('');
 reliefItem = signal('');
 distributedBy = signal('');


 relief_distribution: any[] = [];


 constructor(private firestore: Firestore) {
 const relief_distributionCollection = collection(this.firestore, 'relief_distribution');
 collectionData(relief_distributionCollection, { idField: 'id' })
 .subscribe(data => {
 this.relief_distribution = data; // Assign to array so Angular detects changes
 });
 }
 add() {
 const date = this.date();
 const barangay = this.barangay();
 const numberOfFamilies = this.numberOfFamilies();
 const reliefItem = this.reliefItem();
 const distributedBy = this.distributedBy();


 if (date && barangay && numberOfFamilies && reliefItem && distributedBy) {
  const relief_distributionCollection = collection(this.firestore, 'relief_distribution');
 addDoc(relief_distributionCollection, { date, barangay, numberOfFamilies, reliefItem, distributedBy });
 this.date.set('');
 this.barangay.set('');
 this.numberOfFamilies.set('');
 this.reliefItem.set('');
 this.distributedBy.set('');
 }
 }
 delete(id: string) {
 const relief_distributionCollectionDoc = doc(this.firestore, `relief_distribution/${id}`);
 deleteDoc(relief_distributionCollectionDoc);
 }
 update(id: string, newDate: string, newBarangay: string, newNumberOfFamilies: string, newReliefItem: string,
 newDistributedBy: string) {
 const relief_distributionCollectionDoc = doc(this.firestore, `relief_distribution/${id}`);
 updateDoc(relief_distributionCollectionDoc, { date: newDate, barangay: newBarangay, numberOfFamilies:
   newNumberOfFamilies, reliefItem: newReliefItem, distributedBy: newDistributedBy });
 }
}
