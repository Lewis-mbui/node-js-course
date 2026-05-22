const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1/playground')
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

const courseSchema =  new mongoose.Schema({
  name: {
    type: String, 
    required: true,
    minLength: 5,
    maxLength: 255,
  },
  category: {
    type: String,
    required: true,
    enum: ['web', 'mobile', 'network']
  },
  author: String,
  tags: {
    type: Array,
    validate: {
      validator: async function(v) {
        await new Promise(resolve => setTimeout(resolve, 4000))
        return !!(v && v.length > 0);
      },
      message: 'A course should have at least one tag.'
    }
  },
  date: {type: Date, default: Date.now },
  isPublished: Boolean,
  price: {
    type: Number,
    required: function() {
      return this.isPublished;
    },
    min: 10,
    max: 200
  }
})

const Course = mongoose.model('Course', courseSchema);

async function createCourse() {
  const course = new Course({
    name: 'Angular Course',
    category: '-',
    author: 'Mosh',
    tags: null,
    isPublished: true,
    price: 15
  });

  try {
    const result = await course.save()
    console.log(result);
  }
  catch (ex) {
    for (field in ex.errors) {
      console.log(ex.errors[field].kind);
    }
  }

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
  // Apporoach 2: Update first
  // Update directly
  // Optionally: get the updated document
  const result = await Course.findByIdAndUpdate(id, {
    $set: {
      author: 'Jackson',
      isPublished: false
    }
  }, {new: true});

  console.log(result);
}

async function removeCourse(id) {
  // const result = await Course.deleteOne({_id: id});
  const course = await Course.findByIdAndDelete(id);
  console.log(course);
}

createCourse();