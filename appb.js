const exec = require("child_process").exec;

exec("mmc.exe", (err, stout, stin) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log(stout);
});