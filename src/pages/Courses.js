import { useState } from "react";
import { courses } from "../data/courses";

const Courses = () => {
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="courses-page">
      <h1 className="courses-title">Explore Courses</h1>

      {/* Search bar under title - left aligned */}
      <input
        className="search-bar"
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="course-grid">
        {filteredCourses.map(course => (
          <div key={course.id} className="course-card">
            <img src={course.image} alt={course.title} className="course-img" />
            <h3>{course.title}</h3>
            <p>{course.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
