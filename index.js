const {Person} = require('./person');
const dotenv = require('dotenv');
const connectToDatabase = require('./src/database/conect');

dotenv.config();

connectToDatabase();
require('./modules/express');


//require('./modules/path');
//require('./modules/http');
