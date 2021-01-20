require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { parseMD } = require('../../freeCodeCamp/tools/challenge-md-parser/mdx');
const { getOutputFromCommand } = require('./utils');

// Execute this script from the root folder of the fcc repo master branch
const curriculumSection = 'curriculum/challenges/english/01-responsive-web-design';

(async function () {

  let filenames = await getOutputFromCommand(`cd /home/rdawson/Coding/fcc && find ${curriculumSection} -type f`)
  filenames = filenames.split('\n');

  for (let filepath of filenames) {
    if (!filepath.match(/part-\d\d\d\.md$/)) {
      if (filepath) {
        const fileToParse = path.join(__dirname, '../../freeCodeCamp/' + filepath);
        const englishParsed = await parseMD(fileToParse);
        const chineseFilePath = fileToParse.replace('/english/', '/chinese/');
        const chineseParsed = await parseMD(chineseFilePath);
        
        const englishTests = englishParsed.tests;
        const chineseTests = chineseParsed.tests;

        if (englishTests.length === chineseTests.length) {
          const nonMatchingTests = [];
          for (let i = 0; i < englishTests.length; i++) {
            if (englishTests[i].testString !== chineseTests[i].testString) {
              nonMatchingTests.push({
                testNum: i + 1,
                english: englishTests[i].testString,
                chinese: chineseTests[i].testString
              });
            }
          }
          if (nonMatchingTests.length) {
            console.log(fileToParse);
            console.log(JSON.stringify(nonMatchingTests, null, 2));
            console.log('---------------------------\n');
          }
        } else {
          console.log(fileToParse);
          console.log(`# of English Tests: ${englishTests.length} | # of Chinese Tests: ${chineseTests.length}`);
          console.log('---------------------------\n');
        }
        
      }
    }
  }
})();