# Instructions for Excuse Generator

## Project Details
    - The goal is that the user will be able to generate a random excuse in the console
    - We will be using Node with js
    - There will be no live page
    - Success will be determined by the output on the console

## Outcome Required
    - When we run the command a randomly generated excuse will be created and displayed
    - The excuse should be composed of a noun, verb, subject, time when it occured
    - All possible excuses must be proper grammtically

## Instructions
1. [X] Set-up
    - Create the excuse-generator.js at the root directory
    - ensure that it is prepared to run with Node.js

2. [X] Create the sentence options
    - All created arrays should include **at least** 4 options
    1. [X] Create the who array
        - These options will be people/entities
    2. [X] Create the action array
        - these will be what the entitiy from the who array did
    3. [X] Create the what array
        -these will be what the action was directed towards
    4. [X] Create the when array
        these will be when the action to the subject took place

3. [X] Random Selection
    - Create a function that when given an array as a parameter, it can obtain a random valid index based on that array

4. [X] Create the excuse
    - using the random function, we must now create the excuse using the randomly selected value from each array into a single string
    - Store this string value in a variable named generatedExcuse

5. [X] Print to console
    - With the generatedExcuse Value, we now want to print our created excuse to the console