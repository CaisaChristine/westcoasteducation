import { it, describe, expect } from "vitest";
import { listAllCourses } from "./course-data.js";

describe("Course data", () => {
    describe("listAllCourses", () => {
        it("should return array", () => {
            const result = listAllCourses();
            expect(result).toBeInstanceOf(Array);
        })
    })
})