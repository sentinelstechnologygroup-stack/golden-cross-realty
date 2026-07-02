const STORAGE_KEYS = {
  contacts: "gcr_contact_submissions",
  evaluations: "gcr_home_evaluation_requests",
};

const canUseStorage = () => typeof window !== "undefined" && window.localStorage;

const readList = (key) => {
  if (!canUseStorage()) return [];

  try {
    return JSON.parse(window.localStorage.getItem(key) || "[]");
  } catch (error) {
    console.warn("Could not read saved submissions", error);
    return [];
  }
};

const writeList = (key, list) => {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(list));
};

const saveRecord = async (key, payload) => {
  const record = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    created_at: new Date().toISOString(),
    ...payload,
  };

  const records = readList(key);
  records.push(record);
  writeList(key, records);
  return record;
};

export const saveContactSubmission = (payload) => saveRecord(STORAGE_KEYS.contacts, payload);

export const saveHomeEvaluation = (payload) => saveRecord(STORAGE_KEYS.evaluations, payload);

export const getSavedSubmissions = () => ({
  contacts: readList(STORAGE_KEYS.contacts),
  evaluations: readList(STORAGE_KEYS.evaluations),
});
