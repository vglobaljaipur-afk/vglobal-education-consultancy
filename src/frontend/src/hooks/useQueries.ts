import { useMutation, useQuery } from "@tanstack/react-query";

// Local type definitions (backend interface is minimal; data is frontend-managed)
export interface Testimonial {
  studentName: string;
  country: string;
  university: string;
  text: string;
  rating: bigint;
}
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
}
export interface Event {
  title: string;
  date: bigint;
  location: string;
  description: string;
}
export interface Enquiry {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function useTestimonials() {
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => [],
  });
}

export function useBlogPosts() {
  return useQuery<BlogPost[]>({
    queryKey: ["blogPosts"],
    queryFn: async () => [],
  });
}

export function useEvents() {
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => [],
  });
}

export function useSubmitEnquiry() {
  return useMutation({
    mutationFn: async (_input: Enquiry) => {
      // Backend method not yet available; log locally
      return Promise.resolve();
    },
  });
}
