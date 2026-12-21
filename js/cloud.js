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

  // Child profiles: users/{uid}/profiles/{profileId} = {name, color, stars, best:{game:1-3}, known:[en words]}
  const pdoc = id => F.doc(db, 'users', api.user.uid, 'profiles', id);
  const need = () => { if (!api.user) throw new Error('not signed in'); };
  api.profiles = {
    async list() {
      need();
      const s = await F.getDocs(F.collection(db, 'users', api.user.uid, 'profiles'));
      return s.docs.map(withId).sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
    },
    create: p => (need(), F.setDoc(pdoc(p.id), {
      name: p.name, color: p.color, stars: p.stars | 0, best: p.best || {}, known: (p.known || []).slice(0, 2000),
      createdAt: F.serverTimestamp(),
    })),
    update: (id, patch) => (need(), F.updateDoc(pdoc(id), patch)),
    remove: id => (need(), F.deleteDoc(pdoc(id))),
    addStars: (id, n) => (need(), F.updateDoc(pdoc(id), { stars: F.increment(n) })),
    best: (id, game, v) => (need(), F.updateDoc(pdoc(id), new F.FieldPath('best', game), v)),
    known: (id, en, on) => (need(), F.updateDoc(pdoc(id), { known: on ? F.arrayUnion(en) : F.arrayRemove(en) })),
  };

  // Site settings (everyone reads, admins write) and admin tools.
  // An admin is a user that has a document at admins/{uid}; it is created by hand in the Firebase console.
  const site = F.doc(db, 'config', 'site');
  api.site = async () => { const d = await F.getDoc(site); return d.exists() ? d.data() : {}; };
  api.report = (l, reason) => (need(), F.addDoc(F.collection(db, 'reports'), {
    listId: l.id, title: String(l.title).slice(0, 80), owner: l.owner || '', reason: String(reason).slice(0, 300),
    by: api.user.uid, createdAt: F.serverTimestamp(),
  }));
  api.admin = {
    async check() {
      if (!api.user) return false;
      try { return (await F.getDoc(F.doc(db, 'admins', api.user.uid))).exists(); } catch (e) { return false; }
    },
    setSite: patch => F.setDoc(site, { ...patch, updatedAt: F.serverTimestamp() }, { merge: true }),
    async reports() {
      const s = await F.getDocs(F.query(F.collection(db, 'reports'), F.orderBy('createdAt', 'desc'), F.limit(200)));
      return s.docs.map(withId);
    },
    dismiss: id => F.deleteDoc(F.doc(db, 'reports', id)),
    moderate: (id, patch) => F.updateDoc(F.doc(db, 'lists', id), patch),
    remove: id => F.deleteDoc(F.doc(db, 'lists', id)),
    async blocked() {
      const s = await F.getDocs(F.collection(db, 'blocked'));
      return s.docs.map(withId);
    },
    async block(uid, note) {
      await F.setDoc(F.doc(db, 'blocked', uid), { note: String(note || '').slice(0, 120), at: F.serverTimestamp() });
      const s = await F.getDocs(F.query(lists, F.where('owner', '==', uid), F.where('shared', '==', true)));
      await Promise.all(s.docs.map(d => F.updateDoc(d.ref, { shared: false, featured: false })));
      return s.size;
    },
    unblock: uid => F.deleteDoc(F.doc(db, 'blocked', uid)),
  };

  window.cloud = api;
  A.onAuthStateChanged(auth, u => {
    api.user = u ? { uid: u.uid, name: u.displayName || '', photo: u.photoURL || '' } : null;
    dispatchEvent(new Event('cloud'));
  });
}

start().catch(e => console.error('Firebase failed to start', e));
