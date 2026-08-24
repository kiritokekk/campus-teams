import {
  collection, doc, addDoc, updateDoc, deleteDoc, onSnapshot,
  query, where, orderBy, arrayUnion,
} from 'firebase/firestore'
import { db } from '../firebase'

// ---------- Projects ----------
export function listenAllProjects(cb) {
  const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
}

export function listenLeaderProjects(leaderId, cb) {
  const q = query(collection(db, 'projects'), where('leaderId', '==', leaderId))
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
}

export async function createProject(data) {
  return addDoc(collection(db, 'projects'), {
    ...data,
    members: [],
    createdAt: Date.now(),
  })
}

export async function updateProject(id, data) {
  return updateDoc(doc(db, 'projects', id), data)
}

export async function deleteProject(id) {
  return deleteDoc(doc(db, 'projects', id))
}

// ---------- Join requests ----------
export async function sendJoinRequest({ projectId, projectTitle, leaderId, studentId, studentName, message }) {
  await addDoc(collection(db, 'joinRequests'), {
    projectId, projectTitle, leaderId, studentId, studentName,
    message: message || '',
    status: 'pending',
    createdAt: Date.now(),
  })
  await addNotification({
    userId: leaderId,
    message: studentName + ' requested to join "' + projectTitle + '"',
  })
}

export function listenMyRequests(studentId, cb) {
  const q = query(collection(db, 'joinRequests'), where('studentId', '==', studentId))
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
}

export function listenRequestsForLeader(leaderId, cb) {
  const q = query(collection(db, 'joinRequests'), where('leaderId', '==', leaderId))
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
}

export async function respondToRequest(request, accept) {
  await updateDoc(doc(db, 'joinRequests', request.id), {
    status: accept ? 'accepted' : 'rejected',
  })
  if (accept) {
    await updateDoc(doc(db, 'projects', request.projectId), {
      members: arrayUnion(request.studentId),
    })
  }
  await addNotification({
    userId: request.studentId,
    message: 'Your request to join "' + request.projectTitle + '" was ' + (accept ? 'accepted' : 'declined'),
  })
}

// ---------- Notifications ----------
export async function addNotification({ userId, message }) {
  return addDoc(collection(db, 'notifications'), {
    userId, message, read: false, createdAt: Date.now(),
  })
}

export function listenNotifications(userId, cb) {
  const q = query(
    collection(db, 'notifications'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  )
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
}

export async function markNotificationRead(id) {
  return updateDoc(doc(db, 'notifications', id), { read: true })
}
