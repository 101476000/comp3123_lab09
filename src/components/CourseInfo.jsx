export default function CourseInfo({ course, lab, topics = [] }) {
  return (
    <section className="card">
      <h2>Course</h2>
      <p><strong>{course}</strong></p>
      <p>Current Lab: <strong>{lab}</strong></p>

      <h3>Topics</h3>
      <ol className="topics">
        {topics.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ol>
    </section>
  );
}
