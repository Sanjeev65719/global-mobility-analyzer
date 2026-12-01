from __future__ import annotations

import json
from pathlib import Path

OUTPUT = Path(__file__).with_name("samples")
OUTPUT.mkdir(parents=True, exist_ok=True)


def main() -> None:
    resumes = [
        {"candidateId": f"SYN-{index:04d}", "name": f"Synthetic Candidate {index}", "skills": ["Python", "Project management"]}
        for index in range(1, 501)
    ]
    roles = [
        {"roleId": f"ROLE-{index:03d}", "title": f"Synthetic Role {index}", "requiredSkills": ["Python"]}
        for index in range(1, 51)
    ]
    employees = [{"employeeId": f"EMP-{index:04d}"} for index in range(1, 201)]
    courses = [{"courseId": f"COURSE-{index:03d}"} for index in range(1, 101)]
    policies = [{"policyId": f"POLICY-{index:02d}"} for index in range(1, 13)]

    datasets = {"resumes.json": resumes, "roles.json": roles, "employees.json": employees, "courses.json": courses, "policies.json": policies}
    for filename, records in datasets.items():
        (OUTPUT / filename).write_text(json.dumps(records, indent=2), encoding="utf-8")

    print("Generated synthetic counts:", {name: len(records) for name, records in datasets.items()})


if __name__ == "__main__":
    main()
