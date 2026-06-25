"use strict";

var multer = require('multer');

var path = require('path'); // Set up storage for uploaded files


var storage = multer.diskStorage({
  destination: function destination(req, file, cb) {
    cb(null, 'uploads/'); // Save files temporarily in the 'uploads' folder
  },
  filename: function filename(req, file, cb) {
    var uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); // Unique filename
  }
}); // Initialize multer

var upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024
  } // 10MB limit

});
module.exports = upload;