const util = require('util');
const exec = util.promisify(require('child_process').exec);

async function getOutputFromCommand(command) {
  try {
    const { stdout } = await exec(command);
    return stdout;
  }
  catch (err) {
    console.log('we have an error');
    console.log('command');
    console.log(command + '\n');
    return undefined
  };
}

const utils = {
  getOutputFromCommand,
};

module.exports = utils;