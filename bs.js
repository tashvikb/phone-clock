const browserSync = require("browser-sync").create();

browserSync.init({
  proxy: "http://localhost:3000",
  files: [
    "public/**/*.html",
    "public/**/*.css",
    "public/**/*.js"
  ],
  host: "0.0.0.0",
  port: 4000,
  open: false,
  notify: false,
  ghostMode: false,
  reloadDelay: 300,
  reloadDebounce: 500,
});
