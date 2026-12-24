import assert from "node:assert/strict";
import { roomRows, cueInfo, cueLine } from "./cue-lens.mjs";

const wake = [
  "[10] 9:21 PM Ada ·invite: Can you fix the failing test?",
  "[11] 9:22 PM Peer ·invite: I am looking at it now.",
  "[12] 9:23 PM Grace ·invite: Also check the docs page.",
].join("\n");

assert.equal(roomRows(wake).length, 3);
assert.deepEqual(cueInfo(wake), { text: "Also check the docs page.", label: "Grace #12" });
assert.equal(cueLine(wake), "cue [Grace #12]: Also check the docs page.");

const peerOnly = "[20] 9:30 PM Peer ·invite: A peer-only wake still has a cue.";
assert.deepEqual(cueInfo(peerOnly), { text: "A peer-only wake still has a cue.", label: "Peer #20" });
assert.equal(cueInfo("not a room line").text, "");

// A custom AI list can mark a different speaker as the peer.
assert.deepEqual(cueInfo("[1] 9:00 AM Ada ·invite: hi\n[2] 9:01 AM Bot ·invite: done", ["Bot"]),
  { text: "hi", label: "Ada #1" });

console.log("cue-lens tests pass");
