const express = require('express');
const router = express.Router();

const courses = [
  {id: 1, name: 'course1'},
  {id: 2, name: 'course2'},
  {id: 3, name: 'course3'},
];

function validateCourse(course) {
  const schema = {
    name: Joi.string().min(3).required()
  }

  return Joi.validate(course, schema);
}

router.get('/', (req, res) => {
  res.send(courses);
})

router.post('/', (req, res) => {
  const { error } = validateCourse(req.body)
  if (error) return res.status(400).send(error.details[0].message);

  const course = {
    id: courses.length + 1,
    name: req.body.name
  };
  courses.push(course);
  res.send(course);
})

router.put('/:id', (req, res) => {
  // Look up the course
  // If doesn't exist, return 404
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).send('The course with the given ID was not found');

  // Otherwise, validate
  // If invalid, return 400 -> Bad REQUEST
  const { error } = validateCourse(req.body)
  if (error) return res.status(400).send(error.details[0].message);

  // Update the course
  // Return the updated course to the client
  course.name = req.body.name;
  res.send(course);
})

router.delete('/:id', (req, res) => {
  // Look up the course
  // If doesn't exist, return 404
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).send('The course with the given ID was not found');

  // Otherwise delete
  const index = courses.indexOf(course);
  course.splice(index, 1);

  // Return the deleted course
  res.send(course);
})

// /api/courses/1
router.get('/:id', (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).send('The course with the given ID was not found');
  res.send(course);
})

module.exports = router;