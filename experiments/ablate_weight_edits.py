"""Measure the accepted companion edits on the archived and ten fresh test panels."""

import csv
import hashlib
import json
import sys
from pathlib import Path

import weightlab
from weightlab.data import forward, make_splits
from weightlab.edits import apply_program
from weightlab.experiment import replay_archive


ARCHIVE = Path(weightlab.__file__).resolve().parents[1] / "results/live-2026-11-27/run.json"
ARCHIVE_SHA256 = "fa29a2f8a7b75e7eee0cfa486a503eb5c2ddef39dfb4161c787bdf416b544087"


def variants(checkpoint, program):
    steps = program["steps"]
    if sorted(step["module"] for step in steps) != ["readout", "representation"]:
        raise ValueError("Expected one step per module in the archived program")
    yield "unchanged", checkpoint
    for module in ("readout", "representation"):
        selected = [step for step in steps if step["module"] == module]
        edited, _ = apply_program(checkpoint, {**program, "steps": selected})
        yield module, edited
    edited, _ = apply_program(checkpoint, program)
    yield "both", edited


def correctness(weights, rows):
    return [forward(weights, row["input"])["prediction"] == row["label"] for row in rows]


def main():
    raw = ARCHIVE.read_bytes()
    if hashlib.sha256(raw).hexdigest() != ARCHIVE_SHA256:
        raise ValueError("Expected the November 27 final archive")
    archive = json.loads(raw)
    replay_archive(archive)
    panels = {17: archive["data"]["test"]}
    for seed in range(18, 28):
        panels[seed] = make_splits(seed)["test"]

    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(("round", "variant", "seed", "examples", "correct", "fixed", "regressed"))
    for record in archive["rounds"]:
        index = record["selection"]["accepted_index"]
        if index is None:
            continue
        checkpoint = record["weights_before"]
        program = record["proposals"]["candidates"][index]
        before = {seed: correctness(checkpoint, rows) for seed, rows in panels.items()}
        for name, weights in variants(checkpoint, program):
            if name == "both" and weights != record["selection"]["weights_after"]:
                raise ValueError("Full edit differs from the recorded endpoint")
            for seed, rows in panels.items():
                after = correctness(weights, rows)
                pairs = list(zip(before[seed], after, strict=True))
                fixed = sum(not old and new for old, new in pairs)
                regressed = sum(old and not new for old, new in pairs)
                writer.writerow((record["generation"], name, seed, len(rows),
                                 sum(after), fixed, regressed))


if __name__ == "__main__":
    main()
