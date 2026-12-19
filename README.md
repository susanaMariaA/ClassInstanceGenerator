# Instance Generator
A very simple application, made for devs, that generates instances (in code or JSON) from the input values of their class
Its most basic version relies only on vanilla JavaScript for logic and HTML + CSS

##Why
I, as a junior developer, came across this challenge multiple times, which compromises my work flow - specially when it comes to testing endpoints and managing databases. 
While it is something I can make good use of AI for (which has proven to be very convenient), I decided to take this as an oportunity to create a little project solely dedicated to instance ANY given class.
Said project consists of a single page application that parses input and generates results from extense vocabulary libraries APIs. 
All the user has to do is fill in the necessary attributes, selecting the type of data and the name of the attributes (ex. type:string; name:'title') required.

##File structure
                InstanceGenerator/
                │
                ├── index.html
                ├── styles.css
                └── script.js

.index.html	Interface and form structure
.styles.css	Design, layout and responsivity
.script.js	All the application logic

##Features
Import code files | Yes, only .java and .python for a first implementation
Paste code |	Yes
Identify attributes |	Yes, through parsing
Generate random values |	Yes
Generate nested objects | Yes, but pherhaps in a later version
Batch generation	| Yes
Copy results |	Yes
Download files | Yes
Consult external API | Yes, if it supports CORS
Offline version |	Yes, with a more limited local database

Also:
No AI involved in the generation process - the selection and combination of values follows rules, categories, dicionaries and controlled randomness.

Feel free to use my instance generator
And, as always, happy coding!!!
