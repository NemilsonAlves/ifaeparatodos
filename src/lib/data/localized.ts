import { type Dictionary } from "@/i18n/request";
import { courses, type Course, type CourseCategory } from "./courses";
import { eventos, type Evento } from "./site-content";
import { type Orixa } from "./orixas";
import { oluwoTimeline, type TimelineEvent } from "./timeline";

const courseImages = new Map(
  courses.map((c) => [c.slug, c.image] as const)
);
const courseUrl = (slug: string) =>
  `https://ifaeparatodos.com.br/Cursos/${slug}`;

const eventImages = new Map(eventos.map((e) => [e.id, e.image] as const));

export const getCourses = (dict: Dictionary): Course[] =>
  dict.data.courses.map((c) => ({
    ...c,
    image: courseImages.get(c.slug) ?? "/images/cursos/segredos-babalawo.png",
    url: courseUrl(c.slug),
  })) as Course[];

export const getCourse = (dict: Dictionary, slug: string) =>
  getCourses(dict).find((c) => c.slug === slug);

export const getCourseCategories = (dict: Dictionary): CourseCategory[] =>
  dict.data.courseCategories as CourseCategory[];

export const getOrixas = (dict: Dictionary): Orixa[] => dict.data.orixas;

export const getOrixa = (dict: Dictionary, slug: string) =>
  dict.data.orixas.find((o) => o.slug === slug);

export const getTimeline = (dict: Dictionary): TimelineEvent[] =>
  dict.data.timeline;

export const getEventos = (dict: Dictionary): Evento[] =>
  dict.data.eventos.map((e) => ({
    ...e,
    image: eventImages.get(e.id) ?? "/images/cartaz-egungun.jpg",
    period: dict.eventos.followAgenda,
  }));

export const getEvento = (dict: Dictionary, id: string) =>
  getEventos(dict).find((e) => e.id === id);

export const getFaq = (dict: Dictionary) => dict.data.faq;

export const getOluwoTimeline = (dict: Dictionary): TimelineEvent[] =>
  dict.data.timeline;

export { oluwoTimeline };
export type { Course, Evento, Orixa, TimelineEvent };
