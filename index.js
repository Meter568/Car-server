const http = require('http');
const path = require('path');

const app = require(path.resolve('src', 'app.js'));

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

server.listen(PORT, () => console.log(`Server has been started on port ${PORT}`));
