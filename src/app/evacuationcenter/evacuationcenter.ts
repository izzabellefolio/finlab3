import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc }
from '@angular/fire/firestore';
@Component({
 selector: 'app-evacuationcenter',
 imports: [CommonModule, FormsModule],
 templateUrl: './evacuationcenter.html',
 styleUrl: './evacuationcenter.css',
})
export class Evacuationcenter {
 title = signal('APPDEV Evacuation Center');
 centerName = signal('');
 barangay = signal('');
 capacity = signal('');
 currentP = signal('');
 status = signal('');


 evacuation_centers: any[] = [];


 constructor(private firestore: Firestore) {
 const evacuation_centersCollection = collection(this.firestore, 'evacuation_centers');
 collectionData(evacuation_centersCollection, { idField: 'id' })
 .subscribe(data => {
 this.evacuation_centers = data; // Assign to array so Angular detects changes
 });
 }
 add() {
 const centerName = this.centerName();
 const barangay = this.barangay();
 const capacity = this.capacity();
 const currentP = this.currentP();
 const status = this.status();


 if (centerName && barangay && capacity && currentP && status) {
  const evacuation_centersCollection = collection(this.firestore, 'evacuation_centers');
 addDoc(evacuation_centersCollection, { centerName, barangay, capacity, currentP, status });
 this.centerName.set('');
 this.barangay.set('');
 this.capacity.set('');
 this.currentP.set('');
 this.status.set('');
 }
 }
 delete(id: string) {
 const evacuation_centersCollectionDoc = doc(this.firestore, `evacuation_centers/${id}`);
 deleteDoc(evacuation_centersCollectionDoc);
 }
 update(id: string, newCenterName: string, newBarangay: string, newCapacity: string, newCurrentP: string,
 newStatus: string) {
 const evacuation_centersCollectionDoc = doc(this.firestore, `evacuation_centers/${id}`);
 updateDoc(evacuation_centersCollectionDoc, { centerName: newCenterName, barangay: newBarangay, capacity:
 newCapacity, currentP: newCurrentP, status: newStatus });
 }
 }
