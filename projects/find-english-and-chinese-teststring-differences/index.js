const path = require('path');
const { parseMD } = require('../../freeCodeCamp/tools/challenge-md-parser/mdx');
const { getOutputFromCommand } = require('./utils');

// Execute this script from the root folder of the fcc repo master branch
const curriculumSection = 'curriculum/challenges/english';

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
            console.log('**' + filepath + '**  ');
            console.log('The following tests do not match:\\');
            for (let i = 0; i < nonMatchingTests.length; i++) {
              console.log('**Test No. ' + (i + 1) + '**  ');
              console.log('**English:**');
              console.log('```js\n' + nonMatchingTests[0].english + '\n```');
              console.log('**Chinese:**');
              console.log('```js\n' + nonMatchingTests[0].chinese + '\n```');
            }
            console.log('----');
          }
        } else {
          console.log('**' + filepath + '**  \\');
          console.log(`Num English Tests: ${englishTests.length} | Num Chinese Tests: ${chineseTests.length}`);
          console.log('----');
        }
        
      }
    }
  }
})();