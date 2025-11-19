const exec = require("child_process").exec;

exec("C:\\Users\\satis\\sopranov25\\sixthproj\\test.bat", (err, stout, stin) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log(stout);
});
