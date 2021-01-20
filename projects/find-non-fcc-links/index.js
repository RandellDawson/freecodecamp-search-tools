require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { parseMD } = require('../../freeCodeCamp/tools/challenge-md-parser/mdx');
const { getOutputFromCommand } = require('./utils');

// Execute this script from the root folder of the fcc repo master branch
const curriculumSection = 'curriculum/challenges/english';

const findNonFccMatches = (filepath, matchArr) => {
  const fccLinkRegex = /freecodecamp\.(com|org|rocks)/;
  for (let link of matchArr) {
    if (!fccLinkRegex.test(link)) {
      console.log(`[${filepath}](https://github.com/freeCodeCamp/freeCodeCamp/blob/master/${filepath})`);
      console.log(link);
    }
  }
};

(async function () {

  let filenames = await getOutputFromCommand(`cd /home/rdawson/Coding/fcc && find ${curriculumSection} -type f`)
  filenames = filenames.split('\n');
  let numFound = 0;
  for (let filepath of filenames) {
    if (filepath) {
      const fileToParse = path.join(__dirname, '../../freeCodeCamp/' + filepath);
      const englishParsed = await parseMD(fileToParse);

      const { description, instructions } = englishParsed;

      // const nonFccLinkRegex = /https?:\/\/.*(?!freecodecamp\.(com|org|rocks))/i;
      const urlRegex = /https?:\/\/[^\s$.?#].[^\s]*/gi;
      
      let descriptionMatch, instructionsMatch;
      if (description) {
        descriptionMatch = description.match(urlRegex);
        if (descriptionMatch) {
          findNonFccMatches(filepath, descriptionMatch);
        }
      }
      if (instructions) {
        instructionsMatch = instructions.match(urlRegex);
        if (instructionsMatch) {
          findNonFccMatches(filepath, instructionsMatch);
        }
      }

      if (descriptionMatch || instructionsMatch) {
        numFound++;
        console.log('\n');
      }
    }
  }
  console.log('numFound = ' + numFound);
})();