import hospitalData from "@/data/hospital.json";

export const data = hospitalData;
export type Doctor = {
  id: string;
  name: string;
  qualification: string;
  image: string;
  specialty?: string | null;
  experience?: string | null;
  languages?: string[];
  days?: string | null;
  time?: string | null;
  color?: string;
  featured?: boolean;
  sample?: boolean;
};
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
