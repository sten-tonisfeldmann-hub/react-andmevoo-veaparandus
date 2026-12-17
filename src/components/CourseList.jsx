import CourseCard from "./CourseCard";

export default function CourseList({ courses }) {
  if (courses.length === 0) return <p className="empty">Ühtegi sobivat kursust ei leitud.</p>;

  return <div className="course-grid">{courses.map(course =>
    <CourseCard key={course.id} id={course.id} name={course.title}
      category={course.category} length={course.duration} level={course.level} />
  )}</div>;
}