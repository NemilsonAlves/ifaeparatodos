import Image from "next/image";
import type { Course } from "@/lib/data/courses";
import type { CourseCategory } from "@/lib/data/courses";

export function CourseCard({
  course,
  categories,
  startLabel = "Iniciar Agora",
  altPrefix = "Curso",
}: {
  course: Course;
  categories: CourseCategory[];
  startLabel?: string;
  altPrefix?: string;
}) {
  const category = categories.find((c) => c.value === course.category);

  return (
    <a
      href={course.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-gold/15 bg-brown-dark/40 transition-all hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl hover:shadow-black/30"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={course.image}
          alt={`${altPrefix} ${course.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/90 to-transparent" />
        {course.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-charcoal">
            {course.badge}
          </span>
        )}
        {category && (
          <span className="absolute bottom-4 left-4 rounded-full border border-gold/40 bg-charcoal/70 px-3 py-1 text-xs text-gold backdrop-blur-sm">
            {category.label}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold leading-snug text-ivory transition-colors group-hover:text-gold">
          {course.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ivory/65">
          {course.description}
        </p>
        <span className="mt-4 text-sm font-semibold text-gold">
          {startLabel} →
        </span>
      </div>
    </a>
  );
}
