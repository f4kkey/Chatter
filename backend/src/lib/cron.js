import { CronJob } from "cron"
import http from "node:http";
import https from "node:https";

const job = new CronJob("*/13 * * * *", function () {
    const base = process.env.CLIENT_URL;
    if (!base) return;
    const url = new URL("/health", base).href;
    const client = url.startsWith("http:") ? http : https;

    client.get(url, (res) => {
        if (res.statusCode === 200) console.log("GET request sent successfully")
        else console.log("GET request faild: ", res.statusCode)
    }).on("error", (e) => console.error("Error while sending request", e));
})

export default job