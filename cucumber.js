module.exports = {
    default: {
        require: [
            'features/stepdefinitions/Hooks.js',
            'features/stepdefinitions'
        ],
        format: [
            'progress',
            'json:target/cucumber-report.json',
            'html:target/cucumber-reports.html',
            //'allure-cucumberjs/reporter'
        ],
        //formatOptions: {
        //    resultsDir: 'allure-results'
        //},
        //features: 'tests/features',
        timeout: 300000
    }
};