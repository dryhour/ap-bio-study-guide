## Task 2 — Home Page
- Brief: What changes: Build a homepage with the app title and quiz unit buttons.
How you'll verify: The homepage loads, and all unit buttons appear.
- What Claude proposed: HTML homepage with a grid of unit buttons, a CSS file, and an app.js that imports from a questions data file.
- What I changed before approving: I removed the suggestion of emojis and altered the style.
- Verification: I opened index.html in browser and saw 8 unit buttons appear
- One thing I learned: You need type="module" on the script tag for ES6 imports to work.

## Task 3 — Question Structure
- Brief: What changes: Add a simple structure for storing questions and answers.
How you'll verify: Questions can be loaded without errors.
- What Claude proposed: A questions.js file with a UNITS object, JSDoc type definitions, and a getQuestions() helper function.
- What I changed before approving: Removed emojis (added again) and JSDoc.
- Verification: I verified that it was correct by looking at the function.
- One thing I learned: JSdoc is used as a replacement for types and is used like TypeScript for auto fill.

## Task 4 — Add Questions
- Brief: Add AP Biology questions per unit so they can be displayed in the quiz.
- What Claude proposed: A full questions.js file with 10 questions per unit, each with choices, a correct index, and an explanation.
- What I changed before approving: It was a very large file, so I stopped it mid way at 6 questions and proposed that if there were no questions, don't allow the quiz for that unit.
- Verification: The questions, answers, and explanation are all there.
- One thing I learned: Storing the correct answer as an index number (0-3) instead of the answer text makes it easier to check answers in code later.

## Task 5 — Page HTML Showing Questions
- Brief: What changes: Create the page that shows questions and answer choices.
How you'll verify: Users can select answers and move through questions.
- What Claude proposed: A quiz.html page, quiz.js to handle state and navigation, and CSS for the card and choice buttons.
- What I changed before approving: Kept everything as is, the styling matched the dark bubbly theme already.
- Verification: Clicked a unit button on the homepage, saw the first question load with 4 answer choices, clicked through a few questions, saw the score.
- One thing I learned: URLSearchParams is a built-in browser API that makes it easy to read values from the URL without any extra code.

## Task 6 — Question Functionality
- Brief: What changes: Make the app check if answers are correct or incorrect.
How you'll verify: Scores update correctly after answering questions.
- What Claude proposed: Updated quiz.js to highlight correct/incorrect answers, show an explanation, and add a next button after each answer.
- What I changed before approving: I wanted a confirm button added so if a user mis-clicks, it doesn't punish them. This led to a bug where the green/red incorrect or correct weren't showing properly. But, I told claude and it solved it.
- Verification: Answered questions both correctly and incorrectly, confirmed colors and explanation text appeared each time.
- One thing I learned: Disabling all buttons after an answer prevents the user from clicking multiple times and breaking the score.

## Task 7 — Score Report
- Brief: What changes: Show the final score after the quiz ends.
How you'll verify: The correct score appears after finishing the quiz.
- What Claude proposed: A score screen that replaces the quiz card with the final score and a back button.
- What I changed before approving: I wanted it to show the correct answers and summary at the end.
- Verification: Finished a full quiz, correct score appeared on the results screen and summary.
- One thing I learned: You can return HTML to display for later use.

## Task 8 — Feedback
- Brief: What changes: Show whether each answer was right or wrong.
How you'll verify: Feedback appears after selecting an answer.
- What Claude proposed: A tests.js file checking that every unit has 10 questions and all correct indexes are valid.
- What I changed before approving: Nothing, the two tests covered the most likely things to break.
- Verification: Ran tests in browser console, both passed. Completed two full quizzes end-to-end manually.
- One thing I learned: querySelectorAll returns all matching elements so you can loop through and update them all at once