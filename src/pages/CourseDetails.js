import { useParams } from "react-router-dom";
import { courses } from "../data/courses";

const CourseDetails = () => {
  const { id } = useParams();
  const course = courses.find(c => c.id === id);

  if (!course) {
    return <h2 style={{ padding: "40px" }}>Course not found</h2>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
    </div>
  );
};

export default CourseDetails;
