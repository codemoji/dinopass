const express = require('express');
const cors = require('./modules/util/CORS');
const bodyParser = require('body-parser');
const morgan = require('morgan');

const app = express();

// Trust proxy for accurate IP detection (important for rate limiting)
app.set('trust proxy', 1);

app.engine('html', require('ejs').renderFile);

// Express settings
app.set('views', __dirname + '/views');
app.set('view engine', 'ejs');

// Middleware setup
app.use(morgan('combined'));
app.use(express.static(__dirname + '/public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors);

// Routes
require('./routes')(app);

app.listen(8080, function() {
  console.log('Listening on port 8080');
  console.log("visit codemoji at www.codemoji.com");
});
