import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, Timestamp } from 'firebase/firestore';
import { db } from '../config/firebase';

export interface QuoteRequestData {
  customerName: string;
  phone: string;
  whatsapp: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount?: string;
  selectedServices: Array<{ id?: string; name: string; price: number }>;
  totalAmount: number;
  additionalRequirements?: string;
  status?: string;
}

export interface QuoteRequest extends QuoteRequestData {
  id: string;
  createdAt: Timestamp;
}

export interface ContactMessageData {
  name: string;
  email?: string;
  phone: string;
  eventDate?: string;
  eventType?: string;
  subject?: string;
  message: string;
}

export interface ContactMessage extends ContactMessageData {
  id: string;
  createdAt: Timestamp;
}

export interface DesignEnquiryData {
  name: string;
  email?: string;
  phone: string;
  companyName?: string;
  projectType?: string;
  service?: string;
  budget?: string;
  description?: string;
  message?: string;
}

export interface DesignEnquiry extends DesignEnquiryData {
  id: string;
  createdAt: Timestamp;
}

// Add quote request
export async function addQuoteRequest(data: QuoteRequestData): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'quoteRequests'), {
      ...data,
      status: data.status || 'New',
      createdAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Failed to save quote request:', error);
    throw new Error('Unable to submit quote. Please check your network connection or try again.');
  }
}

// Get all quote requests
export async function getQuoteRequests(): Promise<QuoteRequest[]> {
  try {
    const q = query(collection(db, 'quoteRequests'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as QuoteRequest[];
  } catch (error) {
    console.error('Firebase error fetching quote requests:', error);
    throw new Error('Failed to fetch quote requests.');
  }
}

// Update quote request status
export async function updateQuoteStatus(id: string, status: string): Promise<void> {
  try {
    const quoteRef = doc(db, 'quoteRequests', id);
    await updateDoc(quoteRef, { status });
  } catch (error) {
    console.error('Firebase error updating status:', error);
    throw new Error('Failed to update quote status.');
  }
}

// Delete quote request
export async function deleteQuoteRequest(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'quoteRequests', id));
  } catch (error) {
    console.error('Firebase error deleting quote request:', error);
    throw new Error('Failed to delete quote request.');
  }
}

// Add contact message
export async function addContactMessage(data: ContactMessageData): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'contactMessages'), {
      ...data,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Failed to save contact message:', error);
    throw new Error('Unable to send message. Please try again.');
  }
}

// Get all contact messages
export async function getContactMessages(): Promise<ContactMessage[]> {
  try {
    const q = query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as ContactMessage[];
  } catch (error) {
    console.error('Firebase error getting contact messages:', error);
    throw new Error('Failed to fetch contact messages.');
  }
}

// Delete contact message
export async function deleteContactMessage(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'contactMessages', id));
  } catch (error) {
    console.error('Firebase error deleting contact message:', error);
    throw new Error('Failed to delete contact message.');
  }
}

// Add design enquiry
export async function addDesignEnquiry(data: DesignEnquiryData): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'designEnquiries'), {
      ...data,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Failed to save design enquiry:', error);
    throw new Error('Unable to submit design enquiry. Please try again.');
  }
}

// Get all design enquiries
export async function getDesignEnquiries(): Promise<DesignEnquiry[]> {
  try {
    const q = query(collection(db, 'designEnquiries'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as DesignEnquiry[];
  } catch (error) {
    console.error('Firebase error getting design enquiries:', error);
    throw new Error('Failed to fetch design enquiries.');
  }
}

// Delete design enquiry
export async function deleteDesignEnquiry(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'designEnquiries', id));
  } catch (error) {
    console.error('Firebase error deleting design enquiry:', error);
    throw new Error('Failed to delete design enquiry.');
  }
}
