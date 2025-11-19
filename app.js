console.log(`${process.arch}`);
console.log(`${process.pid}`);
console.log(`${process.platform}`);
console.log(`${process.version}`);
console.log(__dirname);
console.log(__filename);
console.log("*".repeat(50));
process.argv.forEach((value,index,array) => {
    console.log(`${index}:${value}`);
});
console.log(process.cwd());
console.log(process.hrtime());
console.log(process.memoryUsage());
console.log(process.uptime());
console.log("*".repeat(50));
let a = 100;
let t = `The value chosen to print is ${a}`;//template string
console.log(t);