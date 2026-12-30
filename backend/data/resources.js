// All learning resources of PathGen.
// The app reads the resources from MongoDB. This file is only used to fill MongoDB.
// To add a new resource, copy one block, change its values and run: npm run seed
//
// topic    -> must be a topic name from learningPaths.js
// subtopic -> smaller part of the topic, used when the user asks for only one topic
// level    -> 'beginner', 'intermediate' or 'advanced'
// type     -> 'video', 'article', 'documentation' or 'course'
//
// Subtopics are written in the order in which they should be learned.

const resources = [

    // ---------- HTML ----------
    {
        topic: 'HTML',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'article',
        title: 'HTML: Creating the Content - MDN',
        description: 'Beginner guide that explains what HTML is and how to write the content of your first web page.',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content'
    },
    {
        topic: 'HTML',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'HTML Full Course - freeCodeCamp',
        description: 'Complete video course that teaches HTML from zero by building a website.',
        url: 'https://www.youtube.com/watch?v=pQN-pnXPaVg'
    },
    {
        topic: 'HTML',
        subtopic: 'Forms',
        level: 'beginner',
        type: 'documentation',
        title: 'Web Forms - MDN',
        description: 'Explains how to build forms with inputs, buttons and validation.',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms'
    },
    {
        topic: 'HTML',
        subtopic: 'Semantic HTML and accessibility',
        level: 'intermediate',
        type: 'course',
        title: 'Learn HTML - web.dev',
        description: 'Free course by Google on semantic HTML, accessibility and well structured pages.',
        url: 'https://web.dev/learn/html'
    },

    // ---------- CSS ----------
    {
        topic: 'CSS',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'MDN CSS Documentation',
        description: 'Complete CSS reference and guides by Mozilla.',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS'
    },
    {
        topic: 'CSS',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'CSS Full Course - freeCodeCamp',
        description: 'Long video course that covers CSS from the basics to page layouts.',
        url: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc'
    },
    {
        topic: 'CSS',
        subtopic: 'Flexbox',
        level: 'beginner',
        type: 'course',
        title: 'Flexbox Froggy',
        description: 'A small game that teaches CSS Flexbox by solving levels.',
        url: 'https://flexboxfroggy.com/'
    },
    {
        topic: 'CSS',
        subtopic: 'Grid',
        level: 'beginner',
        type: 'course',
        title: 'CSS Grid Garden',
        description: 'A small game that teaches CSS Grid by solving levels.',
        url: 'https://cssgridgarden.com/'
    },
    {
        topic: 'CSS',
        subtopic: 'Responsive design',
        level: 'intermediate',
        type: 'course',
        title: 'Learn Responsive Design - web.dev',
        description: 'Free course on making pages that work on mobile, tablet and desktop.',
        url: 'https://web.dev/learn/design'
    },

    // ---------- JavaScript ----------
    {
        topic: 'JavaScript',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'JavaScript Basics - freeCodeCamp',
        description: 'Video course that covers variables, functions, arrays and objects.',
        url: 'https://www.youtube.com/watch?v=PkZNo7MFNFg'
    },
    {
        topic: 'JavaScript',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'MDN JavaScript Guide',
        description: 'Official style guide to the JavaScript language, from basics to objects and modules.',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide'
    },
    {
        topic: 'JavaScript',
        subtopic: 'DOM and events',
        level: 'beginner',
        type: 'documentation',
        title: 'DOM Scripting - MDN',
        description: 'Shows how JavaScript can read and change a web page.',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting'
    },
    {
        topic: 'JavaScript',
        subtopic: 'Core concepts',
        level: 'intermediate',
        type: 'documentation',
        title: 'JavaScript.info - The Modern JavaScript Tutorial',
        description: 'Detailed tutorial that covers closures, classes, modules and much more.',
        url: 'https://javascript.info/'
    },
    {
        topic: 'JavaScript',
        subtopic: 'Async JavaScript',
        level: 'intermediate',
        type: 'video',
        title: 'Async JavaScript Crash Course - Traversy Media',
        description: 'Explains callbacks, promises and async/await with examples.',
        url: 'https://www.youtube.com/watch?v=PoRJizFvM7s'
    },
    {
        topic: 'JavaScript',
        subtopic: 'Async JavaScript',
        level: 'intermediate',
        type: 'documentation',
        title: 'Using the Fetch API - MDN',
        description: 'Shows how to send requests to a server and read the response.',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch'
    },

    // ---------- React ----------
    {
        topic: 'React',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'React Official Docs - Learn React',
        description: 'Official React tutorial that teaches components, props and state.',
        url: 'https://react.dev/learn'
    },
    {
        topic: 'React',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'React Course for Beginners - freeCodeCamp',
        description: 'Beginner video course that teaches React by building projects.',
        url: 'https://www.youtube.com/watch?v=bMknfKXIFA8'
    },
    {
        topic: 'React',
        subtopic: 'State',
        level: 'beginner',
        type: 'documentation',
        title: 'Managing State - React Docs',
        description: 'Explains how to structure and share state between components.',
        url: 'https://react.dev/learn/managing-state'
    },
    {
        topic: 'React',
        subtopic: 'Hooks and effects',
        level: 'intermediate',
        type: 'documentation',
        title: 'Synchronizing with Effects - React Docs',
        description: 'Explains useEffect and when you should use it.',
        url: 'https://react.dev/learn/synchronizing-with-effects'
    },
    {
        topic: 'React',
        subtopic: 'Hooks and effects',
        level: 'intermediate',
        type: 'documentation',
        title: 'Built-in React Hooks - React Docs',
        description: 'Reference for all the hooks that come with React.',
        url: 'https://react.dev/reference/react/hooks'
    },
    {
        topic: 'React',
        subtopic: 'Routing',
        level: 'intermediate',
        type: 'documentation',
        title: 'React Router Official Documentation',
        description: 'Official docs for adding multiple pages to a React app.',
        url: 'https://reactrouter.com/home'
    },

    // ---------- Node.js ----------
    {
        topic: 'Node.js',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'Node.js Tutorial for Beginners - Programming with Mosh',
        description: 'Beginner video that explains what Node.js is and how its modules work.',
        url: 'https://www.youtube.com/watch?v=TlB_eWDSMt4'
    },
    {
        topic: 'Node.js',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'Introduction to Node.js - Official Guide',
        description: 'Official beginner guide to running JavaScript outside the browser.',
        url: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs'
    },
    {
        topic: 'Node.js',
        subtopic: 'npm packages',
        level: 'beginner',
        type: 'documentation',
        title: 'An Introduction to npm - Node.js Guide',
        description: 'Explains how to install and manage packages with npm.',
        url: 'https://nodejs.org/en/learn/getting-started/an-introduction-to-the-npm-package-manager'
    },
    {
        topic: 'Node.js',
        subtopic: 'Event loop',
        level: 'intermediate',
        type: 'documentation',
        title: 'The Node.js Event Loop - Official Guide',
        description: 'Explains how Node.js handles many tasks at the same time.',
        url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick'
    },
    {
        topic: 'Node.js',
        subtopic: 'Reference',
        level: 'intermediate',
        type: 'documentation',
        title: 'Node.js Official Documentation',
        description: 'Complete reference for all built-in Node.js modules.',
        url: 'https://nodejs.org/en/docs'
    },

    // ---------- Express.js ----------
    {
        topic: 'Express.js',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'Express Getting Started - Official Guide',
        description: 'Official guide to install Express and create the first server.',
        url: 'https://expressjs.com/en/starter/installing.html'
    },
    {
        topic: 'Express.js',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'Express.js Crash Course - Traversy Media',
        description: 'Video that covers routes, middleware and building an API with Express.',
        url: 'https://www.youtube.com/watch?v=L72fhGm1tfE'
    },
    {
        topic: 'Express.js',
        subtopic: 'Routing',
        level: 'beginner',
        type: 'documentation',
        title: 'Express Routing - Official Guide',
        description: 'Explains how to create routes and read URL parameters.',
        url: 'https://expressjs.com/en/guide/routing.html'
    },
    {
        topic: 'Express.js',
        subtopic: 'Middleware',
        level: 'intermediate',
        type: 'documentation',
        title: 'Using Middleware - Express Guide',
        description: 'Explains what middleware is and how requests pass through it.',
        url: 'https://expressjs.com/en/guide/using-middleware.html'
    },
    {
        topic: 'Express.js',
        subtopic: 'Error handling',
        level: 'intermediate',
        type: 'documentation',
        title: 'Error Handling - Express Guide',
        description: 'Shows how to catch and return errors properly.',
        url: 'https://expressjs.com/en/guide/error-handling.html'
    },
    {
        topic: 'Express.js',
        subtopic: 'Complete project',
        level: 'intermediate',
        type: 'documentation',
        title: 'Express Web Framework - MDN',
        description: 'Step by step tutorial that builds a full library website with Express and MongoDB.',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs'
    },

    // ---------- MongoDB ----------
    {
        topic: 'MongoDB',
        subtopic: 'Introduction and setup',
        level: 'beginner',
        type: 'video',
        title: 'MongoDB Crash Course - Traversy Media',
        description: 'Video introduction to MongoDB, documents, collections and basic queries.',
        url: 'https://www.youtube.com/watch?v=-56x56UppqQ'
    },
    {
        topic: 'MongoDB',
        subtopic: 'Introduction and setup',
        level: 'beginner',
        type: 'documentation',
        title: 'MongoDB Atlas Documentation',
        description: 'Official guide to start using MongoDB in the cloud with Atlas.',
        url: 'https://www.mongodb.com/docs/atlas/getting-started/'
    },
    {
        topic: 'MongoDB',
        subtopic: 'CRUD operations',
        level: 'beginner',
        type: 'documentation',
        title: 'MongoDB CRUD Operations - Official Manual',
        description: 'Explains how to create, read, update and delete documents.',
        url: 'https://www.mongodb.com/docs/manual/crud/'
    },
    {
        topic: 'MongoDB',
        subtopic: 'CRUD operations',
        level: 'beginner',
        type: 'article',
        title: 'MongoDB Tutorial - W3Schools',
        description: 'Short lessons with examples for queries, updates and operators.',
        url: 'https://www.w3schools.com/mongodb/'
    },
    {
        topic: 'MongoDB',
        subtopic: 'Data modeling',
        level: 'intermediate',
        type: 'documentation',
        title: 'Data Modeling - MongoDB Manual',
        description: 'Explains how to design documents and when to embed or reference data.',
        url: 'https://www.mongodb.com/docs/manual/data-modeling/'
    },
    {
        topic: 'MongoDB',
        subtopic: 'Using MongoDB with Node.js',
        level: 'intermediate',
        type: 'documentation',
        title: 'Mongoose Official Documentation',
        description: 'Official guide to schemas, models and queries with Mongoose.',
        url: 'https://mongoosejs.com/docs/guide.html'
    },
    {
        topic: 'MongoDB',
        subtopic: 'Using MongoDB with Node.js',
        level: 'intermediate',
        type: 'video',
        title: 'Mongoose Crash Course - Web Dev Simplified',
        description: 'Video that explains schemas, validation and queries in Mongoose.',
        url: 'https://www.youtube.com/watch?v=DZBGEVgL2eE'
    },
    {
        topic: 'MongoDB',
        subtopic: 'Indexes',
        level: 'intermediate',
        type: 'documentation',
        title: 'Indexes - MongoDB Manual',
        description: 'Explains how indexes make queries faster.',
        url: 'https://www.mongodb.com/docs/manual/indexes/'
    },
    {
        topic: 'MongoDB',
        subtopic: 'Aggregation',
        level: 'advanced',
        type: 'documentation',
        title: 'Aggregation - MongoDB Manual',
        description: 'Explains how to group, filter and calculate data with pipelines.',
        url: 'https://www.mongodb.com/docs/manual/aggregation/'
    },
    {
        topic: 'MongoDB',
        subtopic: 'Reference',
        level: 'intermediate',
        type: 'documentation',
        title: 'MongoDB Official Documentation',
        description: 'Complete documentation for all MongoDB products.',
        url: 'https://www.mongodb.com/docs/'
    },

    // ---------- Authentication ----------
    {
        topic: 'Authentication',
        subtopic: 'JWT',
        level: 'intermediate',
        type: 'documentation',
        title: 'jwt.io Introduction',
        description: 'Explains what a JSON Web Token is and what is stored inside it.',
        url: 'https://jwt.io/introduction'
    },
    {
        topic: 'Authentication',
        subtopic: 'JWT',
        level: 'intermediate',
        type: 'video',
        title: 'JWT Authentication Tutorial - Web Dev Simplified',
        description: 'Shows how to protect Node.js routes with JWT.',
        url: 'https://www.youtube.com/watch?v=mbsmsi7l3r4'
    },
    {
        topic: 'Authentication',
        subtopic: 'Password security',
        level: 'intermediate',
        type: 'article',
        title: 'Password Storage Cheat Sheet - OWASP',
        description: 'Explains why passwords must be hashed and which methods are safe.',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html'
    },

    // ---------- Deployment ----------
    {
        topic: 'Deployment',
        subtopic: 'Git and GitHub',
        level: 'beginner',
        type: 'video',
        title: 'Git and GitHub for Beginners - freeCodeCamp',
        description: 'Crash course on saving code with Git and uploading it to GitHub.',
        url: 'https://www.youtube.com/watch?v=RGOj5yH7evk'
    },
    {
        topic: 'Deployment',
        subtopic: 'Deploying the app',
        level: 'intermediate',
        type: 'video',
        title: 'Deploy a Full Stack MERN App - Dave Gray',
        description: 'Shows how to put a complete MERN app online.',
        url: 'https://www.youtube.com/watch?v=l134cBAJCuc'
    },
    {
        topic: 'Deployment',
        subtopic: 'Deploying the app',
        level: 'intermediate',
        type: 'documentation',
        title: 'Deploying a Static Site - Vite Guide',
        description: 'Official guide to build and deploy a Vite frontend.',
        url: 'https://vite.dev/guide/static-deploy.html'
    },
    {
        topic: 'Deployment',
        subtopic: 'Deploying the app',
        level: 'intermediate',
        type: 'documentation',
        title: 'Deploy a Node Express App - Render Docs',
        description: 'Official guide to put an Express backend online with Render.',
        url: 'https://render.com/docs/deploy-node-express-app'
    },

    // ---------- Python ----------
    {
        topic: 'Python',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'Learn Python Full Course - freeCodeCamp',
        description: 'Complete beginner video course on Python.',
        url: 'https://www.youtube.com/watch?v=rfscVS0vtbw'
    },
    {
        topic: 'Python',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'The Python Tutorial - Official Docs',
        description: 'Official tutorial that covers the whole Python language.',
        url: 'https://docs.python.org/3/tutorial/'
    },
    {
        topic: 'Python',
        subtopic: 'Practice',
        level: 'beginner',
        type: 'course',
        title: 'Python - Kaggle Learn',
        description: 'Short free course with exercises that run in the browser.',
        url: 'https://www.kaggle.com/learn/python'
    },
    {
        topic: 'Python',
        subtopic: 'Practice',
        level: 'intermediate',
        type: 'article',
        title: 'Automate the Boring Stuff with Python',
        description: 'Free online book with practical Python projects.',
        url: 'https://automatetheboringstuff.com/'
    },

    // ---------- Statistics ----------
    {
        topic: 'Statistics',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'course',
        title: 'Statistics and Probability - Khan Academy',
        description: 'Free lessons on averages, spread, probability and distributions.',
        url: 'https://www.khanacademy.org/math/statistics-probability'
    },
    {
        topic: 'Statistics',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'Statistics Full University Course - freeCodeCamp',
        description: 'Long video course that covers the main ideas of statistics.',
        url: 'https://www.youtube.com/watch?v=xxpc-HPKN28'
    },
    {
        topic: 'Statistics',
        subtopic: 'Statistics with Python',
        level: 'intermediate',
        type: 'article',
        title: 'Think Stats - Allen Downey',
        description: 'Free online book that teaches statistics using Python.',
        url: 'https://allendowney.github.io/ThinkStats/'
    },

    // ---------- SQL ----------
    {
        topic: 'SQL',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'course',
        title: 'SQLBolt - Interactive SQL Lessons',
        description: 'Short SQL lessons with exercises in the browser.',
        url: 'https://sqlbolt.com/'
    },
    {
        topic: 'SQL',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'SQL Tutorial Full Course - freeCodeCamp',
        description: 'Beginner video course on databases and SQL queries.',
        url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY'
    },
    {
        topic: 'SQL',
        subtopic: 'Practice',
        level: 'intermediate',
        type: 'course',
        title: 'Advanced SQL - Kaggle Learn',
        description: 'Free course on joins, unions and analytic functions.',
        url: 'https://www.kaggle.com/learn/advanced-sql'
    },
    {
        topic: 'SQL',
        subtopic: 'Reference',
        level: 'intermediate',
        type: 'documentation',
        title: 'PostgreSQL Tutorial - Official Docs',
        description: 'Official tutorial for tables, joins, views and transactions.',
        url: 'https://www.postgresql.org/docs/current/tutorial.html'
    },

    // ---------- NumPy and Pandas ----------
    {
        topic: 'NumPy and Pandas',
        subtopic: 'NumPy',
        level: 'beginner',
        type: 'documentation',
        title: 'NumPy: The Absolute Basics for Beginners',
        description: 'Official beginner guide to NumPy arrays.',
        url: 'https://numpy.org/doc/stable/user/absolute_beginners.html'
    },
    {
        topic: 'NumPy and Pandas',
        subtopic: 'Pandas',
        level: 'beginner',
        type: 'documentation',
        title: 'Pandas Getting Started Tutorials',
        description: 'Official tutorials for reading, filtering and summarizing tables.',
        url: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html'
    },
    {
        topic: 'NumPy and Pandas',
        subtopic: 'Pandas',
        level: 'beginner',
        type: 'course',
        title: 'Pandas - Kaggle Learn',
        description: 'Free course with exercises on working with data tables.',
        url: 'https://www.kaggle.com/learn/pandas'
    },
    {
        topic: 'NumPy and Pandas',
        subtopic: 'Pandas',
        level: 'beginner',
        type: 'video',
        title: 'Python Pandas Tutorial - Keith Galli',
        description: 'Video that teaches Pandas using a real dataset.',
        url: 'https://www.youtube.com/watch?v=vmEHCJofslg'
    },
    {
        topic: 'NumPy and Pandas',
        subtopic: 'Data cleaning',
        level: 'intermediate',
        type: 'course',
        title: 'Data Cleaning - Kaggle Learn',
        description: 'Free course on missing values, dates and inconsistent data.',
        url: 'https://www.kaggle.com/learn/data-cleaning'
    },

    // ---------- Data Visualization ----------
    {
        topic: 'Data Visualization',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'course',
        title: 'Data Visualization - Kaggle Learn',
        description: 'Free course on making charts with Seaborn.',
        url: 'https://www.kaggle.com/learn/data-visualization'
    },
    {
        topic: 'Data Visualization',
        subtopic: 'Matplotlib',
        level: 'beginner',
        type: 'documentation',
        title: 'Matplotlib Quick Start Guide',
        description: 'Official guide to creating charts in Python.',
        url: 'https://matplotlib.org/stable/users/explain/quick_start.html'
    },
    {
        topic: 'Data Visualization',
        subtopic: 'Seaborn',
        level: 'intermediate',
        type: 'documentation',
        title: 'Seaborn Tutorial - Official Docs',
        description: 'Official tutorial for statistical charts.',
        url: 'https://seaborn.pydata.org/tutorial.html'
    },
    {
        topic: 'Data Visualization',
        subtopic: 'Choosing charts',
        level: 'beginner',
        type: 'article',
        title: 'From Data to Viz',
        description: 'Helps you choose the right chart for your data.',
        url: 'https://www.data-to-viz.com/'
    },

    // ---------- Machine Learning ----------
    {
        topic: 'Machine Learning',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'course',
        title: 'Intro to Machine Learning - Kaggle Learn',
        description: 'Free course where you build your first models.',
        url: 'https://www.kaggle.com/learn/intro-to-machine-learning'
    },
    {
        topic: 'Machine Learning',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'course',
        title: 'Machine Learning Crash Course - Google',
        description: 'Free course by Google with videos and exercises.',
        url: 'https://developers.google.com/machine-learning/crash-course'
    },
    {
        topic: 'Machine Learning',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'Machine Learning for Everybody - freeCodeCamp',
        description: 'Beginner video course that explains and codes common models.',
        url: 'https://www.youtube.com/watch?v=i_LwzRVP7bg'
    },
    {
        topic: 'Machine Learning',
        subtopic: 'scikit-learn',
        level: 'intermediate',
        type: 'documentation',
        title: 'scikit-learn User Guide',
        description: 'Official guide to the most used machine learning library.',
        url: 'https://scikit-learn.org/stable/user_guide.html'
    },
    {
        topic: 'Machine Learning',
        subtopic: 'Improving models',
        level: 'intermediate',
        type: 'course',
        title: 'Intermediate Machine Learning - Kaggle Learn',
        description: 'Free course on missing values, pipelines and cross-validation.',
        url: 'https://www.kaggle.com/learn/intermediate-machine-learning'
    },

    // ---------- Deep Learning ----------
    {
        topic: 'Deep Learning',
        subtopic: 'Basics',
        level: 'intermediate',
        type: 'video',
        title: 'But What Is a Neural Network? - 3Blue1Brown',
        description: 'Visual explanation of how a neural network works.',
        url: 'https://www.youtube.com/watch?v=aircAruvnKk'
    },
    {
        topic: 'Deep Learning',
        subtopic: 'Basics',
        level: 'intermediate',
        type: 'documentation',
        title: 'TensorFlow Quickstart for Beginners',
        description: 'Official tutorial for building your first neural network with Keras.',
        url: 'https://www.tensorflow.org/tutorials/quickstart/beginner'
    },
    {
        topic: 'Deep Learning',
        subtopic: 'Projects',
        level: 'advanced',
        type: 'course',
        title: 'Practical Deep Learning - fast.ai',
        description: 'Free course that teaches deep learning by building real projects.',
        url: 'https://course.fast.ai/'
    },
    {
        topic: 'Deep Learning',
        subtopic: 'PyTorch',
        level: 'advanced',
        type: 'documentation',
        title: 'Learn the Basics - PyTorch Tutorials',
        description: 'Official tutorial for training a model with PyTorch.',
        url: 'https://docs.pytorch.org/tutorials/beginner/basics/intro.html'
    },

    // ---------- Excel ----------
    {
        topic: 'Excel',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'Microsoft Excel Tutorial for Beginners - freeCodeCamp',
        description: 'Full beginner video course on Excel.',
        url: 'https://www.youtube.com/watch?v=Vl0H-qTclOg'
    },
    {
        topic: 'Excel',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'Excel Help and Learning - Microsoft',
        description: 'Official help pages and training for Excel.',
        url: 'https://support.microsoft.com/en-us/excel'
    },
    {
        topic: 'Excel',
        subtopic: 'Formulas and pivot tables',
        level: 'intermediate',
        type: 'article',
        title: 'Excel Tutorial - W3Schools',
        description: 'Short lessons on formulas, charts and pivot tables.',
        url: 'https://www.w3schools.com/excel/'
    },

    // ---------- Power BI ----------
    {
        topic: 'Power BI',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'What Is Power BI? - Microsoft Learn',
        description: 'Official introduction to Power BI and its parts.',
        url: 'https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview'
    },
    {
        topic: 'Power BI',
        subtopic: 'Building reports',
        level: 'beginner',
        type: 'documentation',
        title: 'Get Started with Power BI Desktop - Microsoft Learn',
        description: 'Official guide to loading data and building a report.',
        url: 'https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started'
    },
    {
        topic: 'Power BI',
        subtopic: 'Building reports',
        level: 'intermediate',
        type: 'course',
        title: 'Power BI Training - Microsoft Learn',
        description: 'Free official learning modules for Power BI.',
        url: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi'
    },
    {
        topic: 'Power BI',
        subtopic: 'DAX formulas',
        level: 'intermediate',
        type: 'documentation',
        title: 'DAX Basics - Microsoft Learn',
        description: 'Explains how to write calculations in Power BI.',
        url: 'https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-quickstart-learn-dax-basics'
    },

    // ---------- AWS Basics ----------
    {
        topic: 'AWS Basics',
        subtopic: 'Cloud concepts',
        level: 'beginner',
        type: 'documentation',
        title: 'What Is AWS? - Overview',
        description: 'Official introduction to AWS and cloud computing.',
        url: 'https://aws.amazon.com/what-is-aws/'
    },
    {
        topic: 'AWS Basics',
        subtopic: 'Cloud concepts',
        level: 'beginner',
        type: 'video',
        title: 'AWS Cloud Practitioner Course - freeCodeCamp',
        description: 'Full video course that explains the main AWS services.',
        url: 'https://www.youtube.com/watch?v=NhDYbskXRgc'
    },
    {
        topic: 'AWS Basics',
        subtopic: 'Account setup',
        level: 'beginner',
        type: 'documentation',
        title: 'Getting Started with AWS',
        description: 'Official steps to create an account and begin using AWS.',
        url: 'https://aws.amazon.com/getting-started/'
    },

    // ---------- AWS IAM ----------
    {
        topic: 'AWS IAM',
        subtopic: 'Users and permissions',
        level: 'beginner',
        type: 'documentation',
        title: 'What Is IAM? - AWS Docs',
        description: 'Explains users, roles and permissions in AWS.',
        url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html'
    },
    {
        topic: 'AWS IAM',
        subtopic: 'Security',
        level: 'intermediate',
        type: 'documentation',
        title: 'IAM Security Best Practices - AWS Docs',
        description: 'Official advice for keeping an AWS account safe.',
        url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html'
    },

    // ---------- AWS EC2 ----------
    {
        topic: 'AWS EC2',
        subtopic: 'Virtual servers',
        level: 'beginner',
        type: 'documentation',
        title: 'Get Started with Amazon EC2 - AWS Docs',
        description: 'Official tutorial to launch your first cloud server.',
        url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html'
    },
    {
        topic: 'AWS EC2',
        subtopic: 'Virtual servers',
        level: 'beginner',
        type: 'documentation',
        title: 'What Is Amazon EC2? - AWS Docs',
        description: 'Explains virtual servers and their main settings.',
        url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html'
    },

    // ---------- AWS S3 ----------
    {
        topic: 'AWS S3',
        subtopic: 'File storage',
        level: 'beginner',
        type: 'documentation',
        title: 'Getting Started with Amazon S3 - AWS Docs',
        description: 'Official tutorial to create a bucket and upload files.',
        url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html'
    },
    {
        topic: 'AWS S3',
        subtopic: 'Static websites',
        level: 'intermediate',
        type: 'documentation',
        title: 'Hosting a Static Website on S3 - AWS Docs',
        description: 'Shows how to host a simple website using S3.',
        url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html'
    },

    // ---------- AWS VPC ----------
    {
        topic: 'AWS VPC',
        subtopic: 'Networking',
        level: 'intermediate',
        type: 'documentation',
        title: 'What Is Amazon VPC? - AWS Docs',
        description: 'Explains private networks and subnets in AWS.',
        url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html'
    },

    // ---------- AWS Databases ----------
    {
        topic: 'AWS Databases',
        subtopic: 'RDS',
        level: 'intermediate',
        type: 'documentation',
        title: 'Getting Started with Amazon RDS - AWS Docs',
        description: 'Official tutorial for SQL databases on AWS.',
        url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.html'
    },
    {
        topic: 'AWS Databases',
        subtopic: 'DynamoDB',
        level: 'intermediate',
        type: 'documentation',
        title: 'Getting Started with DynamoDB - AWS Docs',
        description: 'Official tutorial for the NoSQL database of AWS.',
        url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html'
    },

    // ---------- AWS Lambda ----------
    {
        topic: 'AWS Lambda',
        subtopic: 'Serverless',
        level: 'intermediate',
        type: 'documentation',
        title: 'Create Your First Lambda Function - AWS Docs',
        description: 'Official tutorial to run code without managing a server.',
        url: 'https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html'
    },
    {
        topic: 'AWS Lambda',
        subtopic: 'Serverless',
        level: 'advanced',
        type: 'documentation',
        title: 'Serverless Land',
        description: 'Examples and patterns for serverless apps on AWS.',
        url: 'https://serverlessland.com/'
    },

    // ---------- AWS Architecture ----------
    {
        topic: 'AWS Architecture',
        subtopic: 'Good design',
        level: 'advanced',
        type: 'documentation',
        title: 'AWS Well-Architected Framework',
        description: 'Official guide to designing safe and reliable systems.',
        url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html'
    },
    {
        topic: 'AWS Architecture',
        subtopic: 'Certification',
        level: 'advanced',
        type: 'documentation',
        title: 'AWS Certified Solutions Architect - Associate',
        description: 'Official exam page with the guide and sample questions.',
        url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/'
    },

    // ---------- LLM Basics ----------
    {
        topic: 'LLM Basics',
        subtopic: 'How LLMs work',
        level: 'beginner',
        type: 'video',
        title: 'Intro to Large Language Models - Andrej Karpathy',
        description: 'One hour talk that explains how language models work.',
        url: 'https://www.youtube.com/watch?v=zjkBMFhNj_g'
    },
    {
        topic: 'LLM Basics',
        subtopic: 'How LLMs work',
        level: 'beginner',
        type: 'video',
        title: 'Transformers Explained Visually - 3Blue1Brown',
        description: 'Visual explanation of the model behind ChatGPT and Gemini.',
        url: 'https://www.youtube.com/watch?v=wjZofJX0v4M'
    },
    {
        topic: 'LLM Basics',
        subtopic: 'Using LLMs',
        level: 'intermediate',
        type: 'course',
        title: 'LLM Course - Hugging Face',
        description: 'Free course on using language models with Python.',
        url: 'https://huggingface.co/learn/llm-course/chapter1/1'
    },

    // ---------- Prompt Engineering ----------
    {
        topic: 'Prompt Engineering',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'Prompt Engineering Guide',
        description: 'Complete guide to writing good prompts, with examples.',
        url: 'https://www.promptingguide.ai/'
    },
    {
        topic: 'Prompt Engineering',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'documentation',
        title: 'Prompt Design Strategies - Gemini API Docs',
        description: 'Official Google guide to writing prompts for Gemini.',
        url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies'
    },

    // ---------- RAG ----------
    {
        topic: 'RAG',
        subtopic: 'Basics',
        level: 'intermediate',
        type: 'video',
        title: 'Learn RAG From Scratch - freeCodeCamp',
        description: 'Video course that explains retrieval-augmented generation step by step.',
        url: 'https://www.youtube.com/watch?v=sVcwVQRHIc8'
    },
    {
        topic: 'RAG',
        subtopic: 'Embeddings',
        level: 'intermediate',
        type: 'documentation',
        title: 'Embeddings - Gemini API Docs',
        description: 'Official guide to turning text into embeddings.',
        url: 'https://ai.google.dev/gemini-api/docs/embeddings'
    },

    // ---------- AI Agents ----------
    {
        topic: 'AI Agents',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'course',
        title: 'AI Agents for Beginners - Microsoft',
        description: 'Free beginner lessons on building AI agents.',
        url: 'https://github.com/microsoft/ai-agents-for-beginners'
    },
    {
        topic: 'AI Agents',
        subtopic: 'Basics',
        level: 'intermediate',
        type: 'course',
        title: 'AI Agents Course - Hugging Face',
        description: 'Free course that goes from agent basics to a final project.',
        url: 'https://huggingface.co/learn/agents-course/unit0/introduction'
    },
    {
        topic: 'AI Agents',
        subtopic: 'Agent design',
        level: 'intermediate',
        type: 'article',
        title: 'Building Effective Agents - Anthropic',
        description: 'Explains simple and useful patterns for building agents.',
        url: 'https://www.anthropic.com/engineering/building-effective-agents'
    },
    {
        topic: 'AI Agents',
        subtopic: 'Tool calling',
        level: 'intermediate',
        type: 'documentation',
        title: 'Function Calling - Gemini API Docs',
        description: 'Official guide to letting a model use your own functions.',
        url: 'https://ai.google.dev/gemini-api/docs/function-calling'
    },

    // ---------- Agent Frameworks ----------
    {
        topic: 'Agent Frameworks',
        subtopic: 'LangGraph',
        level: 'intermediate',
        type: 'documentation',
        title: 'LangGraph Overview - Official Docs',
        description: 'Official docs for building agents that work in steps.',
        url: 'https://docs.langchain.com/oss/python/langgraph/overview'
    },
    {
        topic: 'Agent Frameworks',
        subtopic: 'LangGraph',
        level: 'intermediate',
        type: 'video',
        title: 'LangGraph Complete Course - freeCodeCamp',
        description: 'Video course on building agents with LangGraph.',
        url: 'https://www.youtube.com/watch?v=jGg_1h0qzaM'
    },
    {
        topic: 'Agent Frameworks',
        subtopic: 'Model Context Protocol',
        level: 'intermediate',
        type: 'documentation',
        title: 'What Is MCP? - Official Docs',
        description: 'Explains the standard way to connect AI apps with tools and data.',
        url: 'https://modelcontextprotocol.io/docs/getting-started/intro'
    },
    {
        topic: 'Agent Frameworks',
        subtopic: 'Multi-agent systems',
        level: 'advanced',
        type: 'documentation',
        title: 'CrewAI Documentation',
        description: 'Official docs for building a team of agents.',
        url: 'https://docs.crewai.com/'
    },

    // ---------- Agent Safety ----------
    {
        topic: 'Agent Safety',
        subtopic: 'Security',
        level: 'advanced',
        type: 'documentation',
        title: 'OWASP Top 10 for LLM Applications',
        description: 'List of the biggest security risks in AI apps.',
        url: 'https://genai.owasp.org/llm-top-10/'
    },

    // ---------- C Language ----------
    {
        topic: 'C Language',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'C Programming Tutorial for Beginners - freeCodeCamp',
        description: 'Beginner video course on variables, loops, functions and arrays in C.',
        url: 'https://www.youtube.com/watch?v=KJgsSFOSQv0'
    },
    {
        topic: 'C Language',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'article',
        title: 'C Tutorial - W3Schools',
        description: 'Short lessons with examples that you can run in the browser.',
        url: 'https://www.w3schools.com/c/'
    },
    {
        topic: 'C Language',
        subtopic: 'Practice',
        level: 'beginner',
        type: 'course',
        title: 'Learn C - Interactive Tutorial',
        description: 'Free C lessons with exercises in the browser.',
        url: 'https://www.learn-c.org/'
    },
    {
        topic: 'C Language',
        subtopic: 'Practice',
        level: 'beginner',
        type: 'course',
        title: 'C Track - Exercism',
        description: 'Free practice problems in C, from easy to hard.',
        url: 'https://exercism.org/tracks/c'
    },
    {
        topic: 'C Language',
        subtopic: 'Computer science with C',
        level: 'beginner',
        type: 'course',
        title: 'CS50x - Harvard University',
        description: 'Free computer science course that uses C in the first weeks.',
        url: 'https://cs50.harvard.edu/x/'
    },
    {
        topic: 'C Language',
        subtopic: 'Pointers and memory',
        level: 'intermediate',
        type: 'video',
        title: 'Pointers in C and C++ - freeCodeCamp',
        description: 'Full video course on pointers and memory.',
        url: 'https://www.youtube.com/watch?v=zuegQmMdy8M'
    },
    {
        topic: 'C Language',
        subtopic: 'Pointers and memory',
        level: 'intermediate',
        type: 'article',
        title: 'Beej\'s Guide to C Programming',
        description: 'Free online book that covers pointers, structs, files and memory.',
        url: 'https://beej.us/guide/bgc/'
    },
    {
        topic: 'C Language',
        subtopic: 'Data structures',
        level: 'advanced',
        type: 'video',
        title: 'Data Structures in C and C++ - freeCodeCamp',
        description: 'Long video course on linked lists, stacks, queues, trees and graphs.',
        url: 'https://www.youtube.com/watch?v=B31LgI4Y4DQ'
    },
    {
        topic: 'C Language',
        subtopic: 'Reference',
        level: 'intermediate',
        type: 'documentation',
        title: 'C Reference - cppreference',
        description: 'Complete reference for the C language and its library.',
        url: 'https://en.cppreference.com/w/c'
    },

    // ---------- C++ ----------
    {
        topic: 'C++',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'video',
        title: 'C++ Tutorial for Beginners - freeCodeCamp',
        description: 'Beginner video course on the basics of C++.',
        url: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y'
    },
    {
        topic: 'C++',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'course',
        title: 'Learn C++ - LearnCpp.com',
        description: 'Free and very detailed C++ course, from zero to advanced.',
        url: 'https://www.learncpp.com/'
    },
    {
        topic: 'C++',
        subtopic: 'Basics',
        level: 'beginner',
        type: 'article',
        title: 'C++ Tutorial - W3Schools',
        description: 'Short lessons with examples that you can run in the browser.',
        url: 'https://www.w3schools.com/cpp/'
    },
    {
        topic: 'C++',
        subtopic: 'Practice',
        level: 'beginner',
        type: 'course',
        title: 'C++ Track - Exercism',
        description: 'Free practice problems in C++, from easy to hard.',
        url: 'https://exercism.org/tracks/cpp'
    },
    {
        topic: 'C++',
        subtopic: 'Object oriented programming',
        level: 'intermediate',
        type: 'video',
        title: 'Object Oriented Programming in C++ - freeCodeCamp',
        description: 'Explains classes, inheritance and polymorphism in C++.',
        url: 'https://www.youtube.com/watch?v=wN0x9eZLix4'
    },
    {
        topic: 'C++',
        subtopic: 'Standard library (STL)',
        level: 'intermediate',
        type: 'documentation',
        title: 'C++ Standard Library Overview - Microsoft Learn',
        description: 'Explains containers, iterators and algorithms of the C++ library.',
        url: 'https://learn.microsoft.com/en-us/cpp/standard-library/cpp-standard-library-overview'
    },
    {
        topic: 'C++',
        subtopic: 'Modern C++',
        level: 'advanced',
        type: 'documentation',
        title: 'C++ Core Guidelines',
        description: 'Official advice for writing safe and modern C++ code.',
        url: 'https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines'
    },
    {
        topic: 'C++',
        subtopic: 'Reference',
        level: 'intermediate',
        type: 'documentation',
        title: 'C++ Reference - cppreference',
        description: 'Complete reference for the C++ language and its library.',
        url: 'https://en.cppreference.com/w/cpp'
    }
];

module.exports = resources;
