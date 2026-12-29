// Lazy-loaded optional Firebase Spark (Google Sign-In + Firestore) cloud sync.
// Guest mode stays 100% default and downloads ZERO Firebase bytes unless configured.

export type CloudUser = {
  uid: string;
  displayName: string;
  email: string;
};

type ProgressPayload = {
  name: string;
  saved: string[];
  grammar: number;
  grammar_passed_ids: string[];
  grammar_read: string[];
  pron_done: string[];
  ewb_streak: number;
  ewb_last_day: string;
  ewb_seen_cups: string[];
  ewb_interview_done: string[];
  ewb_test_history: { id?: string; [key: string]: unknown }[];
  updated_at: string;
};

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() ?? "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ?? "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() ?? "",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ?? "",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ?? "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() ?? "",
};

export const isCloudConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

let initPromise: Promise<{
  auth: import("firebase/auth").Auth;
  db: import("firebase/firestore").Firestore;
}> | null = null;

async function getFirebase() {
  if (!isCloudConfigured) throw new Error("Firebase is not configured");
  if (!initPromise) {
    initPromise = (async () => {
      const [{ initializeApp, getApps }, { getAuth }, { getFirestore }] = await Promise.all([
        import("firebase/app"),
        import("firebase/auth"),
        import("firebase/firestore"),
      ]);
      const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
      return { auth: getAuth(app), db: getFirestore(app) };
    })();
  }
  return initPromise;
}

function readJsonArray<T = string>(key: string): T[] {
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function readLocalProgress(): ProgressPayload {
  return {
    name: localStorage.getItem("name") ?? "",
    saved: readJsonArray<string>("saved"),
    grammar: Number(localStorage.getItem("grammar") ?? 0),
    grammar_passed_ids: readJsonArray<string>("grammar_passed_ids"),
    grammar_read: readJsonArray<string>("grammar_read"),
    pron_done: readJsonArray<string>("pron_done"),
    ewb_streak: Number(localStorage.getItem("ewb_streak") ?? 0),
    ewb_last_day: localStorage.getItem("ewb_last_day") ?? "",
    ewb_seen_cups: readJsonArray<string>("ewb_seen_cups"),
    ewb_interview_done: readJsonArray<string>("ewb_interview_done"),
    ewb_test_history: readJsonArray<{ id?: string; [key: string]: unknown }>("ewb_test_history"),
    updated_at: new Date().toISOString(),
  };
}

function mergeProgress(local: ProgressPayload, remote: Partial<ProgressPayload>): ProgressPayload {
  const unionStr = (a: string[] = [], b: string[] = []) => Array.from(new Set([...a, ...b]));
  const mergedPassedIds = unionStr(local.grammar_passed_ids, remote.grammar_passed_ids);
  const mergedGrammar = Math.max(local.grammar || 0, Number(remote.grammar ?? 0), mergedPassedIds.length);

  const histMap = new Map<string, { id?: string; [key: string]: unknown }>();
  for (const item of [...(local.ewb_test_history ?? []), ...(remote.ewb_test_history ?? [])]) {
    if (!item || typeof item !== "object") continue;
    const key = typeof item.id === "string" && item.id ? item.id : JSON.stringify(item);
    if (!histMap.has(key)) histMap.set(key, item);
  }
  const mergedHistory = Array.from(histMap.values())
    .sort((a, b) => String(b.id ?? "").localeCompare(String(a.id ?? "")))
    .slice(0, 50);

  const lastDay = [local.ewb_last_day, remote.ewb_last_day ?? ""].filter(Boolean).sort().pop() ?? "";

  return {
    name: local.name || remote.name || "",
    saved: unionStr(local.saved, remote.saved),
    grammar: mergedGrammar,
    grammar_passed_ids: mergedPassedIds,
    grammar_read: unionStr(local.grammar_read, remote.grammar_read),
    pron_done: unionStr(local.pron_done, remote.pron_done),
    ewb_streak: Math.max(local.ewb_streak || 0, Number(remote.ewb_streak ?? 0)),
    ewb_last_day: lastDay,
    ewb_seen_cups: unionStr(local.ewb_seen_cups, remote.ewb_seen_cups),
    ewb_interview_done: unionStr(local.ewb_interview_done, remote.ewb_interview_done),
    ewb_test_history: mergedHistory,
    updated_at: new Date().toISOString(),
  };
}

function writeLocalProgress(data: ProgressPayload) {
  if (data.name) localStorage.setItem("name", data.name);
  localStorage.setItem("saved", JSON.stringify(data.saved));
  localStorage.setItem("grammar", String(data.grammar));
  localStorage.setItem("grammar_passed_ids", JSON.stringify(data.grammar_passed_ids));
  localStorage.setItem("grammar_read", JSON.stringify(data.grammar_read));
  localStorage.setItem("pron_done", JSON.stringify(data.pron_done));
  localStorage.setItem("ewb_streak", String(data.ewb_streak));
  if (data.ewb_last_day) localStorage.setItem("ewb_last_day", data.ewb_last_day);
  localStorage.setItem("ewb_seen_cups", JSON.stringify(data.ewb_seen_cups));
  localStorage.setItem("ewb_interview_done", JSON.stringify(data.ewb_interview_done));
  localStorage.setItem("ewb_test_history", JSON.stringify(data.ewb_test_history));
}

export async function subscribeAuth(onChange: (user: CloudUser | null) => void): Promise<() => void> {
  if (!isCloudConfigured) {
    onChange(null);
    return () => {};
  }
  const [{ auth }, { onAuthStateChanged }] = await Promise.all([
    getFirebase(),
    import("firebase/auth"),
  ]);
  return onAuthStateChanged(auth, u => {
    if (!u) onChange(null);
    else {
      onChange({
        uid: u.uid,
        displayName: u.displayName || u.email?.split("@")[0] || "متعلم",
        email: u.email || "",
      });
    }
  });
}

export async function signInWithGoogle(): Promise<CloudUser> {
  const [{ auth }, { GoogleAuthProvider, signInWithPopup }] = await Promise.all([
    getFirebase(),
    import("firebase/auth"),
  ]);
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const result = await signInWithPopup(auth, provider);
  const u = result.user;
  return {
    uid: u.uid,
    displayName: u.displayName || u.email?.split("@")[0] || "متعلم",
    email: u.email || "",
  };
}

export async function signOutGoogle(): Promise<void> {
  const [{ auth }, { signOut }] = await Promise.all([
    getFirebase(),
    import("firebase/auth"),
  ]);
  await signOut(auth);
}

export async function syncProgressWithCloud(user: CloudUser): Promise<{ merged: ProgressPayload; pulledRemote: boolean }> {
  const [{ db }, { doc, getDoc, setDoc }] = await Promise.all([
    getFirebase(),
    import("firebase/firestore"),
  ]);
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  const local = readLocalProgress();
  const remote = snap.exists() ? (snap.data() as Partial<ProgressPayload>) : {};
  const merged = mergeProgress(local, {
    ...remote,
    name: remote.name || user.displayName,
  });
  writeLocalProgress(merged);
  await setDoc(ref, merged, { merge: false });
  return { merged, pulledRemote: snap.exists() };
}
