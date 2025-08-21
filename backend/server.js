const express = require('express');
const dotenv = require('dotenv').config();
const port = process.env.PORT || 5000;
const goalRoutes = require('./routes/goalRoutes');
const morgan = require('morgan');
const errorHandler = require('./middleware/errorMiddleware');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'));

app.use('/api/goals', goalRoutes);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
