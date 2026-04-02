import * as core from "@actions/core";
import * as path from "node:path";
import * as fs from "node:fs";
import * as report from "./lib/report.js";
import { generateMarkdownText } from "./lib/markdown.js";
import * as github from "@actions/github";
import { Octokit } from "@octokit/rest";
import { parseCSV } from "./lib/util.js";

const csvFile = path.join(
    process.env.GITHUB_WORKSPACE,
    core.getInput("csv-file")
);

async function run() {
    const csvRows = parseCSV(fs.readFileSync(csvFile, "utf8"));
    const classCoverage = report.countClassCoverage(csvRows);
    const reportObj = report.countTotalCoverage(classCoverage);

    const writeSummary = core.getBooleanInput("write-summary");
    const markdown = generateMarkdownText(reportObj);
    if (writeSummary) {
        const summary = process.env.GITHUB_STEP_SUMMARY;
        if (!summary) {
            throw new Error("GITHUB_STEP_SUMMARY not defined.");
        }
        fs.appendFileSync(summary, markdown);
    }

    const writeCheck = core.getBooleanInput("write-check");
    if (writeCheck) {
        const currentTime = new Date().toISOString();
        const checkName = core.getInput("check-name");
        const client = new Octokit({ auth: core.getInput("github-token") });
        const t = `Coverage ${reportObj.Coverage}. Branches ${reportObj.BranchCoverage}`;
        const ctx = github.context;
        await client.rest.checks.create({
            ...ctx.repo,
            name: checkName,
            head_sha:
                ctx.eventName === "pull_request"
                    ? ctx.payload.pull_request.head.sha
                    : ctx.sha,
            started_at: currentTime,
            completed_at: currentTime,
            status: "completed",
            conclusion: "success",
            output: {
                title: t,
                summary: markdown
            }
        });
    }
}

run().catch((e) => core.setFailed(e));
