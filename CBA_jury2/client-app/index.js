const http = require('http');

const a = process.env.NUM_A || 0;
const b = process.env.NUM_B || 0;
// Note: We use the service name 'sum-service' defined in docker-compose
const url = `http://sum-service:3000/sum?a=${a}&b=${b}`;

http.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
        console.log(`Response from Microservice: ${data}`);
    });
}).on("error", (err) => {
    console.log("Error: " + err.message);
});