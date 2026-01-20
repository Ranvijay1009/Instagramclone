import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { initializeFirebase } from '.';

const { app } = initializeFirebase();
const auth = getAuth(app);
const firestore = getFirestore(app);

export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  await updateProfile(user, { displayName });

  // Create user profile in Firestore
  const userRef = doc(firestore, 'users', user.uid);
  await setDoc(userRef, {
    uid: user.uid,
    email: user.email,
    username: displayName,
    name: displayName,
    avatar: user.photoURL || `https://picsum.photos/seed/${displayName}/100/100`,
  });

  return user;
};

export const signInWithEmail = async (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // Create or update user profile in Firestore
    const userRef = doc(firestore, 'users', user.uid);
    await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        username: user.displayName,
        name: user.displayName,
        avatar: user.photoURL,
    }, { merge: true });

    return result;
};

export const logout = async () => {
  return signOut(auth);
};
