// Connects the site to Firebase (Google sign-in + Firestore) when firebase-config.js has a config.
// Exposes window.cloud with the same methods as the LOCAL backend in index.html,
// and fires a "cloud" event on window whenever the signed-in user changes.
import { firebaseConfig } from '../firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/11.0.2/';

async function start() {
  if (!firebaseConfig) return;
  const [{ initializeApp }, A, F] = await Promise.all([
    import(SDK + 'firebase-app.js'),
    import(SDK + 'firebase-auth.js'),
    import(SDK + 'firebase-firestore.js'),
  ]);
  const app = initializeApp(firebaseConfig);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const lists = F.collection(db, 'lists');
  const withId = d => ({ id: d.id, ...d.data() });

  const api = {
    mode: 'cloud',
    user: null,
    signIn: () => A.signInWithPopup(auth, new A.GoogleAuthProvider()),
    signOut: () => A.signOut(auth),
    async mine() {
      if (!api.user) return [];
      const s = await F.getDocs(F.query(lists, F.where('owner', '==', api.user.uid)));
      return s.docs.map(withId);
    },
    async shared() {
      const s = await F.getDocs(F.query(lists, F.where('shared', '==', true), F.limit(300)));
      return s.docs.map(withId);
    },
    async get(id) {
      const d = await F.getDoc(F.doc(db, 'lists', id));
      return d.exists() ? withId(d) : null;
    },
    async save(l) {
      if (!api.user) throw new Error('not signed in');
      const data = {
        owner: api.user.uid,
        type: l.type,
        title: String(l.title).slice(0, 80),
        grade: l.grade,
        words: l.words,
        shared: !!l.shared,
        updatedAt: F.serverTimestamp(),
      };
      if (l.id) {
        await F.updateDoc(F.doc(db, 'lists', l.id), data);
        return l.id;
      }
      data.createdAt = F.serverTimestamp();
      return (await F.addDoc(lists, data)).id;
    },
    remove: id => F.deleteDoc(F.doc(db, 'lists', id)),
  };

  window.cloud = api;
  A.onAuthStateChanged(auth, u => {
    api.user = u ? { uid: u.uid, name: u.displayName || '', photo: u.photoURL || '' } : null;
    dispatchEvent(new Event('cloud'));
  });
}

start().catch(e => console.error('Firebase failed to start', e));
