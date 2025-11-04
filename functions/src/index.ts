import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

// Initialize Firebase Admin
admin.initializeApp();

// Export Firestore and Auth for use in other functions
export const db = admin.firestore();
export const auth = admin.auth();
export const storage = admin.storage();

/**
 * Example HTTP Function
 * Call: POST https://your-region-your-project.cloudfunctions.net/helloWorld
 */
export const helloWorld = functions.https.onRequest((request, response) => {
  functions.logger.info('Hello logs!', { structuredData: true });
  response.json({ message: 'Hello from Firebase!' });
});

/**
 * Example Firestore Trigger
 * Triggers when a user document is created
 */
export const onUserCreated = functions.firestore
  .document('users/{userId}')
  .onCreate(async (snap, context) => {
    const userData = snap.data();
    const userId = context.params.userId;
    
    functions.logger.info(`New user created: ${userId}`, userData);
    
    // Add any post-user-creation logic here
    // e.g., send welcome email, initialize user data, etc.
    
    return null;
  });

/**
 * Example Auth Trigger
 * Triggers when a new user signs up
 */
export const onUserSignUp = functions.auth.user().onCreate(async (user) => {
  functions.logger.info('New user signed up:', user.uid);
  
  // Create user document in Firestore
  await db.collection('users').doc(user.uid).set({
    email: user.email,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  
  return null;
});

/**
 * Example Callable Function
 * Call from client: const result = await functions.httpsCallable('getUserData')({ userId: '123' })
 */
export const getUserData = functions.https.onCall(async (data, context) => {
  // Check authentication
  if (!context.auth) {
    throw new functions.https.HttpsError(
      'unauthenticated',
      'User must be authenticated to call this function.'
    );
  }
  
  const userId = data.userId || context.auth.uid;
  
  try {
    const userDoc = await db.collection('users').doc(userId).get();
    
    if (!userDoc.exists) {
      throw new functions.https.HttpsError('not-found', 'User not found');
    }
    
    return { user: userDoc.data() };
  } catch (error) {
    functions.logger.error('Error getting user data:', error);
    throw new functions.https.HttpsError('internal', 'Failed to get user data');
  }
});

