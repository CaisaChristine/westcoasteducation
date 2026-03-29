export const courses = [
 {
      "number": 1,
      "title": "Javascript",
      "imageUrl": "https://res.cloudinary.com/dqlwbsd81/image/upload/v1773569807/samples/animals/reindeer.jpg",
      "teacher": "Michael",
      "duration": "16 veckor",
      "start": "2026-03-30",
      "examination": "2026-07-17",
      "location": "Distans",
      "price": "6000 kr",
      "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam suscipit augue quis nibh dictum, vitae ullamcorper ipsum tincidunt."
    },
    {
      "number": 2,
      "title": "HTML",
      "imageUrl": "https://res.cloudinary.com/dqlwbsd81/image/upload/v1773569810/samples/animals/three-dogs.jpg",
      "teacher": "Liza",
      "duration": "4 veckor",
      "start": "2026-03-30",
      "examination": "2026-04-24",
      "location": "Distans",
      "price": "1000 kr",
      "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam suscipit augue quis nibh dictum, vitae ullamcorper ipsum tincidunt."
    },
    {
      "number": 3,
      "title": "CSS",
      "imageUrl": "https://res.cloudinary.com/dqlwbsd81/image/upload/v1773569812/samples/animals/kitten-playing.gif",
      "teacher": "Ester",
      "duration": "5 veckor",
      "start": "2026-03-30",
      "examination": "2026-05-01",
      "location": "Distans",
      "price": "2000 kr",
      "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam suscipit augue quis nibh dictum, vitae ullamcorper ipsum tincidunt."
    },
    {
      "number": 4,
      "title": "Agila metoder",
      "imageUrl": "https://res.cloudinary.com/dqlwbsd81/image/upload/v1773569807/samples/sheep.jpg",
      "teacher": "Urban",
      "duration": "10 veckor",
      "start": "2026-03-30",
      "examination": "2026-06-05",
      "location": "Distans",
      "price": "3000 kr",
      "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam suscipit augue quis nibh dictum, vitae ullamcorper ipsum tincidunt."
    },
    {
      "number": 5,
      "title": "Frontend",
      "imageUrl": "https://res.cloudinary.com/dqlwbsd81/image/upload/v1773569808/samples/landscapes/girl-urban-view.jpg",
      "teacher": "Pernilla",
      "duration": "18 veckor",
      "start": "2026-03-30",
      "examination": "2026-07-31",
      "location": "Klassrum",
      "price": "4000 kr",
      "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam suscipit augue quis nibh dictum, vitae ullamcorper ipsum tincidunt."
    },
    {
      "number": 6,
      "title": "Backend",
      "imageUrl": "https://res.cloudinary.com/dqlwbsd81/image/upload/v1773569810/samples/people/bicycle.jpg",
      "teacher": "Anders",
      "duration": "20 veckor",
      "start": "2026-03-30",
      "examination": "2026-08-14",
      "location": "Klassrum",
      "price": "5000 kr",
      "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam suscipit augue quis nibh dictum, vitae ullamcorper ipsum tincidunt."
    }
]

export const getCourse = (id) => {
    const course = courses.find((course) => course.id === +id);
    return course === undefined ? null : course;
}

export const listAllCourses = () => {
    return courses;
}