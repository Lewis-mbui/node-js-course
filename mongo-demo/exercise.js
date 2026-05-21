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
async function getCourses() {
  return await Course.find({isPublished: true, tags: 'backend'})
    .sort({name: 1})
    .select({name: 1, author: 1});
}

async function run() {
  const courses = await getCourses();
  console.log(courses);
}

run();
