import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  serverTimestamp,
  type DocumentData,
  type QueryConstraint,
  type Unsubscribe,
  type DocumentSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';

export class FirestoreService {
  /**
   * Get a document by ID
   */
  async getDocument<T = DocumentData>(
    collectionName: string,
    docId: string
  ): Promise<T | null> {
    const docRef = doc(db, collectionName, docId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as T;
    }
    
    return null;
  }

  /**
   * Get multiple documents with query constraints
   */
  async getDocuments<T = DocumentData>(
    collectionName: string,
    constraints: QueryConstraint[] = []
  ): Promise<T[]> {
    const collectionRef = collection(db, collectionName);
    const q = query(collectionRef, ...constraints);
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as T[];
  }

  /**
   * Create or set a document
   */
  async setDocument<T = DocumentData>(
    collectionName: string,
    docId: string,
    data: Partial<T>,
    merge = false
  ): Promise<void> {
    const docRef = doc(db, collectionName, docId);
    await setDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
    }, { merge });
  }

  /**
   * Create a new document with auto-generated ID
   */
  async createDocument<T = DocumentData>(
    collectionName: string,
    data: Partial<T>
  ): Promise<string> {
    const collectionRef = collection(db, collectionName);
    const docRef = doc(collectionRef);
    
    await setDoc(docRef, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    
    return docRef.id;
  }

  /**
   * Update a document
   */
  async updateDocument<T = DocumentData>(
    collectionName: string,
    docId: string,
    data: Partial<T>
  ): Promise<void> {
    const docRef = doc(db, collectionName, docId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
  }

  /**
   * Delete a document
   */
  async deleteDocument(collectionName: string, docId: string): Promise<void> {
    const docRef = doc(db, collectionName, docId);
    await deleteDoc(docRef);
  }

  /**
   * Listen to document changes in real-time
   */
  subscribeToDocument<T = DocumentData>(
    collectionName: string,
    docId: string,
    callback: (data: T | null) => void
  ): Unsubscribe {
    const docRef = doc(db, collectionName, docId);
    
    return onSnapshot(docRef, (doc: DocumentSnapshot) => {
      if (doc.exists()) {
        callback({ id: doc.id, ...doc.data() } as T);
      } else {
        callback(null);
      }
    });
  }

  /**
   * Listen to collection changes in real-time
   */
  subscribeToCollection<T = DocumentData>(
    collectionName: string,
    constraints: QueryConstraint[] = [],
    callback: (data: T[]) => void
  ): Unsubscribe {
    const collectionRef = collection(db, collectionName);
    const q = query(collectionRef, ...constraints);
    
    return onSnapshot(q, (querySnapshot) => {
      const documents = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as T[];
      
      callback(documents);
    });
  }

  /**
   * Query helper - creates where constraint
   */
  where(field: string, operator: any, value: any): QueryConstraint {
    return where(field, operator, value);
  }

  /**
   * Query helper - creates orderBy constraint
   */
  orderBy(field: string, direction: 'asc' | 'desc' = 'asc'): QueryConstraint {
    return orderBy(field, direction);
  }

  /**
   * Query helper - creates limit constraint
   */
  limit(count: number): QueryConstraint {
    return limit(count);
  }

  /**
   * Query helper - creates startAfter constraint for pagination
   */
  startAfter(doc: DocumentSnapshot): QueryConstraint {
    return startAfter(doc);
  }
}

export default new FirestoreService();

