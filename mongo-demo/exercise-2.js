// load mongoose
const mongoose = require('mongoose');

// connect to new DB
mongoose.connect('mongodb://127.0.0.1/mongo-exercises')
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error('Could not connect', err))

// create courses schema
const courseSchema = new mongoose.Schema({
  name: String,
  author: String,
  price: Number,
  isPublished: Boolean,
  tags: [String],
  date: {type: Date, default: Date.now}
});

// create a model
const Course = mongoose.model('Course', courseSchema)

// write the query
// async function getCourses() {
//   return await Course.find({isPublished: true, tags: {$in: ['backend', 'frontend']}})
//     .sort('-price')
//     .select('name author price');
// }

async function getCourses() {
  return await Course
    .find({isPublished: true})
    .or([{tags: 'frontend'}, {tags: 'backend'}])
    .sort('-price')
    .select('name author price');
}

async function run() {
  const courses = await getCourses();
  console.log(courses);
}

run();
