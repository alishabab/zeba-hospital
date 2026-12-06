import hospitalData from "@/data/hospital.json";

export const data = hospitalData;
export type Doctor = (typeof data.doctors)[number];
export type Department = (typeof data.departments)[number];
export type GalleryItem = (typeof data.gallery)[number];
export type HospitalDocument = {
  id: string;
  title: string;
  type: string;
  status: string;
  url: string | null;
};

export function assetPath(path: string) {
  return path.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}` : path;
}
