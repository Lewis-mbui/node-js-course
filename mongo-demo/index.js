const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1/playground')
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

const courseSchema =  new mongoose.Schema({
  name: String,
  author: String,
  tags: [String],
  date: {type: Date, default: Date.now },
  isPublished: Boolean
})

const Course = mongoose.model('Course', courseSchema);

async function createCourse() {
  const course = new Course({
    name: 'Angular Course',
    author: 'Mosh',
    tags: ['angular', 'frontend'],
    isPublished: true
  });

  const result = await course.save()
  console.log(result);
}

async function getCourses() {
  // /api/courses?pageNumber=2&pageSize=10
  const pageNumber = 2;
  const pageSize = 10;

  const courses = await Course
    .find({author: 'Mosh', isPublished: true})
    .skip((pageNumber - 1) * pageSize)
    .limit(pageSize)
    .sort({name: 1})
    .countDocuments();

  console.log(courses);
}

async function updateCourse(id) {
  // Approach 1: Query first
  // findById()
  // Modify its properties
  // save()
  const course = await Course.findById(id);

  if (!course) return;
  course.isPublised = true;
  course.author = 'Another Author';
  // course.set({
  //   isPublished: true,
  //   author: 'Another Author'
  // });
 const result = await course.save();
 console.log(result);

  // Apporoach 2: Update first
  // Update directly
  // Optionally: get the updated document

}

updateCourse('6a0da9e9c661743513f2e709');