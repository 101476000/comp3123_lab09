export default function StudentCard({ name, id, program, email, labsDone }) {
  return (
    <section className="card">
      <h2>Student</h2>
      <ul className="info">
        <li><strong>Name:</strong> {name}</li>
        <li><strong>Student ID:</strong> {id}</li>
        <li><strong>Program:</strong> {program}</li>
        <li><strong>Email:</strong> {email}</li>
      </ul>
      <div className="badge">
        Labs completed: <span>{labsDone}</span>
      </div>
    </section>
  );
}
