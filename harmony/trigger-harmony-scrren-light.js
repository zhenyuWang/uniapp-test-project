const { execFile } = require('child_process');

const hdcPath = '/Applications/DevEco-Studio.app/Contents/sdk/default/openharmony/toolchains/hdc';
const deviceID = '23EGK24530000100';

const run = () => {
    const cmd = [hdcPath, "-t", deviceID, "shell", "power-shell", "wakeup"];
    
    return new Promise((resolve, reject) => {
        execFile(cmd[0], cmd.slice(1), (error, stdout, stderr) => {
            if (error) {
                console.error(`error: ${error.message}`);
                return;
            }
            if (stderr) {
                console.error(`stderr: ${stderr}`);
						}
						console.log(`stdout: ${stdout}`);
            resolve(stdout);
        });
    });
};

setInterval(run, 1000 * 60 * 5); // 5 mins
// setInterval(run, 1000 * 5); 