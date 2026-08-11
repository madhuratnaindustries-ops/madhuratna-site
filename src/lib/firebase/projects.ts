import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "./db";
import type {
  ProjectImageRecord,
  ProjectRecord,
  ProjectWithImages,
} from "./types";

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%25' height='100%25' fill='%23e2e8f0'/></svg>";

const projectsCol = collection(db, "projects");

function imagesCol(projectId: string) {
  return collection(db, "projects", projectId, "images");
}

async function attachImages(project: ProjectRecord): Promise<ProjectWithImages> {
  const images = await getProjectImages(project.id);
  const cover = images.find((img) => img.isCover) ?? images[0];
  return {
    ...project,
    coverImage: cover?.dataUrl ?? PLACEHOLDER_IMAGE,
    gallery: images.length ? images.map((img) => img.dataUrl) : [PLACEHOLDER_IMAGE],
  };
}

export async function getProjectSlugs(): Promise<string[]> {
  const snap = await getDocs(query(projectsCol, orderBy("createdAt", "desc")));
  return snap.docs.map((d) => (d.data() as ProjectRecord).slug);
}

export async function getProjects(): Promise<ProjectWithImages[]> {
  const snap = await getDocs(query(projectsCol, orderBy("createdAt", "desc")));
  const projects = snap.docs.map(
    (d) => ({ id: d.id, ...d.data() }) as ProjectRecord,
  );
  return Promise.all(projects.map(attachImages));
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectWithImages | null> {
  const snap = await getDocs(query(projectsCol, where("slug", "==", slug)));
  if (snap.empty) return null;
  const docSnap = snap.docs[0];
  const project = { id: docSnap.id, ...docSnap.data() } as ProjectRecord;
  return attachImages(project);
}

export async function getProjectById(
  id: string,
): Promise<ProjectRecord | null> {
  const snap = await getDoc(doc(db, "projects", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as ProjectRecord;
}

export async function isSlugTaken(
  slug: string,
  excludeId?: string,
): Promise<boolean> {
  const snap = await getDocs(query(projectsCol, where("slug", "==", slug)));
  return snap.docs.some((d) => d.id !== excludeId);
}

export type ProjectInput = {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  area: string;
  summary: string;
  description: string[];
  highlights: string[];
};

export async function createProject(input: ProjectInput): Promise<string> {
  const now = Date.now();
  const docRef = await addDoc(projectsCol, {
    ...input,
    createdAt: now,
    updatedAt: now,
  });
  return docRef.id;
}

export async function updateProject(
  id: string,
  input: ProjectInput,
): Promise<void> {
  await updateDoc(doc(db, "projects", id), {
    ...input,
    updatedAt: Date.now(),
  });
}

export async function deleteProject(id: string): Promise<void> {
  const images = await getDocs(imagesCol(id));
  const batch = writeBatch(db);
  images.docs.forEach((imageDoc) => batch.delete(imageDoc.ref));
  batch.delete(doc(db, "projects", id));
  await batch.commit();
}

export async function getProjectImages(
  projectId: string,
): Promise<ProjectImageRecord[]> {
  const snap = await getDocs(query(imagesCol(projectId), orderBy("order", "asc")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as ProjectImageRecord);
}

export async function addProjectImage(
  projectId: string,
  dataUrl: string,
): Promise<string> {
  const existing = await getProjectImages(projectId);
  const docRef = await addDoc(imagesCol(projectId), {
    dataUrl,
    isCover: existing.length === 0,
    order: existing.length,
    createdAt: Date.now(),
  });
  return docRef.id;
}

export async function deleteProjectImage(
  projectId: string,
  imageId: string,
): Promise<void> {
  const images = await getProjectImages(projectId);
  const removed = images.find((img) => img.id === imageId);
  await deleteDoc(doc(db, "projects", projectId, "images", imageId));

  if (removed?.isCover) {
    const remaining = images.filter((img) => img.id !== imageId);
    if (remaining.length) {
      await updateDoc(doc(db, "projects", projectId, "images", remaining[0].id), {
        isCover: true,
      });
    }
  }
}

export async function setCoverImage(
  projectId: string,
  imageId: string,
): Promise<void> {
  const images = await getProjectImages(projectId);
  const batch = writeBatch(db);
  images.forEach((img) => {
    batch.update(doc(db, "projects", projectId, "images", img.id), {
      isCover: img.id === imageId,
    });
  });
  await batch.commit();
}
