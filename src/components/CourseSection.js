
import React from "react";
import { View, Text } from "react-native";
import CourseCard from "./CourseCard";

const courses = [
  {
    id: "1",
    title: "CHAMP-III 2026-27",
  },
  {
    id: "2",
    title: "Prakhar Integrated-1 2027-28",
  },
  {
    id: "3",
    title: "CHAMP-III 2026-27",
  },
];

const CourseSection = ({ onEnroll }) => {
  return (
    <View className="mt-4">

      {courses.map(course => (
        <CourseCard
          key={course.id}
          course={course}
          onEnroll={onEnroll}
        />
      ))}

    </View>
  );
};

export default CourseSection;
