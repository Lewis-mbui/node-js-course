// Trade off between query performance vs. consistency

// Using references (Normalization) -> CONSISTENCY
let author = {
  id: 'id',
  name: 'Mosh Hamedani'
}

let course = {
  author: 'id'
}

// Using Embedded Documents (Denormalization) -> PERFORMANCE
let course = {
  author: {
    id: 'id',
    name: 'Mosh Hamedani'
  }
}

// Hybrid
let author = {
  name: 'Mosh'
  //  50 other properties
}

let course = {
  author: {
    // We just want 2
    id: 'id',
    name: 'Mosh'
  }
}