const express = require("express");
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const cors = require("cors");
const HttpException = require('./utils/HttpException.utils');
const errorMiddleware = require('./middleware/error.middleware');
const accountRouter = require('./routes/account.route');
const loginRouter = require('./routes/login.route');
const employeeRouter = require('./routes/employee.route');
const myleaveRouter = require('./routes/myleave.route');
const leaveCredRouter = require('./routes/leave.route');
const applicationsRouter = require('./routes/applications.route');
const formsRouter = require('./routes/forms.route');
const spmsRouter = require('./routes/spms.route');


// Init express
const app = express();

// Init environment
dotenv.config();

// for product uploading
app.use('/uploads', express.static('uploads'));

app.use(express.json({limit: '100mb'}));
app.use(bodyParser.json({limit: "100mb"}));
app.use(bodyParser.urlencoded({limit: "100mb", extended: true, parameterLimit:50000}));

// enabling cors for all requests by using cors middleware
app.use(cors());
// Enable pre-flight
app.options("*", cors());

const port = Number(process.env.PORT || 3331);

app.use(`/login`, loginRouter);
app.use(`/account`, accountRouter);
app.use(`/employees`, employeeRouter);
app.use(`/myleave`, myleaveRouter);
app.use(`/leaves`, leaveCredRouter);
app.use(`/applications`, applicationsRouter);
app.use(`/forms`, formsRouter);
app.use(`/spms`, spmsRouter);



app.get('/', function (req, res) {
    res.send('Root!.')
});
// 404 error
app.all('*', (req, res, next) => {
    const err = new HttpException(404, 'Endpoint Not Found');
    next(err);
});

// Error middleware
app.use(errorMiddleware);

// starting the server
app.listen(port, () =>
    console.log(`🚀 Server running on port ${port}!`));


module.exports = app;