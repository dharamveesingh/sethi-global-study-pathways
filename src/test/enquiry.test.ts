import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry";

const valid = {
  studentName: "Harpreet Kaur",
  phone: "+91 98765 33888",
  course: "IELTS Preparation",
  preferredContactTime: "Evening",
  message: "",
  website: "",
};

describe("enquiry form rules", () => {
  it("accepts a complete enquiry with an empty message", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("requires the student name", () => {
    expect(enquirySchema.safeParse({ ...valid, studentName: " " }).success).toBe(false);
  });

  it("rejects a phone number that is too short or has letters", () => {
    expect(enquirySchema.safeParse({ ...valid, phone: "98765" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, phone: "98765abcde" }).success).toBe(false);
  });

  it("requires a course and contact time from the offered lists", () => {
    expect(enquirySchema.safeParse({ ...valid, course: "" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, preferredContactTime: "Midnight" }).success).toBe(false);
  });

  it("limits the message to 1000 characters", () => {
    expect(enquirySchema.safeParse({ ...valid, message: "a".repeat(1001) }).success).toBe(false);
  });
});
