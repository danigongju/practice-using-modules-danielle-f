const yargs = require('yargs');
const {hideBin} = require('yargs/helpers');
const chalk = require('chalk');

const argv = yargs(hideBin(process.argv))
  .option('city', {
    alias: 'c',
    description: 'Name of the city',
    type: 'string',
    demandOption: true 
  })
  .help()
  .argv;


const weatherData = {
    Chicago: {temp: 15, actualTemp: 10},
    Orlando: {temp: 78, actualTemp: 82},
    Seattle: {temp: 45, actualTemp: 45},
    Juno: {temp: 0, actualTemp: -15},
}

function fetchWeatherData (city) {
    return weatherData[city];
}

let city = argv.city;
let weather = fetchWeatherData(city)

console.log(chalk.cyan.bold(`
    Welcome to the Weather App!
    Here's what the weather is like in ${city}.
    
    Temperature: ${weather.temp}°F
    Feels like: ${weather.actualTemp}°F`));

/**
 
The purpose of the pacjage.json is to store data about your project. For instance,
this is were the modules needed to run your project are listed. 

The node_module stores all the code needed to run imported modules. It should not be included 
in version control as the file size could be large and take up unessisary space and they can
be easily installed on another programmers local machine. 

 */