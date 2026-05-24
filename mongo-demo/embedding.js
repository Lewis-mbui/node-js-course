const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost/playground')
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

const authorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  bio: String,
  website: String
});

const Author = mongoose.model('Author', authorSchema);

const Course = mongoose.model('Course', new mongoose.Schema({
  name: String,
  author: {
    type: authorSchema,
    required: true
  }
}));

async function createCourse(name, author) {
  const course = new Course({
    name, 
    author
  }); 
  
  const result = await course.save();
  console.log(result);
}

async function listCourses() { 
  const courses = await Course.find();
  console.log(courses);
}

// UPDATING A SUBDOCUMENT
async function updateAuthor(courseId) {
  const course = await Course.findById(courseId);
  course.author.name = 'Mosh Hamedani';
  course.save();
}

// UPDATING A SUBDOCUMENT DIRECTLY IN DB
async function updateAuthor(courseId) {
  const course = await Course.updateOne({_id: courseId}, {
    $set: {
      'author.name': 'John Smith'
    }
  });
}

// REMOVING A SUBDOCUMENT
async function updateAuthor(courseId) {
  const course = await Course.updateOne({_id: courseId}, {
    $unset: {
      'author': ''
    }
  });
}

updateAuthor('6a11fdf585b23ae0b9f140cd');
// listCourses();
