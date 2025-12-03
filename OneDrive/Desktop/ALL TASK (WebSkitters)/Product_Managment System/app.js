require('dotenv').config()
const express=require('express')
const ejs = require('ejs');
const path = require('path');
const session = require('express-session');
const flash = require('connect-flash');

const dbCon=require('./App/Config/dbconfig')
const app = express();
dbCon()

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(flash());


app.use(session({
  secret: 'secret',
  resave: false,
  saveUninitialized: true
}));

// Global flash 
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});



const adminRoutes = require('./App/routes/adminRoutes');
const customerRoutes = require('./App/routes/customerRoute');

app.use('/admin', adminRoutes);
app.use('/', customerRoutes);

const port = process.env.PORT || 3006;
app.listen(port, () => {
  console.log(`server is listening on port ${port}`);
}); 