import fs from "node:fs";

const launch = JSON.parse(fs.readFileSync("launches/antimatterium/ANTIMATTERIUM_LAUNCH.json", "utf8"));
const readme = fs.readFileSync("launches/antimatterium/README.md", "utf8");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(launch.launch === "QVRA_LAUNCH_ANTIMATTERIUM_RUNNABLE_OBJECT", "launch mismatch");
assert(launch.version === "v0.1.0", "version mismatch");
assert(launch.launched_object.owner === "ANTIMATTERIUM", "owner mismatch");
assert(launch.launched_object.object_type === "indexed runnable external lab object", "object type mismatch");
assert(launch.launched_object.www_site === "https://antimatterium.github.io/WWW/", "www site missing");
assert(launch.launched_object.npm_install === "npm i @antimatterium/antimatterium", "npm install missing");

assert(launch.bound_releases.qvra_index.includes("v0.1.0-qvra-index-antimatterium-runnable-object"), "qvra index release missing");
assert(launch.bound_releases.qvra_lab.includes("v0.1.0-qvra-antimatterium-lab-object"), "qvra lab release missing");
assert(launch.bound_releases.antimatterium_core.includes("v0.2.0-antimatterium-qvra-external-lab-recognition"), "core release missing");
assert(launch.bound_releases.antimatterium_www.includes("v0.1.3-antimatterium-www-qvra-lab-recognition"), "www release missing");
assert(launch.bound_releases.invocorder_profile.includes("v2.0.1-antimatterium-evidence-profile"), "invocorder release missing");

assert(launch.launch_claim.includes("indexed runnable external lab object"), "launch claim missing");
assert(launch.launch_claim.includes("bounded mission-run evidence"), "bounded evidence missing");

assert(launch.claim_boundary.claims_current_industrial_antimatter_production === false, "production overclaim");
assert(launch.claim_boundary.claims_current_starship_readiness === false, "starship overclaim");
assert(launch.claim_boundary.claims_physical_production_instructions === false, "instruction overclaim");

assert(launch.completion.QVRA_LAUNCH_ENTRY_BOUND === true, "launch entry not bound");
assert(launch.completion.ANTIMATTERIUM_RUNNABLE_OBJECT_LAUNCHED === true, "object not launched");
assert(launch.completion.QVRA_INDEX_RELEASE_BOUND === true, "index not bound");
assert(launch.completion.QVRA_LAB_RELEASE_BOUND === true, "lab not bound");
assert(launch.completion.ANTIMATTERIUM_CORE_RELEASE_BOUND === true, "core not bound");
assert(launch.completion.ANTIMATTERIUM_WWW_RELEASE_BOUND === true, "www not bound");
assert(launch.completion.INVOCORDER_PROFILE_BOUND === true, "invocorder not bound");

assert(readme.includes("not current industrial antimatter production"), "readme boundary missing");

console.log("QVRA_LAUNCH_ANTIMATTERIUM_VERIFY_PASS=true");
console.log("ANTIMATTERIUM_RUNNABLE_OBJECT_LAUNCHED=true");
console.log("QVRA_INDEX_RELEASE_BOUND=true");
console.log("QVRA_LAB_RELEASE_BOUND=true");
console.log("ANTIMATTERIUM_CORE_RELEASE_BOUND=true");
console.log("ANTIMATTERIUM_WWW_RELEASE_BOUND=true");
console.log("INVOCORDER_PROFILE_BOUND=true");
console.log("NO_CURRENT_PRODUCTION_CLAIM=true");
console.log("NO_STARSHIP_CLAIM=true");
console.log("NO_PHYSICAL_PRODUCTION_INSTRUCTIONS=true");
