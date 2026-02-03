const fs = require('fs');
const filename = process.env.TESTDATA || 'safeway-qa2';

const testDataPath = './configData/' + filename + '.json';
const BrowserEnvtestData = JSON.parse(fs.readFileSync(testDataPath,'utf-8'));


//Override sensitive values with environment variables(externalized secrets)
//below line reassigns teh homepage object.its creating a new object that will replace the existing one
BrowserEnvtestData.HomePage ={
    //this is spread syntax.it copies all existing properties from original 'rowserEnvtestData.HomePage' into new one
    ...BrowserEnvtestData.HomePage,
    //it is set dealsplususername using ?? nullish coalescing operator
    //it first tries to get process.env value if it is null or undefined(not set) it falls back to BrowserEnvtestData.HomePage.dealsplusUserName
    dealsplusUserName: process.env.DEALSPLUSUSERNAME ?? BrowserEnvtestData.HomePage.dealsplusUserName,
    dealsplusUserPassword: process.env.DEALSPLUSUSERPASSWORD ?? BrowserEnvtestData.HomePage.dealsplusUserPassword,
    
}

module.exports = BrowserEnvtestData;