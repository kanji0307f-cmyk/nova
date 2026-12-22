import {readFileSync, readdirSync} from "node:fs";
import jslint from "@jslint-org/jslint";
for (const file of readdirSync("src", {recursive: true}).filter((name) => name.endsWith(".js"))) {
    const result = jslint(readFileSync("src/" + file, "utf8"));
    console.log(file, result.warnings.length, "warnings");
    for (const warning of result.warnings.slice(0, 12)) {
        console.log(warning.line, warning.message);
    }
    if (!result.ok) {
        process.exitCode = 1;
    }
}
