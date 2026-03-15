import { Component } from '@angular/core';

@Component({
  selector: 'app-course',
  imports: [],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class Course {
  courses=[
    {id:1,
     title:'Database Management with SQL',
     description:'Understand how databases work and learn SQL to store, retrieve, and manage data effectively',
     image:'db.png',
    },
    {id:2,
     title:'Software Development Fundamentals',
     description:'Learn software development concepts including debugging, version control, testing, and best coding practices.',
     image:'software.png',
    },
    {id:3,
     title:'Mobile App Development',
     description:'Learn how to create mobile applications for Android or iOS using modern development tools and frameworks.',
     image:'moblie.png',
    },
    {id:4,
     title:'Full Stack Web Development',
     description:'Learn both front-end and back-end development. Build complete web applications using modern tools and frameworks.',
     image:'fullstack.png',
    },
    {id:5,
     title:'Data Structures and Algorithms',
     description:'Understand essential data structures like arrays, stacks, queues, and linked lists along with algorithms used to solve complex problems efficiently.',
     image:'ds.png',
    },
    {id:6,
     title:'Java Programming',
     description:'Learn object-oriented programming concepts using Java. This course covers classes, objects, inheritance, and building simple applications.',
     image:'3.png',
    },
    {id:7,
     title:'Python Programming',
     description:'Master Python programming from fundamentals to advanced concepts such as functions, file handling, and basic data analysis.',
     image:'3.png',
    },
    {id:8,
     title:'Web Development with HTML, CSS, and JavaScript',
     description:'Build modern websites by learning the core technologies of the web. This course covers webpage structure, styling, and interactive features.',
     image:'3.png',
    
    }
  ]
}
